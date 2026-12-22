// Traduction fr-FR (français de France, registre « vous ») des decks
// Cloud cl-core-services … cl-sre (8 decks, 101 cartes,
// 3 puzzles) — tranches cartes des 2026-12-20/21, qui accompagnent
// les leçons Cloud traduites (cl-concepts, deck gratuit, était déjà
// traduit dans free-decks.fr.js ; Cloud complet 9/9 leçons et decks).
// SOURCE D'AUTEUR UNIQUEMENT : lue par scripts/export-content.mjs via
// cardsI18n.js ; ne jamais importer depuis le code de l'application
// (les réponses premium ne doivent pas entrer dans le bundle public).
// Règle de l'UUID partagé : chaque traduction recouvre l'UUID anglais
// de la même carte (la progression est clé par UUID), jamais un
// nouvel UUID ni un rev augmenté. Commandes, code et acronymes
// restent en anglais ; les options sont équilibrées en longueur : la
// bonne réponse n'est jamais la plus longue et la plus courte fait au
// moins 80 % de la plus longue. Titres/résumés repris de la tranche
// catalogue.
// Authoring source only — exporter-read; shared-UUID overlays, see cardsI18n.js.
export default {
  "cl-core-services": {
    "title": "Services essentiels sur AWS, Azure et GCP",
    "summary": "Équivalents en calcul, stockage, bases de données et réseau.",
    "cards": {
      "5d0f0097-fcad-488f-937e-6dec2d6f583a": {
        "a": "EC2, le service de machines virtuelles d'AWS en pratique pour ce réseau",
        "q": "Les machines virtuelles AWS s'appellent…",
        "wrong": [
          "S3, le service de stockage objet d'Amazon Web Services à ce niveau dans ce domaine",
          "Lambda, le service de fonctions serverless d'AWS en production pour ce service",
          "RDS, le service de bases de données relationnelles d'AWS en production pour ce service"
        ],
        "x": "Azure : Virtual Machines ; GCP : Compute Engine."
      },
      "535495ce-f77d-4f0d-a14e-44f3015ad43b": {
        "a": "S3, le stockage objet d'Amazon Web Services dans ce cas",
        "q": "Le stockage objet AWS, c'est…",
        "wrong": [
          "EBS, le stockage bloc attaché aux instances EC2 d'AWS",
          "EFS, le stockage de fichiers partagé d'Amazon en production",
          "Glacier seulement, la classe d'archive du stockage S3"
        ],
        "x": "Azure : Blob Storage ; GCP : Cloud Storage."
      },
      "464275e3-1d85-4872-9bf9-589d5f755c85": {
        "a": "EBS, le stockage bloc des instances EC2",
        "q": "Le stockage bloc AWS attaché à EC2, c'est…",
        "wrong": [
          "S3, le stockage objet d'Amazon Web Services",
          "EFS, le stockage de fichiers partagé d'Amazon",
          "DynamoDB, la base NoSQL clé-valeur d'Amazon"
        ],
        "x": "Comme un disque virtuel. EFS est un stockage de fichiers partagé."
      },
      "e5ee4b7e-b08a-42e1-87ed-b78d7d2894b6": {
        "a": "RDS (et Aurora), les bases relationnelles d'AWS, pour cette application",
        "q": "Le service de base de données relationnelle managée d'AWS est…",
        "wrong": [
          "DynamoDB, le service de base de données NoSQL clé-valeur",
          "Redshift, l'entrepôt de données pour l'analytique",
          "ElastiCache, le cache en mémoire pour Redis d'Amazon"
        ],
        "x": "Azure SQL Database ; GCP Cloud SQL."
      },
      "ea6e94ba-f952-43b9-9d8a-49537fbc7189": {
        "a": "DynamoDB, la base NoSQL clé-valeur d'AWS en production pour ce service dans ce contexte",
        "q": "La base de données NoSQL clé-valeur managée d'AWS est…",
        "wrong": [
          "RDS, le service de bases relationnelles managées d'AWS pour ce service dans ce contexte en pratique",
          "Aurora, la base relationnelle compatible MySQL d'AWS dans ce contexte en pratique pour ce réseau",
          "Redshift, l'entrepôt de données analytique d'Amazon à cette échelle dans ce cas à ce niveau"
        ],
        "x": "Azure Cosmos DB ; GCP Firestore/Bigtable."
      },
      "404aded3-58ca-490e-87a8-5471897771b6": {
        "a": "VPC, le réseau virtuel isolé d'Amazon dans ce domaine",
        "q": "Comment s'appelle le réseau virtuel isolé d'AWS ?",
        "wrong": [
          "Groupe de sous-réseaux, un ensemble de sous-réseaux",
          "Direct Connect, la liaison dédiée vers le site local",
          "Transit Gateway, le concentrateur de réseaux VPC d'AWS"
        ],
        "x": "Azure : VNet ; GCP : VPC (mondial)."
      },
      "54f64cb7-2a0d-4391-87ab-96cd98734286": {
        "a": "IAM (plus IAM Identity Center pour le SSO) pour ce service selon la politique",
        "q": "Le service d'identité AWS, c'est…",
        "wrong": [
          "Cognito seulement, pour l'inscription et la connexion des utilisateurs",
          "KMS, qui gère les clés de chiffrement des services AWS dans ce contexte en pratique",
          "GuardDuty, le service de supervision et de détection des menaces pour ce réseau"
        ],
        "x": "Azure : Entra ID ; GCP : Cloud IAM."
      },
      "33852afd-10e0-462b-83dc-51c6efaf404e": {
        "a": "CloudTrail, le journal d'audit des appels d'API selon la politique, dans cette application",
        "q": "Le service AWS qui enregistre les appels d'API pour l'audit ?",
        "wrong": [
          "CloudWatch, le service de métriques et de journaux d'AWS dans ce cas",
          "Config, le service d'inventaire des ressources d'AWS en pratique dans ce cas",
          "Inspector, le service d'évaluation des vulnérabilités d'AWS à ce niveau"
        ],
        "x": "Azure : Activity Log ; GCP : Cloud Audit Logs."
      },
      "e99a30c2-40ab-4748-b13a-27e27f69a405": {
        "a": "CloudWatch, les métriques et journaux d'AWS dans ce contexte dans ce cas",
        "q": "Le service AWS de supervision des métriques et journaux ?",
        "wrong": [
          "CloudTrail, le journal d'audit des appels d'API d'AWS pour ce réseau",
          "X-Ray seulement, le service de traçage d'Amazon dans ce cas pour ce réseau",
          "Trusted Advisor, les recommandations de bonnes pratiques en production"
        ],
        "x": "Azure Monitor ; GCP Cloud Monitoring/Logging."
      },
      "875bca5c-cb45-4e54-b7c1-40e8045f9a57": {
        "a": "EKS, le Kubernetes managé d'Amazon à cette échelle, dans ce système",
        "q": "Kubernetes managé sur AWS, c'est…",
        "wrong": [
          "ECS, le service d'orchestration de conteneurs d'AWS",
          "Fargate, le moteur de conteneurs serverless d'AWS",
          "Lightsail, les serveurs virtuels simplifiés d'Amazon"
        ],
        "x": "Azure AKS ; GCP GKE."
      },
      "7a42b63e-5ced-4d7e-a539-2bf3a53b4447": {
        "a": "Glacier (Deep Archive pour le moins cher) en pratique",
        "q": "Quelle classe de stockage S3 convient aux archives rarement consultées ?",
        "wrong": [
          "S3 Standard, la classe par défaut du stockage objet dans ce cas",
          "Intelligent-Tiering seulement, la classe à niveaux automatiques",
          "EBS gp3, le volume bloc SSD à usage général d'Amazon"
        ],
        "x": "La récupération prend de quelques minutes à quelques heures."
      },
      "a9f3724d-89e8-4dcc-9ff7-e8c0e79cdf91": {
        "a": "La gestion centrale de plusieurs comptes AWS dans ce cas",
        "q": "Qu'apporte AWS Organizations ?",
        "wrong": [
          "Un calculateur de facturation estimant les coûts cloud mensuels",
          "Un VPN, tunnelisant le trafic d'administration vers le bureau",
          "Un CDN, mettant les pages de compte en cache près des utilisateurs"
        ],
        "x": "Le multi-comptes est la frontière d'isolation recommandée."
      },
      "461cafc2-be29-426c-aeb9-dbdfb3670b11": {
        "a": "Azure Virtual Machines, les VM de Microsoft pour ce réseau",
        "q": "Le service de machines virtuelles d'Azure s'appelle…",
        "wrong": [
          "Blob Storage, le stockage objet pour machines virtuelles",
          "Azure SQL, le service de base relationnelle managée",
          "Azure Functions, des VM serverless qui tournent sur événements"
        ],
        "x": "L'équivalent direct d'EC2."
      },
      "2fe91bec-676f-4e0c-821f-52d253dd48f5": {
        "a": "Compute Engine, les machines virtuelles de GCP à ce niveau",
        "q": "Le service de machines virtuelles de GCP s'appelle…",
        "wrong": [
          "Cloud Storage, le stockage objet de Google Cloud en production",
          "BigQuery, l'entrepôt de données analytique de Google",
          "App Engine seulement, la plateforme PaaS classique de Google"
        ],
        "x": "L'équivalent direct d'EC2."
      },
      "8dc9c75e-a70e-451a-9c4d-832007bed7e9": {
        "a": "Blob Storage, le stockage objet de Microsoft en production pour ce service, dans ce cas",
        "q": "Le service de stockage objet d'Azure est…",
        "wrong": [
          "Azure Files seulement, le partage de fichiers SMB d'Azure pour ce service dans ce contexte",
          "Azure SQL, le service de base relationnelle managée dans ce contexte en pratique",
          "Azure DNS, le service d'hébergement DNS de Microsoft à cette échelle dans ce cas"
        ],
        "x": "L'équivalent direct de S3."
      },
      "88762b71-877e-49dd-a32f-808b756349c4": {
        "a": "Cloud Storage, le stockage objet de Google dans ce domaine selon la politique, en usage normal",
        "q": "Le service de stockage objet de GCP est…",
        "wrong": [
          "Persistent Disk, le stockage bloc de Google Cloud dans ce contexte en pratique",
          "Bigtable, la base NoSQL à grande échelle de Google à cette échelle dans ce cas",
          "Cloud SQL, le service de base relationnelle managée de GCP à cette échelle dans ce cas"
        ],
        "x": "L'équivalent direct de S3."
      },
      "8b759542-0668-4d58-9908-57680acf71e9": {
        "a": "Azure SQL Database, la base relationnelle managée",
        "q": "La base de données relationnelle managée d'Azure est…",
        "wrong": [
          "Cosmos DB, la base NoSQL distribuée mondialement d'Azure",
          "Blob Storage, le stockage objet pour tables relationnelles",
          "Azure Cache, le cache en mémoire pour les applications"
        ],
        "x": "L'équivalent direct de RDS ; Azure offre aussi PostgreSQL/MySQL managés."
      },
      "765b9558-40f3-44b6-904e-b5b2d7371e2a": {
        "a": "Cloud SQL, la base relationnelle managée de GCP",
        "q": "La base de données relationnelle managée de GCP est…",
        "wrong": [
          "BigQuery, l'entrepôt de données analytique de Google",
          "Firestore, la base NoSQL documentaire de Google Cloud",
          "Spanner seulement, la base distribuée mondiale de Google"
        ],
        "x": "L'équivalent direct de RDS pour MySQL, PostgreSQL et SQL Server."
      },
      "46f55342-0f8c-455e-afe3-7b93d92ad81d": {
        "a": "Virtual Network (VNet), le réseau isolé d'Azure dans ce contexte",
        "q": "Le réseau virtuel isolé d'Azure s'appelle…",
        "wrong": [
          "ExpressRoute, la liaison dédiée vers le site local d'Azure",
          "Azure DNS, le service d'hébergement DNS de Microsoft dans ce cas, en bref",
          "Load Balancer, le répartiteur de charge de Microsoft pour ce réseau"
        ],
        "x": "L'équivalent direct d'un VPC AWS ; sous-réseaux et appairage fonctionnent de façon similaire."
      },
      "4e60041c-f8b8-4b40-afb0-e478175281cf": {
        "a": "Un VPC, et il est mondial plutôt que régional à cette échelle",
        "q": "Le réseau virtuel de GCP est…",
        "wrong": [
          "Un sous-réseau seulement, une plage dans une seule région pour ce réseau",
          "Cloud NAT, laissant les ressources privées joindre Internet à ce niveau",
          "Cloud Router, échangeant des routes avec les réseaux sur site à ce niveau"
        ],
        "x": "Un VPC GCP couvre toutes les régions, contrairement aux réseaux régionaux d'AWS et d'Azure."
      },
      "7ba74d7d-6fa4-4236-a43f-39209a637c60": {
        "a": "Microsoft Entra ID (anciennement Azure AD) en pratique dans ce cas",
        "q": "Le service d'identité d'Azure est…",
        "wrong": [
          "Azure Key Vault, qui conserve secrets et certificats dans ce cas",
          "Azure Policy, qui applique des règles à toutes les ressources",
          "Defender, le service de supervision et de protection contre les menaces"
        ],
        "x": "L'équivalent direct d'AWS IAM pour les utilisateurs et le SSO."
      },
      "3a020460-c73f-4298-8e9e-c75a5e07003d": {
        "a": "Cloud IAM, le service d'identité de Google dans ce cas à ce niveau dans ce domaine, dans l'ensemble",
        "q": "Le service d'identité de GCP est…",
        "wrong": [
          "Cloud KMS, le service de gestion de clés de Google en production pour ce service",
          "Cloud Audit Logs, le journal d'audit de Google Cloud en production pour ce service",
          "BeyondCorp seulement, l'accès zero-trust de Google pour ce service dans ce contexte"
        ],
        "x": "L'équivalent direct d'AWS IAM pour utilisateurs, groupes et rôles."
      },
      "02cea836-20b2-4496-8cc1-4603d7054e9e": {
        "a": "Azure Monitor (métriques, journaux, alertes) pour ce réseau",
        "q": "Le service de supervision d'Azure est…",
        "wrong": [
          "Azure Advisor, les recommandations de coûts et de fiabilité, au quotidien",
          "Azure Sentinel, le SIEM pour l'analytique de sécurité",
          "Application Gateway, le répartiteur de charge pour le trafic web"
        ],
        "x": "L'équivalent direct de CloudWatch."
      },
      "2d101476-6feb-44df-a8ac-87c5634458c2": {
        "a": "Cloud Monitoring (anciennement Stackdriver) à ce niveau dans ce domaine selon la politique",
        "q": "Le service de supervision de GCP est…",
        "wrong": [
          "Cloud Trace seulement, le service de traçage de Google dans ce domaine dans ce contexte",
          "BigQuery, l'entrepôt de données analytique de Google selon la politique dans ce contexte en pratique",
          "Cloud Debugger, l'outil de débogage de Google Cloud dans ce contexte en pratique pour ce réseau"
        ],
        "x": "L'équivalent direct de CloudWatch."
      },
      "9fde0ec1-c7a8-4a18-a334-b5d561ba078a": {
        "a": "Azure Functions, les fonctions serverless d'Azure en production pour ce service, en réalité",
        "q": "Le service de fonctions serverless d'Azure est…",
        "wrong": [
          "Azure Logic Apps seulement, les flux de travail d'intégration pour ce service dans ce contexte",
          "Azure VMs, les machines virtuelles de Microsoft Azure dans ce contexte en pratique",
          "AKS, le service Kubernetes managé de Microsoft Azure à cette échelle dans ce cas"
        ],
        "x": "L'équivalent direct d'AWS Lambda."
      },
      "85db0977-c7eb-4c2c-9f64-77d34a72a148": {
        "a": "Cloud Functions et Cloud Run, le serverless de GCP dans ce domaine",
        "q": "Les options de calcul serverless de GCP sont…",
        "wrong": [
          "Compute Engine, des machines virtuelles que vous gérez vous-même",
          "GKE seulement, les clusters Kubernetes managés de GCP dans ce contexte",
          "App Engine seulement, le PaaS classique pour applications web"
        ],
        "x": "Cloud Run exécute n'importe quel conteneur en serverless ; les deux correspondent aux cas d'usage Lambda."
      },
      "81b43e33-9824-4291-892c-7776634bb7b1": {
        "a": "AKS (Azure Kubernetes Service) de Microsoft pour ce service",
        "q": "Kubernetes managé sur Azure, c'est…",
        "wrong": [
          "Azure Container Instances, des conteneurs sans serveurs",
          "Azure VMs, des machines virtuelles que vous gérez vous-même, en principe",
          "Azure Functions, du Kubernetes serverless qui tourne sur événements"
        ],
        "x": "L'équivalent direct d'EKS ; celui de GCP est GKE."
      }
    }
  },
  "cl-billing-support": {
    "title": "Bases de la tarification, de l’assistance et de la gouvernance",
    "summary": "Modèles de tarification, outils de coûts et étiquetage.",
    "cards": {
      "556888f9-c887-4b0b-bce5-dc9f812c2af3": {
        "a": "Les instances Spot, la capacité excédentaire pas chère",
        "q": "Quel modèle de tarification EC2 est le moins cher pour les tâches interruptibles ?",
        "wrong": [
          "À la demande, le tarif horaire standard des instances EC2",
          "Réservé, l'engagement d'un à trois ans sur les instances",
          "Dedicated Hosts, les hôtes physiques dédiés d'Amazon"
        ],
        "x": "Jusqu'à ~90 % de remise, mais AWS peut les reprendre avec 2 minutes de préavis."
      },
      "2e31a3a1-aab0-4cca-b4db-62e6ce91303b": {
        "a": "Reserved Instances ou Savings Plans d'Amazon dans ce cas, dans ce service",
        "q": "Quel modèle de tarification convient aux charges stables de 1 à 3 ans ?",
        "wrong": [
          "Spot, la capacité excédentaire à forte remise chez Amazon",
          "À la demande, en payant le tarif horaire standard d'AWS",
          "Free Tier, l'allocation gratuite pour les nouveaux comptes"
        ],
        "x": "Engagez-vous en échange de grosses remises."
      },
      "c06e4120-c557-4422-b41d-1f847016d3fe": {
        "a": "Allocation des coûts, propriété, automatisation et politiques en production pour ce service, pour ce système",
        "q": "Pourquoi étiqueter les ressources cloud ?",
        "wrong": [
          "Des performances plus rapides pour les ressources étiquetées à ce niveau selon la politique",
          "Le chiffrement des données des ressources étiquetées dans ce domaine dans ce contexte",
          "C'est exigé par TCP pour acheminer le trafic des ressources pour ce service dans ce contexte"
        ],
        "x": "Par ex. des étiquettes owner, environment, cost-center."
      },
      "ec78e016-965d-46c7-82c5-fb57a6d146d5": {
        "a": "Elle vous avertit quand la dépense franchit un seuil, pour ce service",
        "q": "Que fait une alerte budgétaire ?",
        "wrong": [
          "Elle arrête toutes les ressources, en éteignant tout le compte",
          "Elle supprime les ressources, en effaçant données et instances",
          "Elle négocie le prix avec le fournisseur en votre nom"
        ],
        "x": "Posez-en une dès le premier jour de tout compte cloud."
      },
      "6e850e58-e040-4abb-8264-c06a1a4e53b1": {
        "a": "Les frais pour les données qui quittent le cloud en production, dans cet environnement",
        "q": "Qu'est-ce que le coût de sortie (egress) ?",
        "wrong": [
          "Les frais pour les données qui entrent depuis Internet pour ce service",
          "Le coût de stockage, payer chaque gigaoctet stocké pour ce service",
          "Le coût d'assistance, payer l'aide des ingénieurs du fournisseur"
        ],
        "x": "L'entrée est en général gratuite ; la sortie inter-régions et vers Internet coûte."
      },
      "cfb23edc-8eda-4d0c-95f2-274e1c5fdcfb": {
        "a": "Adapter la taille d'instance à l'usage réel mesuré dans ce domaine selon la politique",
        "q": "Qu'est-ce que le redimensionnement (rightsizing) ?",
        "wrong": [
          "Acheter de plus gros serveurs",
          "Ajouter des régions, en répartissant les charges dans le monde à cette échelle dans ce cas",
          "Utiliser Spot seulement, en enchérissant sur la capacité libre en pratique pour ce réseau"
        ],
        "x": "Souvent le gain de coût le plus rapide."
      },
      "61d7e20c-0957-4489-8995-fe31885b982a": {
        "a": "La gestion financière collaborative du cloud entre ingénierie et finance",
        "q": "Qu'est-ce que FinOps ?",
        "wrong": [
          "Une application financière qui paie les factures cloud automatiquement",
          "Une région cloud où déployer les charges de travail dans ce contexte",
          "Un audit des comptes et des dépenses du fournisseur cloud à cette échelle"
        ],
        "x": "Informer, optimiser, exploiter."
      },
      "397660db-dc35-4b1f-b12a-5f624024e598": {
        "a": "Le coût total de possession, coûts cachés inclus selon la politique dans ce contexte",
        "q": "Qu'est-ce que le TCO ?",
        "wrong": [
          "La facture cloud mensuelle, hors personnel, électricité et coûts de migration du projet entier",
          "Un plan d'assistance qui paie l'accès aux ingénieurs du cloud à cette échelle en pratique",
          "Un crédit d'impôt pour déplacer les charges vers le cloud en pratique dans ce cas"
        ],
        "x": "Comparez électricité, personnel et renouvellement du matériel sur site au cloud."
      },
      "26b11b60-fcd2-4ae7-af73-d50606ba2e40": {
        "a": "Pouvoir sans restriction, non limitable par les politiques IAM",
        "q": "Pourquoi le compte root ne devrait-il pas servir au quotidien ?",
        "wrong": [
          "Il est plus lent, la console met des lustres à charger correctement",
          "Il est facturé en plus, un supplément à chaque connexion",
          "Il n'a pas d'accès console, seule l'API fonctionne pour lui"
        ],
        "x": "Activez le MFA, enfermez les identifiants, utilisez des comptes d'administration basés sur les rôles."
      },
      "0f69f589-5c09-4075-a2cf-7fb0ed14d92b": {
        "a": "Une base multi-comptes sécurisée et préconfigurée à cette échelle",
        "q": "Qu'est-ce qu'une landing zone ?",
        "wrong": [
          "Une AZ, un centre de données isolé dans une région cloud à ce niveau",
          "Un bord CDN, mettant le contenu en cache près des utilisateurs en production",
          "Un point de terminaison VPN"
        ],
        "x": "AWS Control Tower, Azure Landing Zones."
      }
    }
  },
  "cl-networking": {
    "title": "Réseaux cloud",
    "summary": "Conception de VPC, sous-réseaux, passerelles et connectivité.",
    "cards": {
      "2c951737-566d-4624-9725-8544a5dba761": {
        "a": "Sa table de routage a une route vers une Internet Gateway",
        "q": "Qu'est-ce qui rend un sous-réseau « public » sur AWS ?",
        "wrong": [
          "Il a un nom DNS public attribué par AWS à sa création pour ce réseau",
          "Il utilise IPv6 pour adresser toutes ses instances à ce niveau",
          "Il n'a aucun groupe de sécurité attaché à ses instances à ce niveau"
        ],
        "x": "Les sous-réseaux privés sortent via une passerelle NAT."
      },
      "b781ffd3-04bd-4c57-a21d-62a766246628": {
        "a": "Internet sortant depuis les sous-réseaux privés seulement",
        "q": "Qu'autorise une passerelle NAT ?",
        "wrong": [
          "Le trafic web entrant, les utilisateurs joignant les serveurs",
          "L'accès VPN, tunnelisant depuis le bureau vers le VPC",
          "La résolution DNS, transformant les noms en adresses IP"
        ],
        "x": "Utilisée pour les correctifs et les appels d'API des instances privées."
      },
      "14e3a9d3-562a-4b17-aac6-9073adc384d2": {
        "a": "Avec état, niveau instance contre sans état, niveau sous-réseau à ce niveau",
        "q": "Groupe de sécurité contre ACL réseau ?",
        "wrong": [
          "Les groupes de sécurité et les NACL sont le même contrôle en production",
          "Le groupe de sécurité est sans état, oubliant chaque connexion dans ce domaine",
          "La NACL est par instance, attachée directement à chaque serveur dans ce domaine"
        ],
        "x": "Les groupes de sécurité n'autorisent que ; les NACL autorisent et refusent, évaluées par numéro de règle."
      },
      "1ddce465-3ec8-403e-8b3f-f8da74ac0d74": {
        "a": "Une connexion privée entre deux VPC du cloud à ce niveau",
        "q": "Qu'est-ce que l'appairage de VPC (peering) ?",
        "wrong": [
          "Un VPN vers le site, tunnelisant vers le bureau de l'entreprise",
          "Un CDN, mettant le trafic VPC en cache près des utilisateurs",
          "Un répartiteur de charge, répartissant le trafic entre serveurs"
        ],
        "x": "Non transitif. Transit Gateway passe à l'échelle en étoile."
      },
      "674e4c20-4b40-4cb0-b67d-c62c1c21da33": {
        "a": "Direct Connect, la liaison dédiée d'Amazon en production pour ce service",
        "q": "Liaison privée dédiée du site vers AWS ?",
        "wrong": [
          "VPN site-à-site, le tunnel chiffré par Internet public pour ce service dans ce contexte",
          "Appairage de VPC, la connexion privée entre deux VPC dans ce contexte en pratique",
          "CloudFront, le réseau de diffusion de contenu d'Amazon à cette échelle dans ce cas"
        ],
        "x": "Azure ExpressRoute ; GCP Cloud Interconnect."
      },
      "c481b6a2-9bc1-4c10-8183-1bb4751ced04": {
        "a": "Il joint les services cloud en privé sans l'Internet public",
        "q": "Que fait un point de terminaison VPC (PrivateLink) ?",
        "wrong": [
          "Il ouvre le VPC à Internet par une passerelle managée pour ce service",
          "Il remplace IAM pour contrôler l'accès aux services dans ce contexte",
          "Il crée un sous-réseau dans le VPC du compte cloud à cette échelle"
        ],
        "x": "Points de terminaison de passerelle pour S3/DynamoDB ; d'interface pour les autres."
      },
      "707fa318-a791-46ea-a12e-c8112cc921bb": {
        "a": "Application Load Balancer, le répartiteur couche 7, pour ce système",
        "q": "Quel répartiteur de charge fonctionne en couche 7 avec routage par chemin ?",
        "wrong": [
          "Network Load Balancer, le répartiteur de couche 4 d'AWS",
          "Classic LB seulement, l'ancien répartiteur d'Amazon",
          "Gateway LB, le répartiteur pour appliances virtuelles"
        ],
        "x": "NLB est en couche 4, performances extrêmes, IP statiques."
      },
      "0ad3ce58-3b78-4a59-b6b3-2d08b55a747a": {
        "a": "DNS avec contrôles de santé et politiques de routage",
        "q": "Qu'apporte Route 53 ?",
        "wrong": [
          "Stockage objet, des fichiers conservés en buckets en ligne",
          "Un pare-feu, bloquant le trafic indésirable en bordure",
          "Un VPN, tunnelisant les requêtes DNS vers le bureau"
        ],
        "x": "Routage par latence, pondéré, de basculement et par géolocalisation."
      },
      "b5cfdbb5-f59c-4a60-a38d-94a9d0437173": {
        "a": "Les plages qui se chevauchent ne peuvent pas être appairées proprement",
        "q": "Pourquoi éviter les blocs CIDR qui se chevauchent entre VPC ?",
        "wrong": [
          "Cela ralentit le DNS, les résolutions prenant bien plus de temps dans ce cas",
          "Cela casse IAM, donc plus personne ne peut se connecter en pratique dans ce cas",
          "Cela augmente le coût, la facture grossit chaque mois dans ce cas"
        ],
        "x": "Planifiez l'espace IP de façon centrale avant de construire."
      },
      "c3bd1024-816c-4a5d-a1fa-39020be5a248": {
        "a": "Une machine de rebond durcie, souvent remplacée par SSM",
        "q": "Qu'est-ce qu'un bastion, et l'alternative moderne ?",
        "wrong": [
          "Un répartiteur de charge ; ALB, répartissant le trafic entre cibles",
          "Un serveur DNS ; Route 53",
          "Un NAT ; IGW, laissant les sous-réseaux privés joindre Internet"
        ],
        "x": "Session Manager n'exige aucun port entrant ouvert et journalise les sessions."
      },
      "7cb45c36-555a-42f4-b570-897cd639661b": {
        "a": "Des enregistrements de métadonnées du trafic IP entrant et sortant des interfaces réseau",
        "q": "Que sont les VPC Flow Logs ?",
        "wrong": [
          "Des captures complètes de paquets du trafic du VPC entier dans ce cas pour ce réseau",
          "Des enregistrements de chaque appel d'API fait contre le VPC pour ce réseau dans ce domaine",
          "Des journaux d'application des serveurs du sous-réseau privé à ce niveau en production dans ce domaine"
        ],
        "x": "Essentiels pour les enquêtes ; ils ne contiennent pas les charges utiles."
      }
    },
    "puzzles": {
      "8dbb188a-2563-4a14-a4b7-9a4b76d694a6": {
        "prompt": "Votre VPC est 10.0.0.0/16. Glissez jusqu'au préfixe qui donne à chaque sous-réseau 4 096 adresses.",
        "x": "/20 laisse 12 bits d'hôte : 2^12 = 4 096 adresses, donc le /16 se divise en 16 sous-réseaux. AWS réserve 5 IP dans chaque sous-réseau."
      }
    }
  },
  "cl-architecture": {
    "title": "Conception Well-Architected",
    "summary": "Les six piliers, les modèles HA/DR et la montée en charge.",
    "cards": {
      "380508df-92a4-4ac2-83d4-ab2ad3f70307": {
        "a": "6 piliers dans le cadre Well-Architected d'AWS",
        "q": "Combien de piliers le Well-Architected Framework d'AWS a-t-il ?",
        "wrong": [
          "4 piliers dans le cadre Well-Architected d'Amazon",
          "5 piliers dans le cadre Well-Architected d'Amazon",
          "7 piliers dans le cadre Well-Architected d'Amazon"
        ],
        "x": "Excellence opérationnelle, sécurité, fiabilité, efficacité des performances, optimisation des coûts, durabilité."
      },
      "9ffd1020-e125-4da8-bd03-afd1a00d2c3f": {
        "a": "La durabilité, le pilier ajouté en 2021 dans ce cas",
        "q": "Quel pilier a été ajouté le plus récemment (2021) ?",
        "wrong": [
          "La sécurité, le pilier de protection des charges de travail",
          "L'optimisation des coûts, le pilier de la dépense cloud",
          "La fiabilité, le pilier de la survie aux pannes des charges"
        ],
        "x": "Minimiser l'impact environnemental des charges de travail."
      },
      "3ddb32bd-1b05-482f-888b-3625681158f7": {
        "a": "Ajouter plus d'instances pour répartir la charge",
        "q": "Qu'est-ce que la mise à l'échelle horizontale ?",
        "wrong": [
          "Rendre un serveur plus gros pour porter plus de charge",
          "Ajouter plus de stockage aux instances de la charge",
          "Mettre à niveau l'OS des instances de la charge de travail"
        ],
        "x": "La mise à l'échelle verticale rend une instance plus grosse."
      },
      "52331a73-fd86-4a86-8fd6-0269cc6e3b41": {
        "a": "N'importe quelle instance sert n'importe quelle requête, en passant facilement à l'échelle, en pratique",
        "q": "Pourquoi concevoir des niveaux applicatifs sans état ?",
        "wrong": [
          "C'est moins cher en licences, moins de frais à payer en production dans ce domaine selon la politique",
          "Cela évite le chiffrement, les données restent en clair dans ce domaine pour ce service selon la politique",
          "Cela n'exige aucun répartiteur, le trafic trouve son chemin pour ce service à cette échelle"
        ],
        "x": "Stockez les sessions dans un cache ou une base de données partagés."
      },
      "f02c13a1-dff4-4574-99f7-ad78053747ed": {
        "a": "Sauvegarde et restauration, la stratégie la moins chère",
        "q": "Stratégie DR au coût le plus bas et à la reprise la plus lente ?",
        "wrong": [
          "Pilot light, les systèmes centraux au ralenti et prêts",
          "Warm standby, des systèmes réduits déjà en marche",
          "Multi-site, des copies complètes en marche à deux endroits"
        ],
        "x": "Puis pilot light, warm standby et multi-site actif/actif."
      },
      "788d8f17-29fe-40d3-b535-7666cc6c46b0": {
        "a": "Pilot light — les données centrales sont répliquées et des services minimaux tournent au ralenti ; vous passez à l'échelle au basculement dans ce domaine, tel que décrit ici",
        "q": "Votre budget DR ne peut pas payer un environnement en double complet, mais sauvegarde et restauration est trop lent. Quelle stratégie convient, et qu'est-ce qui reste en marche ?",
        "wrong": [
          "Une copie complète en marche, tout en direct à la fois — une configuration multi-site actif/actif, la seule stratégie assez rapide quand sauvegarde et restauration est trop lent",
          "Seulement des sauvegardes hors ligne, des bandes conservées dans un coffre loin du site, à restaurer entièrement avant de pouvoir servir le moindre trafic aux utilisateurs",
          "Aucun DR, rien de préparé pour un sinistre éventuel, en comptant sur une reconstruction complète de l'environnement après la panne du site principal de production"
        ],
        "x": "Plus rapide que sauvegarde/restauration, moins cher que warm standby."
      },
      "2e2b9827-d2a2-41d0-a709-200af61ab264": {
        "a": "Les composants interagissent par files ou API pour que les pannes ne se propagent pas",
        "q": "Qu'est-ce que le couplage lâche ?",
        "wrong": [
          "Une intégration étroite entre tous les composants du système selon la politique",
          "Des services partageant une base pour toujours voir les mêmes données dans ce contexte",
          "Une conception à serveur unique pour toute l'application à cette échelle"
        ],
        "x": "SQS, SNS et EventBridge découplent les services."
      },
      "2ff0069e-c507-4169-ab73-7a934ca7420f": {
        "a": "Il ajuste le nombre d'instances selon la santé et la demande",
        "q": "Que fait un groupe Auto Scaling ?",
        "wrong": [
          "Il sauvegarde les instances, en copiant les disques chaque nuit",
          "Il chiffre les disques, en brouillant tout ce qui y est stocké localement",
          "Il route le DNS, en transformant les noms en adresses IP en pratique"
        ],
        "x": "Il remplace automatiquement les instances en panne."
      },
      "11b9d83b-598d-4917-a979-92dd642a2d55": {
        "a": "Un secours synchrone dans une autre AZ du cloud dans ce contexte",
        "q": "Qu'est-ce qu'un déploiement de base de données multi-AZ ?",
        "wrong": [
          "Un réplica en lecture dans une autre région pour les lectures en pratique",
          "Une sauvegarde quotidienne, copiée en stockage chaque nuit pour ce réseau",
          "Un cache, gardant les données chaudes en mémoire rapide à ce niveau"
        ],
        "x": "Les réplicas en lecture servent à mettre les lectures à l'échelle, souvent en asynchrone."
      },
      "c0dcc79d-5b69-4896-850a-f048bf08e71f": {
        "a": "Les serveurs ne sont jamais corrigés sur place — ils sont remplacés par de nouvelles images, donc les modifications de l'attaquant sont effacées au prochain déploiement",
        "q": "Un attaquant obtient une persistance sur un serveur en modifiant ses binaires. Pourquoi l'infrastructure immuable fait-elle échouer cette persistance ?",
        "wrong": [
          "Parce que les disques sont montés en lecture seule, donc rien ne peut être écrit dessus, et les binaires modifiés par l'attaquant ne peuvent tout simplement pas être enregistrés sur le serveur",
          "Parce que les serveurs ne se mettent jamais à jour, donc les changements de l'attaquant restent figés sur l'ancienne image et ne se transfèrent jamais quand un nouveau serveur est déployé",
          "Parce que les serveurs immuables sont verrouillés pour que personne ne puisse se connecter, ni l'attaquant ni les administrateurs, ce qui rend toute modification des binaires impossible"
        ],
        "x": "Réduit la dérive de configuration."
      },
      "07adef09-36c9-4c20-b544-4e6e861d87f8": {
        "a": "Exécuter deux environnements et basculer le trafic vers le nouveau en pratique",
        "q": "Qu'est-ce que le déploiement bleu/vert ?",
        "wrong": [
          "Coder les flux de journaux en couleur pour séparer les erreurs bleues et vertes du système",
          "Exécuter deux régions en actif-actif et partager le trafic également pour ce réseau",
          "Un test de reprise après sinistre qui bascule vers un second site à ce niveau"
        ],
        "x": "Le canari déplace d'abord une petite part du trafic."
      }
    },
    "puzzles": {
      "fef7f4b3-2ac9-4f47-97d8-2338db5f4ec0": {
        "prompt": "Ordonnez les stratégies DR de la moins chère (la plus lente) à la plus chère (la plus rapide).",
        "x": "Choisissez la moins chère qui respecte encore le RTO et le RPO de l'entreprise.",
        "items": [
          "Sauvegarde et restauration",
          "Pilot light (pilote allumé)",
          "Warm standby (secours tiède)",
          "Multi-site actif/actif"
        ]
      }
    }
  },
  "cl-containers-iac": {
    "title": "Conteneurs, Kubernetes et IaC",
    "summary": "Docker, objets Kubernetes, Terraform et CI/CD.",
    "cards": {
      "c9cb70f4-3775-455c-800e-183249b9c063": {
        "a": "Les VM exécutent un OS invité complet avec son propre noyau, donnant une isolation plus forte ; les conteneurs partagent le noyau de l'hôte, donc une évasion de noyau touche l'hôte",
        "q": "Vous devez exécuter une charge non fiable avec une forte isolation de l'hôte. Pourquoi choisir une VM plutôt qu'un conteneur ?",
        "wrong": [
          "Parce que conteneurs et machines virtuelles sont la même chose, avec le même noyau partagé et le même niveau d'isolation vis-à-vis de l'hôte qui les exécute tous les deux dans ce cas",
          "Parce que les VM partagent un noyau, comme les conteneurs — les deux tournent sur l'OS de l'hôte, donc l'isolation entre une VM et un conteneur est la même",
          "Parce que les conteneurs exigent un hyperviseur, comme les machines virtuelles, et que cet hyperviseur est précisément ce qui les isole du noyau de l'hôte physique"
        ],
        "x": "Les conteneurs sont plus légers ; les VM donnent une isolation plus forte."
      },
      "04e4d1e2-1361-46e9-8d80-dcfdbb5347e1": {
        "a": "Les couches inchangées sont réutilisées depuis le cache — seule l'instruction changée et celles après se reconstruisent, donc les reconstructions sont rapides",
        "q": "Chaque instruction d'un Dockerfile crée une couche en cache. Comment ce cache accélère-t-il les reconstructions ?",
        "wrong": [
          "Il fait démarrer le conteneur en marche en quelques millisecondes, parce que les couches en cache sont déjà décompressées et prêtes à exécuter dès le lancement du conteneur",
          "Il remplace le besoin d'un registre pour les images construites, parce que chaque couche en cache peut être partagée directement entre les machines de l'équipe de développement",
          "Il permet à un Dockerfile de définir plusieurs conteneurs à la fois — chaque instruction démarre un conteneur différent, donc une reconstruction ne redémarre que ceux changés"
        ],
        "x": "Chaque instruction crée une couche mise en cache."
      },
      "5aa0e0b5-744f-417e-a47f-a9ce327a3b9f": {
        "a": "Un Pod — la plus petite unité déployable de Kubernetes ; Kubernetes planifie des Pods, pas des conteneurs nus, et un Pod enveloppe un ou plusieurs conteneurs partageant réseau et stockage",
        "q": "Pourquoi ne pouvez-vous pas déployer un seul conteneur directement dans Kubernetes — qu'est-ce qui doit l'envelopper ?",
        "wrong": [
          "Un Node, la machine de travail qui exécute les pods du cluster et sur laquelle Kubernetes planifie directement chaque conteneur déployé par les équipes de développement",
          "Un Deployment, qui garde le nombre voulu de réplicas en marche et enveloppe directement le conteneur sans passer par une unité de planification intermédiaire du cluster",
          "Un Container — Kubernetes planifie les conteneurs directement sur les nœuds, donc vous déployez l'image du conteneur elle-même et Kubernetes n'ajoute une enveloppe Pod que pour le réseau et le stockage"
        ],
        "x": "Un ou plusieurs conteneurs partageant réseau et stockage."
      },
      "0ae83c0c-a4ca-4cd6-9636-0af9a246abd0": {
        "a": "Les réplicas de pods voulus et les mises à jour progressives en production",
        "q": "Que gère un Deployment Kubernetes ?",
        "wrong": [
          "Le réseau seulement, en routant le trafic entre les pods dans ce domaine",
          "Les Secrets, en gardant mots de passe et jetons en sécurité dans ce domaine",
          "Les Nodes, les machines de travail qui exécutent les pods selon la politique"
        ],
        "x": "Il utilise des ReplicaSets sous le capot."
      },
      "d517c253-84ad-49e3-8f94-898d65319c46": {
        "a": "Une IP et un nom DNS stables répartissant la charge vers un ensemble de pods",
        "q": "Qu'apporte un Service Kubernetes ?",
        "wrong": [
          "Un stockage persistant partagé par un ensemble de pods dans ce domaine pour ce service",
          "Une construction de conteneur à partir d'un Dockerfile pour ce service dans ce contexte",
          "Un registre d'images pour les conteneurs du cluster selon la politique à cette échelle"
        ],
        "x": "Types : ClusterIP, NodePort, LoadBalancer."
      },
      "51d1d8f6-7a62-4cf2-865d-3191c3400a75": {
        "a": "Non, seulement encodés en base64 par défaut dans ce domaine selon la politique, à cette fin",
        "q": "Les Secrets Kubernetes sont-ils chiffrés par défaut ?",
        "wrong": [
          "Oui, toujours, chiffrés par défaut partout dans le cluster selon la politique à cette échelle",
          "Seulement sur AWS, les autres clouds les laissent ouverts à cette échelle dans ce cas",
          "Seulement dans les namespaces, le reste est laissé ouvert en pratique pour ce réseau"
        ],
        "x": "Activez le chiffrement d'etcd ou utilisez un gestionnaire de secrets externe."
      },
      "d6870c5b-cb7c-47b1-9323-800dbbfc1b2c": {
        "a": "Seul le trafic que la politique autorise atteint ce pod — tout le reste est refusé ; jusqu'à ce qu'une politique sélectionne un pod, le défaut est tout autoriser, dans la plupart des cas",
        "q": "Par défaut, les pods d'un namespace peuvent se parler librement. Qu'est-ce qui change quand vous appliquez une NetworkPolicy qui sélectionne un pod ?",
        "wrong": [
          "Elle configure le DNS, en résolvant les noms en adresses de pods — une fois qu'une politique sélectionne un pod, son nom ne se résout que vers les pods que la politique l'autorise à joindre",
          "Elle définit des limites de ressources, en plafonnant l'usage CPU et mémoire des pods sélectionnés, sans changer du tout quels pods peuvent se parler dans le namespace du cluster",
          "Elle construit des images, en compilant le code en couches de conteneur pour le cluster, puis elle déploie ces images sur les pods sélectionnés par la politique du namespace"
        ],
        "x": "Les pods peuvent se parler librement jusqu'à ce que des politiques s'appliquent."
      },
      "cf4d5256-cf52-4579-bfee-c2babb41c33b": {
        "a": "Plan montre les changements que Terraform ferait sans les appliquer — le relire attrape les changements destructeurs avant qu'ils touchent l'infrastructure réelle",
        "q": "Pourquoi la sortie de `terraform plan` devrait-elle être relue dans une pull request avant que quiconque lance `apply` ?",
        "wrong": [
          "Parce que plan applique les changements, en créant de vraies ressources dans le cloud — relire la sortie dans une pull request est trop tard une fois les ressources créées",
          "Parce que plan supprime l'état, en effaçant l'enregistrement de tout ce qui existe, et que la relecture dans la pull request est le seul moyen de conserver une copie de cet état",
          "Parce que plan formate le code, en rangeant l'indentation et les espaces du fichier, et que la pull request sert à vérifier ce formatage avant la fusion dans la branche principale"
        ],
        "x": "Relisez le plan dans les pull requests avant apply."
      },
      "4b733a9b-1bcc-4036-877e-9755332fa077": {
        "a": "Il empêche la corruption concurrente et partage l'état en sécurité",
        "q": "Pourquoi stocker l'état Terraform à distance avec verrouillage ?",
        "wrong": [
          "Des plans plus rapides, parce que l'état est en cache localement en pratique",
          "C'est exigé par AWS pour tout déploiement Terraform en pratique",
          "Pour éviter les fournisseurs dans la configuration Terraform à ce niveau"
        ],
        "x": "L'état peut contenir des secrets : chiffrez-le et restreignez l'accès."
      },
      "108334a8-aab7-4fcf-9266-2f6812925932": {
        "a": "Git est la source de vérité pour le cluster à cette échelle",
        "q": "Qu'est-ce que GitOps ?",
        "wrong": [
          "Héberger Git sur Kubernetes",
          "Des changements kubectl manuels, en tapant les commandes à la main",
          "Une méthode de sauvegarde Git, en copiant les dépôts chaque nuit"
        ],
        "x": "Argo CD et Flux sont des outils courants."
      },
      "e03e223a-e9eb-4727-aaf0-407ca2e0bcdd": {
        "a": "Une évasion en root possède l'hôte — exécuter les conteneurs en non-root, abandonner les capacités et utiliser des systèmes de fichiers en lecture seule limite les dégâts",
        "q": "Un conteneur tournant en root s'échappe vers l'hôte. Quel est l'impact au pire cas, et quelle pratique le limite ?",
        "wrong": [
          "Le conteneur redémarre simplement — une évasion ne peut pas atteindre l'hôte, parce que les conteneurs sont isolés par défaut et root dans un conteneur n'a aucun privilège sur l'hôte",
          "Le pire cas est un démarrage de conteneur plus lent que prévu, parce que l'hôte doit vérifier chaque capacité du conteneur échappé avant de le laisser repartir sur la machine",
          "La pratique qui le limite est d'exécuter le conteneur avec plus de CPU alloué, pour que le processus échappé sature plus vite et soit tué par le noyau de l'hôte physique"
        ],
        "x": "Abandonnez aussi les capacités et utilisez des systèmes de fichiers en lecture seule."
      }
    }
  },
  "cl-security": {
    "title": "Ingénierie de la sécurité cloud",
    "summary": "Politiques IAM, chiffrement, détection et gestion de la posture.",
    "cards": {
      "676fa4d9-534e-4953-a352-a70905b315bc": {
        "a": "Un Deny explicite, où qu'il soit dans les politiques, dans l'ensemble",
        "q": "Dans l'évaluation des politiques IAM d'AWS, qu'est-ce qui gagne toujours ?",
        "wrong": [
          "Un Allow explicite, où qu'il soit dans les politiques",
          "La politique la plus récente attachée au compte concerné",
          "La politique de ressource attachée au service visé ici"
        ],
        "x": "Par défaut, refus implicite ; un allow explicite est requis ; le deny explicite écrase tout."
      },
      "4626af37-605d-4db5-971c-bd551fce30de": {
        "a": "Une Service Control Policy qui plafonne les permissions du compte",
        "q": "Qu'est-ce qu'un SCP ?",
        "wrong": [
          "Un groupe de sécurité, pare-feu autour de chaque instance EC2 dans la pratique",
          "Une politique de bucket S3, contrôlant l'accès aux objets stockés au quotidien",
          "Une politique de clé KMS, contrôlant qui peut utiliser les clés"
        ],
        "x": "Les SCP n'accordent pas de permissions ; elles fixent des garde-fous."
      },
      "f2a27425-b78a-43e2-9c66-bca24065b6ed": {
        "a": "Les rôles fournissent des identifiants courts, renouvelés automatiquement",
        "q": "Pourquoi préférer les rôles IAM aux clés d'accès de longue durée ?",
        "wrong": [
          "Les rôles coûtent moins cher que les utilisateurs IAM avec clés dans la pratique",
          "Les clés d'accès ne peuvent pas être utilisées dans le code source au quotidien",
          "Les rôles IAM n'ont aucune permission attachée par défaut ici dans ce contexte"
        ],
        "x": "Utilisez les rôles pour EC2, Lambda et la CI (fédération OIDC)."
      },
      "5230c583-a647-42b1-a470-39edb8e307ac": {
        "a": "Chiffrement par enveloppe : la clé de données fait le chiffrement local rapide, la clé maîtresse (dans KMS) ne protège que la clé de données",
        "q": "Pourquoi chiffrer la clé de données avec une clé maîtresse plutôt que chiffrer toutes vos données directement avec la clé maîtresse ?",
        "wrong": [
          "Parce que chiffrer des e-mails exige deux clés différentes à la fois dans la pratique au quotidien dans ce contexte pour les équipes",
          "Parce que chiffrer deux fois avec AES exige deux clés maîtresses : la première chiffre les données, la seconde chiffre la première, c'est l'enveloppe",
          "Parce que hacher deux fois est plus sûr que hacher une seule fois dans ce contexte pour les équipes sur le terrain en environnement réel"
        ],
        "x": "KMS détient la clé maîtresse ; les clés de données servent localement."
      },
      "8fdf9784-b73e-419f-9431-264b3b2d635f": {
        "a": "Une mauvaise configuration cloud : le CSPM scanne en continu contre des référentiels ; il ne bloque pas le trafic en ligne comme un pare-feu",
        "q": "Un scan CSPM signale un bucket S3 public. Quelle classe de problème a-t-il trouvée, et que ne fait pas le CSPM ?",
        "wrong": [
          "Un résultat de pentest, en attaquant activement le système : un scan CSPM sonde le cloud comme un testeur d'intrusion, en exploitant le bucket",
          "Un problème de coût, suivant les dépenses cloud par équipe projet au quotidien dans ce contexte pour les équipes sur le terrain",
          "Un échec de sauvegarde, des instantanés de ressources cloud manquants dans ce contexte pour les équipes sur le terrain"
        ],
        "x": "Vérifications contre des référentiels comme CIS."
      },
      "742e2b84-5681-457f-8ae3-183efbfc0fab": {
        "a": "Une plateforme combinant CSPM, CWPP et CIEM ensemble",
        "q": "Qu'est-ce que le CNAPP ?",
        "wrong": [
          "Un VPN cloud, tunnelisant le trafic vers le bureau central",
          "Un SIEM seulement, collectant les journaux de partout ici",
          "Une distribution Kubernetes, le cluster packagé d'un fournisseur"
        ],
        "x": "Cloud-Native Application Protection Platform."
      },
      "249db65c-ccd5-4cf4-a339-d5bd8ab8e0e5": {
        "a": "Détection des menaces depuis CloudTrail, Flow Logs et DNS",
        "q": "Que fait AWS GuardDuty ?",
        "wrong": [
          "Bloque toutes les attaques, arrêtant chaque menace net ici",
          "Chiffre les données, les brouillant avant tout stockage ici",
          "Gère IAM, contrôlant qui peut faire quoi dans le compte"
        ],
        "x": "Azure : Defender for Cloud ; GCP : Security Command Center."
      },
      "3933fbe6-2c2b-4e2b-b6dc-b2e7de9658cc": {
        "a": "Il exige un jeton de session, bloquant la plupart des vols SSRF",
        "q": "Pourquoi imposer IMDSv2 sur EC2 ?",
        "wrong": [
          "Il accélère le démarrage en mettant les métadonnées en cache dans la pratique",
          "Il coûte moins cher que l'ancien service de métadonnées ici au quotidien",
          "Il active IPv6 sur toutes les instances du compte concerné dans ce contexte"
        ],
        "x": "La compromission de Capital One (2019) passait par une SSRF vers les métadonnées d'instance."
      },
      "8c5cb75c-4f79-4aff-a3ac-2af50e92dd0b": {
        "a": "Des réglages écrasant toute ACL ou politique publique, dans ce service",
        "q": "Qu'est-ce que S3 Block Public Access ?",
        "wrong": [
          "Chiffrement au repos, brouillant chaque objet stocké dans S3",
          "Versioning, gardant chaque copie précédente des objets ici",
          "Un CDN, mettant les objets publics en cache près des clients"
        ],
        "x": "Activez-le au niveau du compte par défaut."
      },
      "42e81859-8fd3-4e83-acb5-5782844f377d": {
        "a": "Gérer les droits pour repérer les permissions excessives",
        "q": "Qu'est-ce que le CIEM ?",
        "wrong": [
          "E-mail cloud, boîtes aux lettres hébergées pour l'entreprise",
          "Images de conteneurs, applications packagées prêtes à tourner",
          "Rapports de coûts, détaillant la facture mensuelle du cloud"
        ],
        "x": "La plupart des identités cloud n'utilisent qu'une infime part de ce qui leur est accordé."
      },
      "ab6a2daf-7b57-47c9-8adf-d059d531a4ea": {
        "a": "Un compte administrateur d'urgence strictement contrôlé, en usage normal",
        "q": "Qu'est-ce qu'un compte break-glass ?",
        "wrong": [
          "Un admin partagé, une connexion pour toute l'équipe projet",
          "Un compte de test, utilisé pour essayer des choses sans risque",
          "Un compte de service, utilisé par les applications, pas les gens"
        ],
        "x": "Surveillé, protégé par MFA, utilisé seulement quand l'accès normal échoue."
      }
    }
  },
  "cl-ccsp": {
    "title": "Gouvernance de la sécurité cloud (concepts CCSP)",
    "summary": "Cycle de vie des données, aspects juridiques et assurance dans le cloud.",
    "cards": {
      "f0f7b380-b47c-4f7d-b710-1c0a8964feed": {
        "a": "Créer, stocker, utiliser, partager, archiver, détruire",
        "q": "Quelles sont les étapes du cycle de vie des données cloud de la CSA ?",
        "wrong": [
          "Collecter, traiter, supprimer les données à la fin du cycle",
          "Planifier, construire, exploiter les systèmes dans le cloud",
          "Ingérer, analyser, visualiser les données dans des tableaux"
        ],
        "x": "Appliquez des contrôles à chaque étape."
      },
      "06404bec-51bc-4b2d-9b4d-f772087bd9bf": {
        "a": "Détruire les clés pour rendre les données irrécupérables, dans ce système",
        "q": "Qu'est-ce que le crypto-shredding ?",
        "wrong": [
          "Broyer physiquement les disques, les réduisant en miettes fines",
          "Supprimer les fichiers, les retirant du disque de stockage ici",
          "Écraser avec des zéros, effaçant chaque secteur du disque dur"
        ],
        "x": "Le moyen pratique d'assainir les données dans le cloud."
      },
      "d6c17b98-90fa-43d6-a830-3ec0c311ce41": {
        "a": "Souveraineté des données : les données sont soumises aux lois du pays où elles résident, la région doit donc les garder sous le droit de l'UE",
        "q": "Un client européen exige que ses données ne quittent jamais l'UE. Quelle exigence est-ce, et que doit satisfaire la région cloud ?",
        "wrong": [
          "Posséder votre propre centre de données, bâti sur votre terrain dans la pratique au quotidien dans ce contexte pour les équipes",
          "Chiffrer les données, les brouillant avant tout stockage cloud au quotidien dans ce contexte pour les équipes sur le terrain",
          "Auto-héberger les clés, les gardant sur vos serveurs : si vous détenez les clés localement, les données restent sous votre loi où qu'elles soient"
        ],
        "x": "Les règles de résidence pilotent le choix de région pour les données régulées."
      },
      "e04ebb09-632c-42f4-b754-9b0e5d68c17d": {
        "a": "Un cadre de contrôles de sécurité spécifique au cloud, pour ce service",
        "q": "Qu'est-ce que la Cloud Controls Matrix de la CSA ?",
        "wrong": [
          "Une grille tarifaire, ce que chaque service coûte par heure",
          "Un diagramme réseau, montrant comment les systèmes se relient",
          "Une politique Kubernetes, des règles pour pods et namespaces"
        ],
        "x": "Le registre CSA STAR publie les évaluations des fournisseurs."
      },
      "eab88895-f195-4b7b-99c5-a0680bdbb224": {
        "a": "Bring your own key / hold your own key pour le chiffrement fournisseur",
        "q": "Que signifie BYOK / HYOK ?",
        "wrong": [
          "Apportez votre propre clavier pour taper sur les consoles cloud dans la pratique",
          "Un modèle de licence où vous apportez vos licences logicielles au quotidien",
          "Une méthode de sauvegarde des données vers un autre fournisseur dans ce contexte"
        ],
        "x": "Plus de contrôle sur les clés, plus de responsabilité opérationnelle."
      },
      "56a1713c-b8b7-4576-b955-a4f7fee6f51c": {
        "a": "Données distribuées, contrôlées par le fournisseur cloud, dans ce service",
        "q": "Pourquoi l'e-discovery est-il plus difficile dans le cloud ?",
        "wrong": [
          "Les données cloud sont chiffrées, brouillées avant stockage ici",
          "Il n'y a aucune donnée, rien n'est stocké nulle part dans le cloud",
          "Les lois ne s'appliquent pas, le cloud n'est pas régulé du tout"
        ],
        "x": "Les contrats doivent définir le legal hold et le support d'accès."
      },
      "85f51735-e61d-4961-b356-60c8ee9a00d0": {
        "a": "Des défauts d'isolation exposant les données entre clients",
        "q": "Qu'est-ce que le risque multi-tenant ?",
        "wrong": [
          "Trop d'utilisateurs par compte",
          "Payer deux fois, facturé encore pour le même service cloud ici",
          "Chevauchement DNS, deux zones revendiquant les mêmes noms ici"
        ],
        "x": "Les fournisseurs atténuent par l'isolation hyperviseur et logique."
      },
      "bf7ed338-c265-4139-bede-e65ea1cd81d2": {
        "a": "Objectifs de disponibilité, réponse du support et recours, en usage normal",
        "q": "Que doit définir un SLA cloud ?",
        "wrong": [
          "Seulement les prix, ce que chaque service coûte par heure exacte",
          "Les noms des employés, qui travaille dans l'équipe de support",
          "Le code source, le code de l'application lui-même en entier"
        ],
        "x": "Les crédits de service couvrent rarement les vraies pertes métier."
      },
      "bd8e4fad-d6c3-43bc-8ade-b865f772a4be": {
        "a": "Les fournisseurs autorisent rarement les audits clients ; vous vous appuyez sur des rapports tiers",
        "q": "Qu'est-ce que le problème du « droit d'audit » dans le cloud ?",
        "wrong": [
          "Les clients peuvent toujours auditer les centres de données dans la pratique au quotidien",
          "Les clients peuvent auditer tout centre de données sur demande au quotidien dans ce contexte pour les équipes",
          "Seulement pour les services SaaS hébergés chez le fournisseur dans ce contexte pour les équipes"
        ],
        "x": "Utilisez les attestations SOC 2, ISO 27001 et FedRAMP."
      },
      "16e71936-a28f-40f4-a4fb-2b00ca0973ce": {
        "a": "Autorisation du gouvernement américain pour les services cloud",
        "q": "Qu'est-ce que FedRAMP ?",
        "wrong": [
          "Une loi européenne de vie privée, régulant les données perso",
          "Une région cloud, zone géographique de centres de données ici",
          "Un standard de cartes, règles pour traiter les cartes de paiement"
        ],
        "x": "Référentiels Low, Moderate et High basés sur NIST SP 800-53."
      }
    }
  },
  "cl-sre": {
    "title": "Fiabilité et observabilité",
    "summary": "SLO, budgets d’erreurs, les trois piliers et ingénierie du chaos.",
    "cards": {
      "eae1a4e7-01c4-4922-8fc9-45a6c6678808": {
        "a": "Indicateur mesuré, cible interne, promesse contractuelle",
        "q": "SLI contre SLO contre SLA ?",
        "wrong": [
          "SLI, SLO et SLA sont la même mesure de fiabilité du service",
          "Le SLA est interne, jamais partagé avec les clients du service",
          "Le SLO est contractuel, écrit dans chaque accord client signé"
        ],
        "x": "Par ex. SLI latence ; SLO 99,9 % sous 300 ms ; SLA avec pénalités."
      },
      "40da65bd-32e6-41b3-80a5-c2794e826c18": {
        "a": "La non-fiabilité autorisée qu'implique le SLO du service, pour ce système",
        "q": "Qu'est-ce qu'un budget d'erreurs ?",
        "wrong": [
          "Un budget financier, combien d'argent est disponible ici même",
          "Un compte de bugs, combien de défauts sont ouverts en ce moment",
          "Un quota de sauvegarde, combien peut être stocké en sécurité"
        ],
        "x": "99,9 % mensuel autorise environ 43 minutes d'indisponibilité."
      },
      "747c221d-2014-4ca3-b219-1c9dac2e0990": {
        "a": "Métriques, journaux et traces des requêtes du service, dans l'ensemble",
        "q": "Quels sont les trois piliers de l'observabilité ?",
        "wrong": [
          "CPU, RAM et disque des serveurs qui hébergent le service ici",
          "Alertes, tickets et tableaux de bord de l'équipe d'astreinte",
          "Dev, test et prod, les environnements de livraison du code"
        ],
        "x": "OpenTelemetry est le standard ouvert pour collecter les trois."
      },
      "b1056e1a-0913-4609-852c-881e0c4e561a": {
        "a": "Latence, trafic, erreurs et saturation du service visé, dans ce système",
        "q": "Quels sont les quatre signaux dorés ?",
        "wrong": [
          "CPU, RAM, disque et réseau des machines du centre de données",
          "Disponibilité, coût, utilisateurs et bugs du produit en ligne",
          "RPO, RTO, MTTR et MTBF des plans de reprise après sinistre"
        ],
        "x": "Issus du livre SRE de Google."
      },
      "fd32ebd2-03d5-4071-90f1-c7b9f050005e": {
        "a": "Suivre une requête à travers de nombreux services ici",
        "q": "À quoi sert le traçage distribué ?",
        "wrong": [
          "Compter les lignes de journal par service dans le système ici",
          "Suivre les coûts de chaque service cloud facturé par mois ici",
          "Cartographier les sous-réseaux du VPC de production en entier"
        ],
        "x": "Trouve le saut lent ou en échec."
      },
      "28b936c1-758c-46f0-882b-8754586c313e": {
        "a": "Injecter délibérément des pannes pour tester la résilience, pour l'usage quotidien",
        "q": "Qu'est-ce que l'ingénierie du chaos ?",
        "wrong": [
          "Déploiements aléatoires, livrer du code sans aucun plan précis",
          "Aucun test, livrer du code directement en production sans filet",
          "Une méthode de piratage, s'introduire depuis l'extérieur ici"
        ],
        "x": "Commencez petit en staging, avec un rayon d'impact défini."
      },
      "a5387a4d-5fad-447f-ac7e-34ce87e1e14c": {
        "a": "Elle signale un impact utilisateur avec une réponse claire, pour ce service",
        "q": "Qu'est-ce qui rend une alerte actionnable ?",
        "wrong": [
          "Elle se déclenche souvent, plusieurs fois par jour en moyenne",
          "Elle utilise le rouge, la couleur du danger dans les consoles",
          "Elle va à tout le monde dans l'entreprise en même temps ici"
        ],
        "x": "Alertez sur les symptômes (consommation du SLO), pas chaque cause."
      },
      "2d6c2074-6cca-4f04-b677-be782cc49e6c": {
        "a": "Une revue centrée sur les systèmes, pas les individus, dans ce système",
        "q": "Qu'est-ce qu'un postmortem sans blâme ?",
        "wrong": [
          "Licencier le personnel, renvoyer qui a causé la panne majeure",
          "Sauter les revues, passer à autre chose sans rien apprendre",
          "Un processus juridique, avocats et dépôts au tribunal inclus"
        ],
        "x": "Encourage les signalements honnêtes."
      },
      "39c57341-4f83-4a8d-87b3-7ec460d5ad25": {
        "a": "Travail opérationnel manuel, répétitif et automatisable, en usage normal",
        "q": "Qu'est-ce que le toil en SRE ?",
        "wrong": [
          "Travail d'ingénierie difficile sur de nouvelles fonctionnalités",
          "La paie d'astreinte pour les nuits et les week-ends travaillés",
          "La planification de projet avec les parties prenantes métier"
        ],
        "x": "Google SRE vise à le garder sous 50 % du temps."
      },
      "21b50971-7a8f-4c4f-a4e4-f7dc33e53b4a": {
        "a": "Tient le trafic à l'écart jusqu'à ce que le pod serve",
        "q": "Que fait une sonde de readiness dans Kubernetes ?",
        "wrong": [
          "Redémarre les pods, les tuant et les recréant de zéro ici même",
          "Met les nœuds à l'échelle",
          "Fait tourner les secrets, remplaçant les mots de passe souvent"
        ],
        "x": "Les sondes de liveness redémarrent les conteneurs bloqués."
      }
    },
    "puzzles": {
      "cd93d211-317e-43b8-8d53-0d9db0d1f0d4": {
        "prompt": "Un mois de 30 jours avec un SLO de disponibilité de 99,9 % autorise combien de minutes d'indisponibilité ?",
        "x": "30 × 24 × 60 = 43 200 minutes, et 0,1 % de cela fait 43,2 minutes. C'est votre budget d'erreurs."
      }
    }
  }
};
