// Traduction fr-FR (français de France, registre « vous ») des leçons
// Cloud (1/9 : cl-concepts, la leçon gratuite du parcours, traduite
// le 2026-12-20 — c'était la dernière leçon gratuite en anglais
// seulement ; ses cartes étaient déjà dans free-decks.fr.js) —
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
  }
};
