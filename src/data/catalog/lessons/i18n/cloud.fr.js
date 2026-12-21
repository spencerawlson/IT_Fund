// Traduction fr-FR (français de France, registre « vous ») des leçons
// Cloud (9/9 : cl-concepts … cl-sre ; cl-concepts …
// cl-containers-iac traduites les 2026-12-20, cl-security,
// cl-ccsp et cl-sre les 2026-12-21 — les cartes
// de cl-concepts étaient déjà dans free-decks.fr.js) —
// source d'auteur uniquement, lue par scripts/export-content.mjs.
// Ne jamais importer depuis le code de l'application : le corps
// gratuit traduit rejoint le bundle public via
// freeLessonContentI18n, comme net-osi/sec-concepts/lx-cli/py-basics.
// Structure strictement parallèle à ../cloud.js — le test de parité
// src/i18n/lessonI18n.test.js le vérifie. Les commandes, le code et
// les acronymes restent en anglais ; les commentaires et libellés
// sont traduits.

/** @type {Record<string, import('../../schema').LessonContent>} */
export default {
  "cl-concepts": {
    "cheatSheet": [
      [
        "NIST 800-145",
        "5 caractéristiques : libre-service, accès réseau, mutualisation, élasticité, mesuré"
      ],
      [
        "IaaS — Infrastructure as a Service",
        "Le client gère l'OS et au-dessus"
      ],
      [
        "PaaS — Platform as a Service",
        "Le fournisseur exploite l'OS et le runtime"
      ],
      [
        "FaaS — Function as a Service",
        "Fonctions serverless, par ex. Lambda"
      ],
      [
        "SaaS — Software as a Service",
        "Le client garde données, utilisateurs, accès"
      ],
      [
        "Hybride / communautaire",
        "Sur site + public / partagé par un secteur"
      ],
      [
        "Responsabilité partagée",
        "Fournisseur : du cloud ; client : dans le cloud"
      ],
      [
        "CapEx → OpEx",
        "Payer à l'usage"
      ],
      [
        "Élasticité",
        "Mise à l'échelle automatique dans les deux sens"
      ],
      [
        "Région contre AZ",
        "Géographie contre centres de données isolés"
      ],
      [
        "Emplacement périphérique",
        "Cache CDN près des utilisateurs"
      ],
      [
        "Dépendance (lock-in)",
        "Atténuer : standards ouverts, conteneurs, IaC"
      ]
    ],
    "examples": [
      {
        "code": "Couche          Sur site  IaaS        PaaS        SaaS\n--------------  --------  ----------  ----------  ----------\nDonnées & accès Vous      Vous        Vous        Vous\nApplication     Vous      Vous        Vous        Fournisseur\nRuntime / OS    Vous      Vous        Fournisseur Fournisseur\nVirtualisation  Vous      Fournisseur Fournisseur Fournisseur\nMatériel        Vous      Fournisseur Fournisseur Fournisseur",
        "explanation": "Chaque pas de l'IaaS au SaaS confie plus de couches au fournisseur, mais vos données et qui peut y accéder restent toujours à vous.",
        "title": "Qui gère quoi"
      }
    ],
    "further_reading": [
      {
        "title": "NIST SP 800-145: The NIST Definition of Cloud Computing",
        "url": "https://csrc.nist.gov/pubs/sp/800/145/final"
      },
      {
        "title": "NIST SP 800-144: Guidelines on Security and Privacy in Public Cloud Computing",
        "url": "https://csrc.nist.gov/pubs/sp/800/144/final"
      },
      {
        "title": "Cloud Security Alliance — Security Guidance v4",
        "url": "https://cloudsecurityalliance.org/artifacts/security-guidance-v4"
      }
    ],
    "learn": [
      {
        "body": [
          "Le NIST SP 800-145 définit cinq caractéristiques essentielles : libre-service à la demande, accès réseau étendu, mutualisation des ressources, élasticité rapide et service mesuré. Si vous ne pouvez pas le provisionner vous-même en quelques minutes et payer à l'usage, c'est de l'hébergement, pas du cloud.",
          "L'élasticité signifie que les ressources augmentent et diminuent automatiquement avec la demande. L'évolutivité (scalability) est la capacité de croître ; l'élasticité, c'est le faire automatiquement, dans les deux sens. Financièrement, le cloud déplace la dépense du CapEx (acheter le matériel d'avance) vers l'OpEx (payer à l'usage)."
        ],
        "heading": "Ce qui fait qu'une chose est « cloud »"
      },
      {
        "body": [
          "Les trois modèles de service forment une échelle graduée de qui gère quoi : plus vous louez haut dans la pile, moins vous exploitez — et moins vous contrôlez.",
          {
            "stack": {
              "items": [
                {
                  "badge": "IaaS",
                  "does": "Le fournisseur exploite le matériel, la virtualisation et les installations ; vous gérez le système d'exploitation, le runtime, le middleware, les données et les applications. Le plus de contrôle, le plus de responsabilité — y compris appliquer vous-même les correctifs de l'OS.",
                  "examples": "EC2, machines virtuelles Azure — examen : vous corrigez l'OS",
                  "name": "IaaS — Infrastructure as a Service",
                  "tag": "vous gérez : l'OS et au-dessus",
                  "tone": 2
                },
                {
                  "badge": "PaaS",
                  "does": "Le fournisseur ajoute l'OS, le runtime et le middleware de son côté ; vous déployez du code et des données. Vous cessez de corriger des serveurs, mais vous restez propriétaire de l'application, de sa configuration et de ses vulnérabilités.",
                  "examples": "App Service, Elastic Beanstalk — examen : vous ne touchez jamais l'OS",
                  "name": "PaaS — Platform as a Service",
                  "tag": "vous gérez : code et données",
                  "tone": 4
                },
                {
                  "badge": "FaaS",
                  "does": "Le serverless : un pas au-delà du PaaS. Vous déployez des fonctions isolées ; le fournisseur les exécute, les met à l'échelle et les facture à la milliseconde. Aucun serveur à gérer — mais attention aux démarrages à froid, aux délais d'exécution et à la dépendance au fournisseur.",
                  "examples": "Lambda, Azure Functions — examen : facturé par invocation",
                  "name": "FaaS — Function as a Service",
                  "tag": "vous gérez : les fonctions seulement",
                  "tone": 5
                },
                {
                  "badge": "SaaS",
                  "does": "Le fournisseur exploite toute l'application ; vous la configurez et vous restez propriétaire de vos données, de vos utilisateurs et des accès. La charge d'exploitation la plus faible — mais un réglage de partage mal configuré reste votre violation, pas la sienne.",
                  "examples": "Microsoft 365, Salesforce — examen : données et accès restent à vous",
                  "name": "SaaS — Software as a Service",
                  "tag": "vous gérez : données et utilisateurs",
                  "tone": 6
                }
              ],
              "title": "Modèles de service cloud : qui gère quoi"
            }
          },
          "Le déploiement est une question distincte du modèle de service : où le cloud vit physiquement et avec qui il est partagé.",
          {
            "stack": {
              "items": [
                {
                  "badge": "Pub",
                  "does": "De la capacité de calcul vendue à tous sur Internet, sur une infrastructure partagée. Le moins cher et le plus élastique ; vous partagez le bâtiment avec des inconnus, isolés par les contrôles du fournisseur.",
                  "examples": "Startups, dev/test, charges web élastiques",
                  "name": "Cloud public",
                  "tag": "propriété du fournisseur",
                  "tone": 1
                },
                {
                  "badge": "Priv",
                  "does": "Une infrastructure cloud exploitée uniquement pour une organisation, sur site ou hébergée. Plus de contrôle et d'isolation — mais vous portez la planification de capacité que le cloud public devait supprimer.",
                  "examples": "Données réglementées, règles strictes de résidence",
                  "name": "Cloud privé",
                  "tag": "locataire unique",
                  "tone": 2
                },
                {
                  "badge": "Comm",
                  "does": "Partagé par plusieurs organisations ayant des préoccupations communes — hôpitaux, administrations, consortiums de recherche. Répartit les coûts et l'effort de conformité entre des membres aux besoins similaires.",
                  "examples": "Santé, administrations, groupes de recherche",
                  "name": "Cloud communautaire",
                  "tag": "partagé par un secteur",
                  "tone": 3
                },
                {
                  "badge": "Hyb",
                  "does": "Le sur-site ou le cloud privé fonctionnant avec le cloud public : débordement vers le public aux pics de demande, données réglementées gardées à la maison. Le modèle que la plupart des entreprises réelles exploitent effectivement.",
                  "examples": "Données sensibles en local, débordement vers le public",
                  "name": "Cloud hybride",
                  "tag": "mixte",
                  "tone": 4
                }
              ],
              "title": "Modèles de déploiement cloud"
            }
          }
        ],
        "heading": "Modèles de service et de déploiement"
      },
      {
        "body": [
          "Le fournisseur sécurise le cloud lui-même (centres de données, matériel, couche de virtualisation) ; le client sécurise ce qu'il met dans le cloud. La répartition se déplace selon le modèle : en IaaS vous corrigez l'OS ; en SaaS, non.",
          "Certaines responsabilités ne bougent jamais. Dans tous les modèles, le client est propriétaire de ses données, de ses utilisateurs et de la configuration des accès. Un compartiment de stockage public mal configuré est toujours le problème du client."
        ],
        "heading": "Responsabilité partagée"
      },
      {
        "body": [
          "Une région est une zone géographique ; une zone de disponibilité (AZ) est un ou plusieurs centres de données isolés au sein d'une région, avec une alimentation et un réseau indépendants. Répartissez les charges entre AZ pour la haute disponibilité, et entre régions pour la reprise après sinistre. Les emplacements périphériques mettent le contenu en cache près des utilisateurs dans le cadre d'un CDN, comme CloudFront, Azure Front Door ou Cloud CDN.",
          "La dépendance au fournisseur (vendor lock-in) est la dépendance aux services propriétaires d'un seul fournisseur. Réduisez-la avec des standards ouverts, des conteneurs et une infrastructure as code portable, et acceptez-la délibérément quand un service géré en vaut la peine."
        ],
        "heading": "Où le cloud s'exécute"
      }
    ],
    "overview": [
      "Le cloud a changé la façon dont les organisations achètent et exploitent l'informatique : une capacité à la demande, payée à l'usage, gérée par des API. Il a aussi changé qui est responsable de quoi, et la mécompréhension de cette répartition est derrière de nombreuses violations dans le cloud.",
      "Cette leçon couvre la définition du NIST, les modèles de service et de déploiement, le modèle de responsabilité partagée, CapEx contre OpEx, l'élasticité, les régions, les zones de disponibilité et les emplacements périphériques (edge), ainsi que la dépendance au fournisseur (vendor lock-in)."
    ]
  },
  "cl-core-services": {
    "cheatSheet": [
      [
        "VM",
        "EC2 · Azure VMs · Compute Engine"
      ],
      [
        "Stockage objet",
        "S3 · Blob Storage · Cloud Storage"
      ],
      [
        "Bloc / fichiers",
        "EBS (une instance) / EFS (partagé)"
      ],
      [
        "Archive",
        "S3 Glacier (Deep Archive le moins cher)"
      ],
      [
        "BD relationnelle",
        "RDS/Aurora · Azure SQL · Cloud SQL"
      ],
      [
        "NoSQL",
        "DynamoDB · Cosmos DB · Firestore/Bigtable"
      ],
      [
        "Réseau",
        "VPC · VNet · VPC (mondial sur GCP)"
      ],
      [
        "Identité",
        "IAM · Entra ID · Cloud IAM"
      ],
      [
        "Audit d'API",
        "CloudTrail · Activity Log · Cloud Audit Logs"
      ],
      [
        "Supervision",
        "CloudWatch · Azure Monitor · Cloud Monitoring"
      ],
      [
        "Kubernetes",
        "EKS · AKS · GKE"
      ],
      [
        "AWS Organizations",
        "Gestion multi-comptes avec SCP"
      ]
    ],
    "examples": [
      {
        "code": "Besoin             AWS            Azure                 Google Cloud\n-----------------  -------------  --------------------  ---------------\nMachines virtuelles EC2            Virtual Machines      Compute Engine\nStockage objet     S3             Blob Storage          Cloud Storage\nFonctions serverless Lambda         Functions             Cloud Run functions\nSQL managé         RDS            Azure SQL Database    Cloud SQL\nKubernetes         EKS            AKS                   GKE",
        "explanation": "Les concepts se transfèrent entre fournisseurs ; apprenez d'abord la catégorie et ensuite le nom du produit.",
        "title": "Même besoin, trois clouds"
      }
    ],
    "further_reading": [
      {
        "title": "AWS documentation",
        "url": "https://docs.aws.amazon.com/"
      },
      {
        "title": "Google Cloud products",
        "url": "https://cloud.google.com/products"
      },
      {
        "title": "AWS Well-Architected Framework",
        "url": "https://docs.aws.amazon.com/wellarchitected/latest/userguide/"
      }
    ],
    "learn": [
      {
        "body": [
          "Les machines virtuelles sont EC2 sur AWS, Virtual Machines sur Azure et Compute Engine sur GCP. Kubernetes managé, c'est EKS, AKS et GKE.",
          "Le stockage objet (S3, Azure Blob Storage, Google Cloud Storage) conserve les fichiers comme des objets dans des buckets, accessibles en HTTPS : bon marché, durable et pratiquement illimité. Le stockage bloc (EBS sur AWS) est un disque virtuel attaché à une instance ; EFS fournit un stockage de fichiers partagé. Pour les archives rarement consultées, les classes S3 Glacier sont bien moins chères, Deep Archive étant la moins chère, mais la récupération prend de quelques minutes à quelques heures."
        ],
        "heading": "Calcul et stockage"
      },
      {
        "body": [
          "Les bases de données relationnelles managées (RDS et Aurora sur AWS, Azure SQL Database, Cloud SQL) prennent en charge les correctifs, les sauvegardes et le basculement. Les magasins clé-valeur NoSQL managés incluent DynamoDB, Cosmos DB, et Firestore ou Bigtable.",
          "Votre réseau virtuel isolé est un VPC sur AWS, un VNet sur Azure et un VPC sur GCP (où les VPC sont mondiaux plutôt que régionaux)."
        ],
        "heading": "Bases de données et réseaux"
      },
      {
        "body": [
          "L'identité, c'est IAM sur AWS (avec IAM Identity Center pour l'authentification unique), Microsoft Entra ID sur Azure et Cloud IAM sur GCP. Chaque appel d'API peut être enregistré pour l'audit : CloudTrail sur AWS, Activity Log sur Azure et Cloud Audit Logs sur GCP. Les métriques et journaux vont vers CloudWatch, Azure Monitor, ou Cloud Monitoring et Logging.",
          "AWS Organizations gère de façon centrale de nombreux comptes avec des Service Control Policies. Des comptes séparés pour la production, le développement et la sécurité sont la frontière d'isolation recommandée, car un problème dans un compte ne peut pas toucher directement un autre."
        ],
        "heading": "Identité, audit et supervision"
      },
      {
        "body": [
          "Prenez une application simple à trois niveaux et placez chaque partie sur les services ci-dessus. Le frontend statique — HTML, CSS et images — repose dans le stockage objet, servi directement en HTTPS sans serveur à corriger. La logique applicative tourne sur des machines virtuelles ou dans des conteneurs derrière un répartiteur de charge, donc une instance en panne ne fait jamais tomber le site.",
          "Les données des utilisateurs vivent dans une base de données relationnelle managée, qui gère sauvegardes et basculement pour vous, tandis que l'état de session va dans un magasin clé-valeur managé. Le DNS pointe le domaine vers le répartiteur de charge, et chaque appel d'API est journalisé dans la piste d'audit pour pouvoir répondre plus tard à « qui a changé ceci ? ».",
          "L'important est le modèle, pas le fournisseur : contenu statique en stockage objet, calcul sans état, données managées et piste d'audit. Apprenez à dessiner cette image une fois et vous pourrez la reconstruire sur n'importe quel cloud en échangeant les noms de produits du tableau ci-dessus."
        ],
        "heading": "Un exemple travaillé : une petite application web"
      }
    ],
    "overview": [
      "Chaque cloud offre les mêmes briques sous des noms différents : machines virtuelles, stockage, bases de données, réseaux, identité et journalisation. Une fois que vous connaissez les catégories et les noms d'un fournisseur, les autres se correspondent vite.",
      "Cette leçon met en correspondance les services essentiels sur AWS, Azure et Google Cloud, couvre les classes de stockage et les bases de données managées, et explique pourquoi l'organisation multi-comptes est la vraie frontière d'isolation."
    ]
  },
  "cl-billing-support": {
    "cheatSheet": [
      [
        "Spot",
        "Jusqu'à ~90 % de remise ; préavis de reprise de 2 minutes"
      ],
      [
        "Reserved / Savings Plans",
        "S'engager 1–3 ans pour des remises"
      ],
      [
        "Sortie (egress)",
        "Les données sortantes coûtent ; l'entrée en général gratuite"
      ],
      [
        "Étiquettes",
        "owner, environment, cost-center"
      ],
      [
        "Alerte budgétaire",
        "La poser dès le premier jour"
      ],
      [
        "Redimensionnement",
        "Adapter la taille à l'usage réel"
      ],
      [
        "FinOps",
        "Informer, optimiser, exploiter"
      ],
      [
        "TCO",
        "Inclure électricité, personnel, renouvellement du matériel"
      ],
      [
        "Compte root",
        "MFA, enfermer, jamais au quotidien"
      ],
      [
        "Landing zone",
        "Base multi-comptes sécurisée (Control Tower)"
      ]
    ],
    "examples": [
      {
        "code": "Poste                        Qté         Prix unitaire (exemple)  Mensuel\n---------------------------  ----------  ---------------------  -------\nVM (2 vCPU, 8 Go), 24/7     730 h       0,083 $/h              60,59 $\nStockage bloc                100 Go      0,08 $/Go-mois         8,00 $\nStockage objet               500 Go      0,023 $/Go-mois        11,50 $\nTransfert de données sortant 200 Go      0,09 $/Go              18,00 $\nTotal                                                           ~98 $",
        "explanation": "Les prix varient selon la région et changent ; utilisez le calculateur de prix du fournisseur. Remarquez que la sortie est un vrai poste, tandis que le transfert entrant est en général gratuit.",
        "title": "Estimer une petite facture mensuelle"
      }
    ],
    "further_reading": [
      {
        "title": "AWS Cost Explorer documentation",
        "url": "https://docs.aws.amazon.com/cost-management/latest/userguide/ce-what-is.html"
      },
      {
        "title": "Microsoft Learn — Azure Cost Management and Billing",
        "url": "https://learn.microsoft.com/en-us/azure/cost-management-billing/"
      },
      {
        "title": "FinOps Foundation",
        "url": "https://www.finops.org/"
      }
    ],
    "learn": [
      {
        "body": [
          "La tarification à la demande (on-demand) est flexible et la plus chère par heure. Les Reserved Instances et les Savings Plans donnent de grosses remises en échange d'un engagement d'usage stable d'un à trois ans. Les instances Spot sont les moins chères, jusqu'à environ 90 % de remise, mais AWS peut les reprendre avec deux minutes de préavis, donc elles conviennent aux tâches interruptibles comme le traitement par lots et la CI.",
          "La sortie (egress), les données qui quittent le cloud vers Internet ou traversent les régions, est facturée ; l'entrée est en général gratuite. Les architectures qui font sortir beaucoup de données peuvent coûter bien plus que le calcul."
        ],
        "heading": "Modèles de tarification"
      },
      {
        "body": [
          "Étiquetez chaque ressource (owner, environment, cost-center) pour l'allocation des coûts, la propriété, l'automatisation et les politiques. Posez une alerte budgétaire dès le premier jour de tout compte, pour être averti quand la dépense franchit un seuil.",
          "Le redimensionnement (rightsizing), adapter la taille d'instance à l'usage réel, est souvent le gain de coût le plus rapide. FinOps est la gestion financière collaborative du cloud entre ingénierie et finance, en un cycle informer, optimiser, exploiter. Les comparaisons de TCO (coût total de possession) doivent inclure les coûts cachés sur site comme l'électricité, le refroidissement, le personnel et le renouvellement du matériel."
        ],
        "heading": "Garder les coûts visibles"
      },
      {
        "body": [
          "Le compte root a un pouvoir sans restriction et ne peut pas être limité par les politiques IAM. Activez le MFA dessus, enfermez les identifiants et faites le travail quotidien via des comptes d'administration basés sur les rôles.",
          "Une landing zone est une base multi-comptes sécurisée et préconfigurée (comptes, journalisation, garde-fous, réseau) dont chaque nouvelle charge de travail part. AWS Control Tower et Azure Landing Zones en construisent une pour vous."
        ],
        "heading": "Gouvernance des comptes"
      },
      {
        "body": [
          "Les fournisseurs cloud vendent des niveaux d'assistance. L'assistance de base couvre les questions de facturation et la documentation. Les plans de niveau développeur ajoutent l'aide technique pendant les heures de bureau. Les plans business ou production ajoutent une assistance 24/7 avec des délais de réponse plus rapides pour les cas de production à l'arrêt. Les plans entreprise ajoutent un responsable technique de compte nommé et des revues d'architecture. Le prix est en général un pourcentage de la facture mensuelle avec un minimum, donc vérifiez la page actuelle du fournisseur.",
          "Choisissez le niveau selon l'impact d'une panne, pas par habitude. Un projet personnel n'a besoin que de l'assistance de base ; un système qui produit des revenus justifie en général un plan avec une réponse en une heure pour les cas qui touchent la production. Quel que soit le niveau, utilisez d'abord le tableau de bord de santé du fournisseur et la page des quotas de service : beaucoup de « pannes » se révèlent être une limite de quota que vous pouvez relever vous-même."
        ],
        "heading": "Plans d'assistance et quand les utiliser"
      }
    ],
    "overview": [
      "Les factures cloud surprennent parce que tout est mesuré et que rien ne vous empêche de dépenser. Le contrôle des coûts et la gouvernance de base des comptes appartiennent au premier jour, pas après la première facture choquante.",
      "Cette leçon couvre les modèles de tarification, l'étiquetage, les budgets, les frais de sortie, le redimensionnement, FinOps et le TCO, la protection du compte root et les landing zones."
    ]
  },
  "cl-networking": {
    "architecture": {
      "caption": "Un VPC classique à deux niveaux sur deux zones de disponibilité. Seul le répartiteur de charge est joignable depuis Internet.",
      "diagram": "                      Internet\n                         |\n                 [ Internet Gateway ]\n                         |\n   AZ a                  |                  AZ b\n +-- sous-réseau public --+-- sous-réseau public --+\n |  [ nœud ALB ]  [ NAT GW ]      [ nœud ALB ]   |\n +-----------------------------------------------+\n        |   (SG : 443 depuis l'ALB seulement)   |\n +-- sous-réseau privé ------ sous-réseau privé ---+\n |  [ app ]  [ app ]            [ app ]  [ app ] |   sortie via NAT GW\n |  [ BD primaire ]  == sync ==  [ BD secours ]  |   S3 via point de terminaison\n +-----------------------------------------------+"
    },
    "cheatSheet": [
      [
        "Sous-réseau public",
        "Table de routage → Internet Gateway"
      ],
      [
        "Passerelle NAT",
        "Sortie seulement depuis les sous-réseaux privés"
      ],
      [
        "Groupe de sécurité",
        "Avec état, niveau instance, autorisation seulement"
      ],
      [
        "ACL réseau",
        "Sans état, niveau sous-réseau, autoriser + refuser, par numéro de règle"
      ],
      [
        "Appairage de VPC",
        "Privé, non transitif (Transit Gateway passe à l'échelle)"
      ],
      [
        "Direct Connect",
        "Liaison dédiée vers le site (ExpressRoute, Interconnect)"
      ],
      [
        "Point de terminaison VPC",
        "Accès privé aux services (PrivateLink)"
      ],
      [
        "ALB / NLB",
        "Routage par chemin en couche 7 / performances en couche 4"
      ],
      [
        "Route 53",
        "DNS + contrôles de santé + politiques de routage"
      ],
      [
        "Session Manager",
        "Accès d'administration sans ports entrants"
      ],
      [
        "Flow Logs",
        "Métadonnées du trafic, pas de charges utiles"
      ]
    ],
    "examples": [
      {
        "code": "VPC 10.0.0.0/16\n  public-a  10.0.1.0/24   route 0.0.0.0/0 -> internet gateway   (répartiteur de charge, passerelle NAT)\n  public-b  10.0.2.0/24   route 0.0.0.0/0 -> internet gateway\n  private-a 10.0.11.0/24  route 0.0.0.0/0 -> NAT gateway        (app, base de données)\n  private-b 10.0.12.0/24  route 0.0.0.0/0 -> NAT gateway",
        "explanation": "Un sous-réseau n'est « public » que parce que sa table de routage pointe vers une internet gateway. Les sous-réseaux privés sortent via NAT mais ne peuvent pas être joints depuis Internet.",
        "title": "Une disposition de VPC à deux niveaux"
      }
    ],
    "further_reading": [
      {
        "title": "Amazon VPC documentation",
        "url": "https://docs.aws.amazon.com/vpc/"
      },
      {
        "title": "Microsoft Learn — Azure Virtual Network",
        "url": "https://learn.microsoft.com/en-us/azure/virtual-network/"
      },
      {
        "title": "Google Cloud VPC documentation",
        "url": "https://cloud.google.com/vpc/docs"
      }
    ],
    "learn": [
      {
        "body": [
          "Sur AWS, un sous-réseau n'est « public » que parce que sa table de routage a une route vers une Internet Gateway. Les sous-réseaux privés n'ont pas une telle route ; ils joignent Internet en sortie via une passerelle NAT, qui permet les connexions sortantes (pour les correctifs et les appels d'API) mais ne laisse jamais Internet initier une connexion vers l'intérieur.",
          "Planifiez l'espace IP de façon centrale avant de construire : les VPC avec des blocs CIDR qui se chevauchent ne peuvent pas être appairés ni routés proprement, et corriger cela plus tard signifie reconstruire."
        ],
        "heading": "Sous-réseaux et routage"
      },
      {
        "body": [
          "Les groupes de sécurité sont avec état (stateful) et s'attachent aux instances (interfaces réseau) : le trafic de retour est autorisé automatiquement, et les règles ne peuvent qu'autoriser. Les ACL réseau sont sans état (stateless) et s'appliquent à des sous-réseaux entiers : elles peuvent autoriser et refuser, sont évaluées dans l'ordre des numéros de règle et exigent des règles explicites pour le trafic de retour.",
          "Les VPC Flow Logs enregistrent les métadonnées du trafic IP (source, destination, ports, octets, accepté ou rejeté) pour les interfaces réseau. Ils sont essentiels pour les enquêtes, mais ils ne contiennent pas les charges utiles."
        ],
        "heading": "Filtrer le trafic"
      },
      {
        "body": [
          "L'appairage de VPC (peering) connecte en privé deux VPC mais n'est pas transitif : A vers B et B vers C ne donne pas A vers C. Transit Gateway passe à l'échelle avec une conception en étoile (hub-and-spoke). Direct Connect (AWS), ExpressRoute (Azure) et Cloud Interconnect (GCP) sont des liaisons privées dédiées depuis le site.",
          "Les points de terminaison VPC (PrivateLink) joignent les services cloud en privé sans l'Internet public : points de terminaison de passerelle pour S3 et DynamoDB, points de terminaison d'interface pour la plupart des autres.",
          "L'Application Load Balancer fonctionne en couche 7 avec un routage par chemin et par hôte ; le Network Load Balancer fonctionne en couche 4 avec des performances extrêmes et des IP statiques. Route 53 fournit le DNS avec contrôles de santé et routage par latence, pondéré, de basculement et par géolocalisation."
        ],
        "heading": "Connecter réseaux et services"
      },
      {
        "body": [
          "Un bastion est une machine de rebond durcie par laquelle les administrateurs passent en SSH. L'alternative moderne, AWS Systems Manager Session Manager, n'exige aucun port entrant ouvert et journalise chaque session."
        ],
        "heading": "Accès d'administration"
      }
    ],
    "overview": [
      "Les réseaux cloud ressemblent aux réseaux sur site, les câbles remplacés par des appels d'API. Les mêmes concepts (sous-réseaux, routes, pare-feu, DNS) s'appliquent, mais une seule entrée de table de routage peut exposer une base de données à Internet.",
      "Cette leçon couvre les sous-réseaux publics et privés, les passerelles NAT, les groupes de sécurité contre les ACL réseau, la connexion des VPC et des réseaux sur site, les points de terminaison privés, les répartiteurs de charge, Route 53, la planification IP, l'accès d'administration sécurisé et les journaux de flux."
    ]
  },
  "cl-architecture": {
    "cheatSheet": [
      [
        "6 piliers",
        "Excellence op., sécurité, fiabilité, performances, coûts, durabilité"
      ],
      [
        "Pilier le plus récent",
        "Durabilité (2021)"
      ],
      [
        "Horizontal contre vertical",
        "Plus d'instances contre une instance plus grosse"
      ],
      [
        "Niveau sans état",
        "Sessions en cache/BD partagés"
      ],
      [
        "Couplage lâche",
        "Files/API : SQS, SNS, EventBridge"
      ],
      [
        "Groupe Auto Scaling",
        "Bon nombre, remplace les instances malsaines"
      ],
      [
        "BD multi-AZ",
        "Secours synchrone, basculement automatique"
      ],
      [
        "Réplica en lecture",
        "Mettre les lectures à l'échelle (souvent asynchrone)"
      ],
      [
        "Échelle DR",
        "Sauvegarde/restauration → pilot light → warm standby → actif/actif"
      ],
      [
        "Infra immuable",
        "Remplacer, ne pas corriger sur place"
      ],
      [
        "Bleu/vert contre canari",
        "Tout basculer contre déplacer d'abord une tranche"
      ],
      [
        "VPC / VNet",
        "Réseau virtuel isolé ; les sous-réseaux divisent les niveaux."
      ],
      [
        "Groupe de sécurité",
        "Pare-feu virtuel par niveau."
      ],
      [
        "Répartiteur de charge",
        "Répartit le trafic ; les contrôles de santé écartent les instances mortes."
      ],
      [
        "Stockage objet",
        "Sauvegardes, médias, journaux — passe à l'échelle sans serveurs."
      ]
    ],
    "examples": [
      {
        "code": "Pilier                   Question type\n-----------------------  -----------------------------------------------\nExcellence opérationnelle Comment déployez-vous les changements et les annulez-vous ?\nSécurité                 Comment gérez-vous les identités et les autorisations ?\nFiabilité                Comment la charge de travail survit-elle à une panne d'AZ ?\nEfficacité des performances Comment choisissez-vous les types d'instance ?\nOptimisation des coûts   Comment suivez-vous la dépense par équipe ?\nDurabilité               Comment réduisez-vous les ressources inactives ?",
        "explanation": "Les six piliers donnent une liste de contrôle pour les revues de conception ; les compromis entre eux, comme coût contre fiabilité, se décident explicitement.",
        "title": "Questions de revue Well-Architected"
      }
    ],
    "further_reading": [
      {
        "title": "AWS Well-Architected Framework",
        "url": "https://docs.aws.amazon.com/wellarchitected/latest/userguide/"
      },
      {
        "title": "Microsoft Cloud Adoption Framework",
        "url": "https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/"
      },
      {
        "title": "Google Cloud Architecture Framework",
        "url": "https://cloud.google.com/architecture/framework"
      }
    ],
    "learn": [
      {
        "body": [
          "Le cadre d'AWS a six piliers : excellence opérationnelle, sécurité, fiabilité, efficacité des performances, optimisation des coûts et durabilité, le plus récent (ajouté en 2021), qui minimise l'impact environnemental des charges de travail. Azure et Google publient des cadres équivalents."
        ],
        "heading": "Le Well-Architected Framework"
      },
      {
        "body": [
          "La mise à l'échelle horizontale ajoute plus d'instances ; la mise à l'échelle verticale rend une instance plus grosse. La mise à l'échelle horizontale exige des niveaux applicatifs sans état, où n'importe quelle instance peut servir n'importe quelle requête, donc gardez les sessions dans un cache ou une base de données partagés. Un groupe Auto Scaling maintient et ajuste le nombre d'instances selon la santé et la demande, en remplaçant automatiquement les instances en panne.",
          "Le couplage lâche signifie que les composants interagissent par files ou API pour qu'une panne de l'un ne se propage pas en cascade. SQS (files), SNS (pub/sub) et EventBridge (événements) découplent les services sur AWS.",
          "Un déploiement de base de données multi-AZ garde un secours synchrone dans une autre AZ avec basculement automatique. Les réplicas en lecture sont différents : ils mettent les lectures à l'échelle, sont souvent asynchrones et ne sont pas une garantie de basculement."
        ],
        "heading": "Modèles de mise à l'échelle et de résilience"
      },
      {
        "body": [
          "La feuille ci-dessous en est une carte : un réseau virtuel (un VPC ou VNet, 10.0.0.0/16) divisé en trois sous-réseaux — public (10.0.1.0/24) pour le niveau web, app (10.0.2.0/24) pour les conteneurs et le cluster Kubernetes, et données (10.0.3.0/24) pour la base de données. Chaque sous-réseau porte son propre groupe de sécurité, un pare-feu virtuel qui n'autorise que ce dont ce niveau a besoin, donc le sous-réseau de base de données n'accepte jamais de trafic depuis Internet.",
          "Le trafic entre par un pare-feu/WAF pour la protection contre les menaces, puis un répartiteur de charge (couche 7, HTTP/HTTPS, avec contrôles de santé) le répartit sur les instances web sans état — la mise à l'échelle horizontale de la section précédente, rendue concrète : les instances mortes sont retirées de la rotation automatiquement. Le stockage objet conserve les sauvegardes, médias et journaux, en passant à l'échelle sans aucun serveur à gérer.",
          "Deux choses tiennent l'ensemble. La gestion des identités et des accès décide qui et quoi peut toucher chaque pièce, et la supervision — métriques, journaux, traces et alertes — surveille tout. Le chiffrement utilise TLS 1.3 en transit et AES-256 au repos, et les administrateurs se connectent par un VPN chiffré, jamais par l'Internet ouvert. Exécutez la même pile dans plus d'une zone de disponibilité et la panne d'une zone devient un basculement, pas une interruption — la conception multi-AZ que la référence évalue à 99,9 % de disponibilité."
        ],
        "heading": "L'anatomie d'une architecture cloud"
      },
      {
        "body": [
          "De la moins chère et la plus lente à la plus chère et la plus rapide : sauvegarde et restauration ; pilote allumé (pilot light : données centrales répliquées et services minimaux en marche, mis à l'échelle au basculement) ; secours tiède (warm standby : une copie réduite mais entièrement fonctionnelle) ; et multi-site actif/actif. Choisissez selon le RTO et le RPO dont l'entreprise a vraiment besoin."
        ],
        "heading": "Stratégies de reprise après sinistre"
      },
      {
        "body": [
          "L'infrastructure immuable remplace les serveurs par de nouvelles images plutôt que de les corriger sur place, éliminant la dérive de configuration. Le déploiement bleu/vert exécute deux environnements et bascule le trafic vers le nouveau, avec retour arrière instantané en rebasculant. Une version canari déplace d'abord une petite part du trafic vers la nouvelle version et surveille les métriques avant d'aller plus loin."
        ],
        "heading": "Déployer en sécurité"
      }
    ],
    "overview": [
      "Le cloud rend bon marché la construction de systèmes qui survivent aux pannes, mais seulement si vous concevez pour cela. Le Well-Architected Framework et une poignée de modèles (absence d'état, couplage lâche, multi-AZ, déploiements immuables) couvrent l'essentiel de ce que signifie une bonne architecture cloud.",
      "Cette leçon couvre les six piliers, la mise à l'échelle horizontale et les niveaux sans état, le couplage lâche, Auto Scaling, les bases de données multi-AZ, les quatre stratégies de reprise après sinistre, l'infrastructure immuable et les modèles de déploiement sûrs."
    ]
  },
  "cl-containers-iac": {
    "cheatSheet": [
      [
        "Conteneur contre VM",
        "Noyau partagé (léger) contre OS complet (isolé)"
      ],
      [
        "Dockerfile",
        "Recette d'image ; chaque instruction une couche"
      ],
      [
        "Pod",
        "Plus petite unité ; les conteneurs partagent réseau/stockage"
      ],
      [
        "Deployment",
        "Réplicas + mises à jour progressives"
      ],
      [
        "Service",
        "IP/DNS stables vers les pods"
      ],
      [
        "Secrets",
        "Base64 seulement sauf chiffrement au repos"
      ],
      [
        "NetworkPolicy",
        "Les pods sont ouverts jusqu'à restriction"
      ],
      [
        "Readiness / liveness",
        "Retenir le trafic / redémarrer les bloqués"
      ],
      [
        "terraform plan",
        "Prévisualiser les changements ; relire en PR"
      ],
      [
        "État distant + verrouillage",
        "Partage sûr ; le chiffrer"
      ],
      [
        "GitOps",
        "Git est la vérité ; Argo CD / Flux réconcilient"
      ],
      [
        "Conteneurs non-root",
        "Limiter le rayon d'impact"
      ]
    ],
    "examples": [
      {
        "code": "FROM python:3.12-slim\nWORKDIR /app\nCOPY requirements.txt .\nRUN pip install --no-cache-dir -r requirements.txt\nCOPY . .\nRUN useradd --uid 10001 --no-create-home app\nUSER app                      # ne jamais exécuter en root\nCMD [\"python\", \"server.py\"]",
        "explanation": "Les dépendances sont copiées avant le code, donc la couche d'installation lente reste en cache quand seul le code change.",
        "title": "Un Dockerfile durci"
      },
      {
        "code": "apiVersion: networking.k8s.io/v1\nkind: NetworkPolicy\nmetadata:\n  name: api-allow-frontend\nspec:\n  podSelector:\n    matchLabels: { app: api }\n  policyTypes: [Ingress]\n  ingress:\n    - from:\n        - podSelector:\n            matchLabels: { app: frontend }\n      ports:\n        - port: 8080",
        "explanation": "Une fois qu'une politique sélectionne les pods api, seuls les pods frontend peuvent les joindre sur 8080. Tout le reste est refusé.",
        "title": "Refus par défaut, puis autoriser un chemin (NetworkPolicy Kubernetes)"
      },
      {
        "code": "terraform init\nterraform fmt -check && terraform validate\nterraform plan -out=tfplan      # relire ceci dans la pull request\nterraform apply tfplan",
        "explanation": "Appliquer un plan enregistré garantit que vous déployez exactement ce qui a été relu.",
        "title": "La boucle de relecture Terraform"
      }
    ],
    "further_reading": [
      {
        "title": "Kubernetes documentation",
        "url": "https://kubernetes.io/docs/home/"
      },
      {
        "title": "Docker documentation",
        "url": "https://docs.docker.com/"
      },
      {
        "title": "Terraform documentation",
        "url": "https://developer.hashicorp.com/terraform/docs"
      }
    ],
    "learn": [
      {
        "body": [
          "Les conteneurs partagent le noyau de l'hôte, tandis que chaque machine virtuelle exécute un système d'exploitation complet. Cela rend les conteneurs plus légers et plus rapides à démarrer ; les VM donnent une isolation plus forte.",
          "Un Dockerfile est la recette pour construire une image, et chaque instruction crée une couche mise en cache. Exécutez les conteneurs comme un utilisateur non-root, abandonnez les capacités Linux inutiles et utilisez des systèmes de fichiers en lecture seule quand c'est possible, pour limiter les dégâts si un conteneur est compromis."
        ],
        "heading": "Conteneurs"
      },
      {
        "body": [
          "Le Pod est la plus petite unité déployable : un ou plusieurs conteneurs partageant réseau et stockage. Un Deployment garde un nombre voulu de réplicas de pods en marche et effectue des mises à jour progressives, en utilisant des ReplicaSets sous le capot. Un Service donne une IP et un nom DNS stables qui répartissent la charge sur un ensemble de pods (types ClusterIP, NodePort et LoadBalancer).",
          "Deux défauts surprennent. Les Secrets Kubernetes ne sont qu'encodés en base64, sauf si vous configurez le chiffrement au repos pour etcd ou utilisez un gestionnaire de secrets externe. Et les pods peuvent se parler librement jusqu'à ce qu'une NetworkPolicy restreigne quels pods peuvent parler à quels autres.",
          "Contrôles de santé : une sonde de disponibilité (readiness) tient le trafic à l'écart d'un pod jusqu'à ce qu'il puisse servir ; une sonde de vie (liveness) redémarre un conteneur bloqué."
        ],
        "heading": "Objets Kubernetes"
      },
      {
        "body": [
          "`terraform plan` montre les changements que Terraform ferait sans les faire ; relisez le plan dans les pull requests avant `terraform apply`. Stockez l'état Terraform à distance avec verrouillage pour empêcher la corruption concurrente. L'état peut contenir des secrets, donc chiffrez-le et restreignez l'accès.",
          "GitOps fait de Git la source de vérité : un agent comme Argo CD ou Flux réconcilie continuellement le cluster avec ce qui est dans le dépôt, donc chaque changement est un commit relu et la dérive est corrigée automatiquement."
        ],
        "heading": "Infrastructure comme code et GitOps"
      }
    ],
    "overview": [
      "Les conteneurs emballent une application avec tout ce qu'il lui faut ; Kubernetes les exécute à l'échelle ; l'infrastructure comme code définit l'environnement où ils tournent. Ensemble, ils rendent les déploiements répétables, et ils introduisent leurs propres défauts de sécurité que vous devez corriger.",
      "Cette leçon couvre les conteneurs contre les VM, les Dockerfile, les objets Kubernetes essentiels, les Secrets et NetworkPolicies, le plan et l'état Terraform, GitOps et le durcissement des conteneurs."
    ]
  },
  "cl-security": {
    "cheatSheet": [
      [
        "Évaluation IAM",
        "Refus implicite → allow explicite → le deny explicite gagne"
      ],
      [
        "SCP",
        "Permissions maximales ; n'accorde rien"
      ],
      [
        "Rôles contre clés",
        "Courte durée et renouvelés contre statiques et divulguables"
      ],
      [
        "Fédération OIDC",
        "La CI obtient des rôles sans clés stockées"
      ],
      [
        "Chiffrement par enveloppe",
        "Clé de données chiffrée par une clé maîtresse KMS"
      ],
      [
        "CSPM",
        "Détection des mauvaises configurations (CIS)"
      ],
      [
        "CIEM",
        "Permissions excessives"
      ],
      [
        "CNAPP",
        "Plateforme CSPM + CWPP + CIEM"
      ],
      [
        "GuardDuty",
        "Détection des menaces depuis CloudTrail, flux et DNS"
      ],
      [
        "IMDSv2",
        "Le jeton de session bloque la SSRF (Capital One 2019)"
      ],
      [
        "S3 Block Public Access",
        "Écrase les ACL/politiques publiques"
      ],
      [
        "Compte break-glass",
        "Admin d'urgence : MFA, surveillé"
      ]
    ],
    "examples": [
      {
        "code": "{\n  \"Version\": \"2012-10-17\",\n  \"Statement\": [\n    {\n      \"Effect\": \"Allow\",\n      \"Action\": [\"s3:GetObject\"],\n      \"Resource\": \"arn:aws:s3:::reports-bucket/*\"\n    },\n    {\n      \"Effect\": \"Deny\",\n      \"Action\": \"s3:*\",\n      \"Resource\": [\"arn:aws:s3:::reports-bucket\", \"arn:aws:s3:::reports-bucket/*\"],\n      \"Condition\": { \"Bool\": { \"aws:SecureTransport\": \"false\" } }\n    }\n  ]\n}",
        "explanation": "Accès en lecture seule à un bucket, et toute requête en HTTP simple est explicitement refusée, ce qui écrase l'autorisation.",
        "title": "Politique de moindre privilège avec garde-fou de refus explicite"
      },
      {
        "code": "aws ec2 modify-instance-metadata-options \\\n  --instance-id i-0abc123 \\\n  --http-tokens required --http-endpoint enabled",
        "explanation": "Avec les jetons exigés, un simple GET issu d'un bug SSRF ne peut plus lire les identifiants de l'instance.",
        "title": "Exiger IMDSv2 sur une instance existante (AWS CLI)"
      }
    ],
    "further_reading": [
      {
        "title": "Documentation AWS Identity and Access Management",
        "url": "https://docs.aws.amazon.com/iam/"
      },
      {
        "title": "Documentation Microsoft Entra",
        "url": "https://learn.microsoft.com/en-us/entra/"
      },
      {
        "title": "Cloud Security Alliance — Cloud Controls Matrix",
        "url": "https://cloudsecurityalliance.org/research/cloud-controls-matrix"
      }
    ],
    "learn": [
      {
        "body": [
          "L'évaluation IAM d'AWS part d'un refus implicite : rien n'est autorisé tant qu'une politique ne l'autorise pas explicitement. Un Deny explicite, où qu'il soit, gagne toujours et écrase tout Allow.",
          "Les Service Control Policies d'AWS Organizations fixent les permissions maximales des comptes. Les SCP n'accordent jamais rien ; ce sont des garde-fous, par exemple « personne dans ce compte ne peut désactiver CloudTrail ».",
          "Préférez les rôles IAM aux clés d'accès de longue durée. Les rôles fournissent des identifiants de courte durée, renouvelés automatiquement ; utilisez-les pour EC2, Lambda et les pipelines CI via la fédération OIDC, pour qu'aucune clé statique ne puisse fuiter."
        ],
        "heading": "Comment IAM décide"
      },
      {
        "body": [
          "Le chiffrement par enveloppe chiffre les données avec une clé de données, puis chiffre cette clé de données avec une clé maîtresse détenue dans KMS. Le chiffrement en masse se fait localement et vite, tandis que la clé maîtresse ne quitte jamais KMS et que chaque usage en est journalisé."
        ],
        "heading": "Chiffrement et clés"
      },
      {
        "body": [
          "Le CSPM (cloud security posture management) détecte en continu les mauvaises configurations par rapport à des référentiels comme CIS. Le CIEM gère les droits cloud pour repérer les permissions excessives ; la plupart des identités cloud n'utilisent qu'une infime part de ce qui leur est accordé. Le CNAPP (cloud-native application protection platform) unifie CSPM, CWPP (protection des charges de travail), CIEM et plus dans une seule plateforme.",
          "Les services de détection des menaces analysent CloudTrail, les VPC Flow Logs et les journaux DNS à la recherche d'attaques : GuardDuty sur AWS, Microsoft Defender for Cloud sur Azure, Security Command Center sur GCP."
        ],
        "heading": "Posture et droits d'accès"
      },
      {
        "body": [
          "Imposez IMDSv2 sur EC2. Il exige un jeton de session pour le service de métadonnées d'instance, ce qui bloque la plupart des vols d'identifiants par SSRF ; la compromission de Capital One en 2019 passait par une SSRF vers les métadonnées d'instance. Activez S3 Block Public Access au niveau du compte : il écrase toute ACL ou politique de bucket publique.",
          "Gardez un compte break-glass : un compte administrateur d'urgence strictement contrôlé, protégé par MFA, surveillé, et utilisé uniquement quand l'accès normal échoue."
        ],
        "heading": "Les réglages par défaut qui évitent les compromissions"
      }
    ],
    "overview": [
      "Dans le cloud, l'identité et la configuration forment le périmètre. La plupart des compromissions cloud viennent d'IAM trop permissif, de clés divulguées et de ressources publiques, pas d'exploits exotiques : elles sont donc évitables avec les bons réglages par défaut.",
      "Cette leçon couvre l'évaluation des politiques IAM, les garde-fous SCP, les rôles contre les clés d'accès, le chiffrement par enveloppe avec KMS, la gestion de la posture et les acronymes d'outils (CSPM, CIEM, CNAPP), la détection des menaces, IMDSv2, S3 Block Public Access et les comptes break-glass."
    ]
  },
  "cl-ccsp": {
    "cheatSheet": [
      [
        "Cycle de vie des données",
        "Créer, stocker, utiliser, partager, archiver, détruire"
      ],
      [
        "Crypto-shredding",
        "Détruire les clés pour assainir les données"
      ],
      [
        "Souveraineté des données",
        "Les lois du pays de stockage s'appliquent"
      ],
      [
        "BYOK / HYOK",
        "Fournir votre clé / la garder hors du fournisseur"
      ],
      [
        "Risque multi-tenant",
        "Défaut d'isolation entre clients"
      ],
      [
        "E-discovery",
        "Les contrats doivent couvrir le legal hold"
      ],
      [
        "SLA",
        "Disponibilité, support, recours ; crédits ≠ pertes"
      ],
      [
        "Droit d'audit",
        "S'appuyer sur SOC 2, ISO 27001, FedRAMP"
      ],
      [
        "CSA CCM / STAR",
        "Cadre de contrôles cloud / registre d'évaluations"
      ],
      [
        "FedRAMP",
        "Gouv. US : Low, Moderate, High (NIST 800-53)"
      ]
    ],
    "examples": [
      {
        "code": "Phase     Exemple de contrôle\n--------  ----------------------------------------\nCréer     classifier à la création, étiquetage\nStocker   chiffrement au repos, politiques d'accès\nUtiliser  DLP, surveillance d'activité\nPartager  IRM, URL signées qui expirent\nArchiver  stockage immuable, règles de rétention\nDétruire  crypto-shredding (supprimer les clés)",
        "explanation": "Dans le cloud, vous ne pouvez pas démagnétiser les disques du fournisseur : détruire les clés de chiffrement (crypto-shredding) est donc le moyen pratique de rendre les données irrécupérables.",
        "title": "Cycle de vie des données cloud avec contrôles"
      }
    ],
    "further_reading": [
      {
        "title": "Certification ISC2 CCSP",
        "url": "https://www.isc2.org/certifications/ccsp"
      },
      {
        "title": "Cloud Security Alliance — Security Guidance v4",
        "url": "https://cloudsecurityalliance.org/artifacts/security-guidance-v4"
      },
      {
        "title": "Texte intégral du RGPD",
        "url": "https://gdpr-info.eu/"
      }
    ],
    "learn": [
      {
        "body": [
          "La Cloud Security Alliance définit six étapes du cycle de vie des données. Appliquez des contrôles à chacune.",
          {
            "stack": {
              "items": [
                {
                  "badge": "1",
                  "does": "Les données sont générées ou capturées. Classez-les ici.",
                  "name": "Créer"
                },
                {
                  "badge": "2",
                  "does": "Enregistrées dans le stockage. Chiffrez-les et contrôlez l'accès.",
                  "name": "Stocker"
                },
                {
                  "badge": "3",
                  "does": "Consultées ou traitées. Appliquez le moindre privilège et journalisez l'accès.",
                  "name": "Utiliser"
                },
                {
                  "badge": "4",
                  "does": "Mises à disposition d'autres. Appliquez la DLP et un transfert sécurisé.",
                  "name": "Partager"
                },
                {
                  "badge": "5",
                  "does": "Déplacées en stockage long terme. Suivez les règles de rétention.",
                  "name": "Archiver"
                },
                {
                  "badge": "6",
                  "does": "Supprimées définitivement. Assainissez ou crypto-shreddez.",
                  "name": "Détruire"
                }
              ],
              "title": "Le cycle de vie des données selon la CSA"
            }
          },
          "Vous ne pouvez pas démagnétiser les disques d'un fournisseur : le crypto-shredding est donc le moyen pratique d'assainir des données cloud — détruisez les clés de chiffrement et les données chiffrées deviennent irrécupérables."
        ],
        "heading": "Le cycle de vie des données et leur destruction"
      },
      {
        "body": [
          "La souveraineté des données signifie que les données sont soumises aux lois du pays où elles sont stockées. Elle pilote le choix des régions et les contrôles de résidence des données.",
          "BYOK (bring your own key) vous laisse fournir la clé que le fournisseur utilise pour chiffrer ; HYOK (hold your own key) la garde entièrement hors du fournisseur. Plus de contrôle sur les clés signifie plus de responsabilité opérationnelle : perdez la clé et vous perdez les données."
        ],
        "heading": "Souveraineté et contrôle des clés"
      },
      {
        "body": [
          "Le risque du multi-tenant est qu'un défaut d'isolation expose les données d'un client à un autre ; les fournisseurs l'atténuent par l'isolation de l'hyperviseur et l'isolation logique. L'e-discovery est plus difficile dans le cloud parce que les données sont distribuées, multi-tenant et contrôlées par le fournisseur : les contrats doivent donc définir le support des legal holds et de l'accès aux données."
        ],
        "heading": "Infrastructure partagée et procédure juridique"
      },
      {
        "body": [
          "Un SLA cloud doit définir les objectifs de disponibilité, les délais de réponse du support et les recours. Les crédits de service couvrent rarement les vraies pertes métier : planifiez donc la résilience vous-même.",
          "Les fournisseurs autorisent rarement les audits individuels des clients (le problème du « droit d'audit ») : vous vous appuyez donc sur des attestations tierces — SOC 2, ISO 27001 et FedRAMP. La Cloud Controls Matrix de la CSA est un cadre de contrôles spécifique au cloud, et le registre CSA STAR publie les auto-évaluations et audits des fournisseurs par rapport à elle.",
          "FedRAMP est le programme d'autorisation du gouvernement américain pour les services cloud, avec des référentiels Low, Moderate et High bâtis sur les contrôles NIST SP 800-53."
        ],
        "heading": "Assurance"
      }
    ],
    "overview": [
      "Déplacer des données vers le cloud ne déplace pas la responsabilité juridique. Les questions de gouvernance (où vivent les données, qui peut auditer, comment elles sont détruites) sont le cœur de la certification CCSP, et ce que les régulateurs et les clients demandent.",
      "Cette leçon couvre le cycle de vie des données cloud, le crypto-shredding, la souveraineté des données, les options de gestion des clés, la Cloud Controls Matrix de la CSA, le multi-tenant, l'e-discovery, les SLA, le droit d'audit et FedRAMP."
    ]
  },
  "cl-sre": {
    "cheatSheet": [
      [
        "SLI / SLO / SLA",
        "Mesure / cible interne / contrat"
      ],
      [
        "Budget d'erreurs",
        "Non-fiabilité autorisée : 99,9 % ≈ 43 min/mois"
      ],
      [
        "Trois piliers",
        "Métriques, journaux, traces"
      ],
      [
        "OpenTelemetry",
        "Standard ouvert pour la télémétrie"
      ],
      [
        "Signaux dorés",
        "Latence, trafic, erreurs, saturation"
      ],
      [
        "Alerte actionnable",
        "Impact utilisateur + réponse claire"
      ],
      [
        "Traçage distribué",
        "Trouver le saut lent"
      ],
      [
        "Ingénierie du chaos",
        "Injecter des pannes ; petit rayon d'impact"
      ],
      [
        "Postmortem sans blâme",
        "Les systèmes, pas les personnes"
      ],
      [
        "Toil",
        "Travail manuel répétitif ; sous 50 %"
      ],
      [
        "Readiness / liveness",
        "Retenir le trafic / redémarrer les bloqués"
      ]
    ],
    "examples": [
      {
        "code": "SLO 99,9 % sur 30 jours\n30 jours x 24 h x 60 min = 43 200 minutes\nBudget d'erreurs = 0,1 % x 43 200 = 43,2 minutes\n\nSLO 99,99 %  ->  4,3 minutes par mois",
        "explanation": "Chaque neuf supplémentaire divise le budget par dix : la cible doit donc correspondre à ce dont les utilisateurs ont réellement besoin.",
        "title": "Arithmétique du budget d'erreurs"
      }
    ],
    "further_reading": [
      {
        "title": "Site Reliability Engineering — Google SRE Book",
        "url": "https://sre.google/sre-book/table-of-contents/"
      },
      {
        "title": "The Site Reliability Workbook",
        "url": "https://sre.google/workbook/table-of-contents/"
      },
      {
        "title": "AWS Well-Architected Framework — pilier Fiabilité",
        "url": "https://docs.aws.amazon.com/wellarchitected/latest/framework/reliability.html"
      }
    ],
    "learn": [
      {
        "body": [
          "Un SLI (service level indicator) est une mesure, par exemple la part des requêtes servies en moins de 300 ms. Un SLO (objective) est la cible interne, par exemple 99,9 % des requêtes sous 300 ms sur 30 jours. Un SLA (agreement) est la promesse contractuelle aux clients, avec pénalités, et il est en général plus lâche que le SLO.",
          "Le budget d'erreurs est la non-fiabilité que le SLO autorise. À 99,9 % sur un mois de 30 jours, cela fait environ 43 minutes d'indisponibilité. Tant qu'il reste du budget, livrez des fonctionnalités ; quand il est dépensé, priorisez le travail de fiabilité."
        ],
        "heading": "SLI, SLO, SLA et budgets d'erreurs"
      },
      {
        "body": [
          "Les trois piliers sont les métriques (des chiffres dans le temps), les journaux (des événements discrets) et les traces (le parcours d'une requête à travers les services). OpenTelemetry est le standard ouvert pour collecter les trois. Le traçage distribué trouve le saut lent ou en échec dans une requête qui traverse de nombreux services.",
          "Les quatre signaux dorés de Google sont la latence, le trafic, les erreurs et la saturation. Une alerte actionnable signale un vrai impact utilisateur et a une réponse claire : alertez sur les symptômes, comme le taux de consommation du SLO, plutôt que sur chaque cause possible."
        ],
        "heading": "Observabilité"
      },
      {
        "body": [
          "L'ingénierie du chaos injecte délibérément des pannes, comme tuer des instances ou ajouter de la latence, pour tester la résilience. Commencez petit, en staging, avec un rayon d'impact défini.",
          "Un postmortem sans blâme examine un incident en termes de systèmes et de processus, pas d'individus, ce qui encourage les signalements honnêtes et les vraies corrections. Le toil est le travail opérationnel manuel, répétitif et automatisable ; Google SRE vise à le garder sous 50 % du temps d'un ingénieur et à automatiser le reste.",
          "Dans Kubernetes, une sonde de readiness tient le trafic à l'écart d'un pod jusqu'à ce qu'il puisse servir, et une sonde de liveness redémarre un conteneur bloqué."
        ],
        "heading": "Culture et pratique"
      }
    ],
    "overview": [
      "L'ingénierie de fiabilité des sites (SRE) traite la fiabilité comme un problème d'ingénierie avec des chiffres. Au lieu de « ne jamais tomber », les équipes conviennent de la fiabilité requise, la mesurent, et dépensent la marge restante à livrer des changements.",
      "Cette leçon couvre les SLI, SLO et SLA, les budgets d'erreurs, l'observabilité et les signaux dorés, l'alerte actionnable, l'ingénierie du chaos, les postmortems sans blâme, le toil et les sondes de santé Kubernetes."
    ]
  }
};
