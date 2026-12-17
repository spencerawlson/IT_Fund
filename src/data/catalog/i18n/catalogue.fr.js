// Catalogue structure overlay, fr-FR (France French). Authoring source read
// only by scripts/export-content.mjs, which validates completeness against
// courses.js / paths.js / certifications.js / the track files and emits it
// as `catalogueI18n` in src/data/content-public.js (titles/summaries are
// already-public structure). Commands, code, acronyms and certification
// names stay English (Spencer, 2026-12-17); everything else is translated.
export default {
  paths: {
    'it-foundations': { title: 'Fondamentaux de l’informatique', summary: 'Matériel, systèmes d’exploitation, compétences d’assistance et la façon dont les pièces de l’informatique s’assemblent.' },
    networking: { title: 'Réseaux', summary: 'Adressage, commutation, routage et dépannage : le sol sur lequel tout le reste repose.' },
    'linux-sysadmin': { title: 'Linux et administration système', summary: 'Utilisateurs, services, journaux, stockage et durcissement sur les serveurs Linux et Windows.' },
    'python-automation': { title: 'Python et automatisation', summary: 'Automatisez les tâches ennuyeuses, dialoguez avec les API et créez vos propres outils.' },
    'cloud-computing': { title: 'Informatique en nuage (cloud)', summary: 'Modèles de service, services de base et conception bien architecturée sur AWS, Azure et GCP.' },
    cybersecurity: { title: 'Cybersécurité', summary: 'Les fondamentaux de la sécurité, puis les compétences pratiques SOC, attaque, détection et réponse.' },
    'cloud-security': { title: 'Sécurité du cloud', summary: 'Identité, contrôles réseau, posture et gouvernance pour les charges de travail cloud.' },
    devsecops: { title: 'DevOps / DevSecOps', summary: 'CI/CD, infrastructure en code, conteneurs et sécurité intégrée au pipeline.' },
    'ai-ml-engineering': { title: 'Ingénierie IA / ML', summary: 'Des bases du ML aux applications LLM en production, aux agents et à la sécurité de l’IA.' },
    'security-engineering': { title: 'Ingénierie de la sécurité', summary: 'Concevoir, construire et automatiser les contrôles de sécurité à grande échelle.' },
    'security-architecture': { title: 'Architecture de sécurité', summary: 'Une conception pilotée par le risque dans chaque domaine, avec la profondeur du CISSP.' },
    'software-development': { title: 'Développement logiciel', summary: 'Des langages système pour le travail critique en performance : mémoire, concurrence et outillage moderne.' },
    'data-databases': { title: 'Données et bases de données', summary: 'Interroger, modéliser et sécuriser les données sur lesquelles tout le reste fonctionne.' },
  },
  tracks: {
    python: { title: 'Python', tagline: 'De print() à l’automatisation en production et aux outils de sécurité.' },
    network: { title: 'Network+', tagline: 'De l’OSI au sous-réseautage et au dépannage, aligné sur la N10-009.' },
    routing: { title: 'Protocoles de routage', tagline: 'Comment les routeurs apprennent les chemins : statique, RIP, OSPF, EIGRP, IS-IS et BGP — et comment les sécuriser.' },
    security: { title: 'Security+', tagline: 'Le vocabulaire et les contrôles de base de la sécurité, alignés sur la SY0-701.' },
    cyber: { title: 'Cybersécurité', tagline: 'Compétences pratiques blue team et red team : SOC, attaques web, réponse aux incidents et chasse aux menaces.' },
    cloud: { title: 'Informatique en nuage (cloud)', tagline: 'Des modèles de service à la conception bien architecturée et à la sécurité cloud native.' },
    'aws-saa': { title: 'AWS Solutions Architect', tagline: 'Concevoir des architectures AWS sécurisées, résilientes, performantes et optimisées en coûts.' },
    cysa: { title: 'CySA+', tagline: 'Compétences d’analyste SOC : détection, gestion des vulnérabilités et réponse aux incidents, alignées sur la CS0-004.' },
    'aws-security': { title: 'AWS Security – Specialty', tagline: 'Détecter, protéger et gouverner les charges de travail AWS au niveau specialty.' },
    ai: { title: 'Ingénierie de l’IA', tagline: 'Des fondamentaux du ML aux applications LLM en production, aux agents et à la sécurité de l’IA.' },
    cissp: { title: 'CISSP — Capstone', tagline: 'Les 8 domaines, l’état d’esprit du manager d’abord. La destination du parcours.' },
    linux: { title: 'Administration Linux', tagline: 'Maîtrisez la ligne de commande : le système qui fait tourner le cloud, le SOC et chaque serveur.' },
    terraform: { title: 'Terraform', tagline: 'Infrastructure en code : définir, planifier et provisionner l’infrastructure cloud en sécurité.' },
    cpp: { title: 'C++', tagline: 'Programmation système : performance, contrôle de la mémoire et C++ moderne.' },
    go: { title: 'Go', tagline: 'Simple, rapide, concurrent : le langage de l’outillage cloud natif.' },
    rust: { title: 'Rust', tagline: 'Programmation système sûre en mémoire, sans ramasse-miettes.' },
    sql: { title: 'SQL', tagline: 'Interroger, façonner et protéger les données relationnelles.' },
    docker: { title: 'Docker', tagline: 'Construire, livrer et exécuter des applications dans des conteneurs portables.' },
    kubernetes: { title: 'Kubernetes', tagline: 'Orchestrer les conteneurs à grande échelle : infrastructure déclarative et auto-réparatrice.' },
    git: { title: 'Git', tagline: 'Gestion de versions : suivre, brancher, fusionner et collaborer en confiance.' },
    'intro-it': { title: 'Introduction aux technologies de l’information', tagline: 'Ce que sont les ordinateurs, comment ils fonctionnent et comment les utiliser en confiance.' },
  },
  skills: {
    python: 'Python', automation: 'Automatisation', networking: 'Réseaux',
    troubleshooting: 'Dépannage', hardware: 'Matériel', 'it-support': 'Assistance informatique',
    security: 'Sécurité', iam: 'Identité et accès', cryptography: 'Cryptographie',
    cybersecurity: 'Cybersécurité', linux: 'Linux', 'incident-response': 'Réponse aux incidents',
    cloud: 'Cloud', 'cloud-security': 'Sécurité du cloud', ai: 'IA / ML',
    architecture: 'Architecture', terraform: 'Terraform', iac: 'Infrastructure en code',
    cpp: 'C++', systems: 'Programmation système', go: 'Go', concurrency: 'Concurrence',
    rust: 'Rust', sql: 'SQL', databases: 'Bases de données', docker: 'Docker',
    containers: 'Conteneurs', devops: 'DevOps', kubernetes: 'Kubernetes',
    orchestration: 'Orchestration', git: 'Git', 'version-control': 'Gestion de versions',
  },
  courses: {
    'python-automation': {
      title: 'Python et automatisation',
      description: 'De votre premier script à l’automatisation, aux tests et aux outils de sécurité. Python est le langage-colle des opérations et du travail de sécurité.',
      objectives: ['Écrire, structurer et déboguer des programmes Python', 'Automatiser les fichiers, les API et les tâches d’administration répétitives', 'Tester, empaqueter et livrer des outils fiables', 'Créer de petits outils de sécurité et de données'],
      modules: {
        beginner: { title: 'Fondamentaux de Python', summary: 'Syntaxe, contrôle du flux et structures de données de base.' },
        intermediate: { title: 'Python dans le monde réel', summary: 'Fichiers, erreurs, POO et automatisation avec les API.' },
        advanced: { title: 'Production et outils de sécurité', summary: 'Concurrence, tests, empaquetage et outils de sécurité.' },
      },
    },
    'network-engineering': {
      title: 'Ingénierie réseau',
      description: 'Comment les paquets circulent réellement : modèles, adressage, commutation, routage, services et dépannage structuré, aligné sur CompTIA Network+ (N10-009).',
      objectives: ['Expliquer le trafic avec les modèles OSI et TCP/IP', 'Sous-réseauter en IPv4 et lire rapidement les adresses IPv6', 'Décrire comment les commutateurs et les routeurs transmettent le trafic', 'Dépanner méthodiquement avec les bons outils'],
      modules: {
        beginner: { title: 'Fondamentaux des réseaux', summary: 'Modèles, ports, protocoles, équipements et supports.' },
        intermediate: { title: 'Adressage, commutation et routage', summary: 'Sous-réseautage, décisions de transmission et services réseau.' },
        advanced: { title: 'Opérations, dépannage et sécurité', summary: 'Méthodologie, résilience et défense du réseau.' },
      },
    },
    'routing-protocols': {
      title: 'Protocoles de routage',
      description: 'Comment les routeurs apprennent et choisissent les chemins — des routes statiques et de RIP à OSPF, EIGRP, IS-IS et BGP, plus la redistribution, la sécurité du routage et le dépannage structuré. Apprenez-le, voyez-le dans le Visual Lab, puis configurez-le dans le laboratoire interactif.',
      objectives: ['Expliquer la transmission, la distance administrative, les métriques et la convergence', 'Configurer et vérifier le routage statique, OSPF, EIGRP et BGP', 'Redistribuer en sécurité et dépanner le routage méthodiquement', 'Détecter les attaques de routage et s’en défendre (détournements, routeurs voyous, fuites)'],
      modules: {
        beginner: { title: 'Fondations du routage', summary: 'Décisions de transmission, routage statique et par défaut, et RIP.' },
        intermediate: { title: 'Protocoles de passerelle intérieure', summary: 'OSPF, EIGRP et IS-IS : comment les routeurs d’un même AS trouvent les chemins.' },
        advanced: { title: 'Routage extérieur, redistribution et sécurité', summary: 'BGP, redistribution des routes, sécurité du routage et dépannage.' },
      },
    },
    'security-fundamentals': {
      title: 'Fondamentaux de la sécurité',
      description: 'Le vocabulaire et les contrôles de la sécurité : menaces, cryptographie, identité, architecture, opérations et gouvernance, alignés sur CompTIA Security+ (SY0-701).',
      objectives: ['Classer les menaces, les vulnérabilités et les indicateurs d’attaque', 'Choisir les contrôles cryptographiques et d’identité', 'Décrire une architecture sécurisée et les opérations de sécurité', 'Appliquer les concepts de gouvernance, de risque et de conformité'],
      modules: {
        beginner: { title: 'Menaces et concepts de base', summary: 'CIA, acteurs de la menace, ingénierie sociale et logiciels malveillants.' },
        intermediate: { title: 'Cryptographie, identité et architecture', summary: 'PKI, IAM et conception sécurisée.' },
        advanced: { title: 'Opérations et gouvernance', summary: 'SecOps, GRC et sécurité des applications et de l’IA.' },
      },
    },
    'cybersecurity-operations': {
      title: 'Opérations de cybersécurité',
      description: 'Pratique blue team et red team : Linux pour la sécurité, travail SOC, attaques web, ingénierie de détection, réponse aux incidents et chasse aux menaces.',
      objectives: ['Travailler en confiance sur la ligne de commande Linux', 'Trier les alertes comme un analyste SOC', 'Expliquer les attaques web et Active Directory courantes', 'Construire des détections, répondre aux incidents et chasser les menaces'],
      modules: {
        beginner: { title: 'Fondations des opérations de sécurité', summary: 'Linux, cadres de référence et fondamentaux du SOC.' },
        intermediate: { title: 'Attaquer et détecter', summary: 'Attaques web, processus de test d’intrusion et ingénierie de détection.' },
        advanced: { title: 'Répondre et chasser', summary: 'Réponse aux incidents, criminalistique, attaques AD/cloud, renseignement sur les menaces et exercices de laboratoire.' },
      },
    },
    'cloud-computing': {
      title: 'Informatique en nuage et sécurité',
      description: 'Des modèles de service à la conception bien architecturée et à la sécurité cloud native, sur AWS, Azure et GCP.',
      objectives: ['Comparer les modèles de service et les services de base entre fournisseurs', 'Concevoir des réseaux cloud et des architectures résilientes', 'Utiliser les conteneurs, Kubernetes et l’infrastructure en code', 'Concevoir et gouverner la sécurité du cloud'],
      modules: {
        beginner: { title: 'Fondations du cloud', summary: 'Concepts, services de base et bases de la tarification.' },
        intermediate: { title: 'Architecture cloud', summary: 'Réseaux, conception bien architecturée, conteneurs et IaC.' },
        advanced: { title: 'Sécurité et fiabilité du cloud', summary: 'Ingénierie de la sécurité, gouvernance CCSP et SRE.' },
      },
    },
    'aws-solutions-architect': {
      title: 'AWS Solutions Architect – Associate',
      description: 'Concevoir des architectures AWS résilientes, performantes, sécurisées et optimisées en coûts. Aligné sur l’examen SAA-C03 dans ses quatre domaines.',
      objectives: ['Concevoir des architectures multi-AZ résilientes avec le bon calcul et le bon stockage', 'Appliquer les piliers Well-Architected : sécurité, fiabilité, performance, coût', 'Choisir entre EC2, Lambda, ECS et Fargate pour chaque charge de travail', 'Concevoir le réseau VPC, la connectivité hybride et les pipelines de données'],
      modules: {
        beginner: { title: 'Fondations AWS', summary: 'Régions, IAM et les blocs de construction de base.' },
        intermediate: { title: 'Architectures résilientes', summary: 'Calcul, stockage, bases de données et découplage.' },
        advanced: { title: 'Conception bien architecturée', summary: 'Réseaux, sécurité, coûts et exercices d’examen.' },
      },
    },
    'cysa-plus': {
      title: 'CompTIA CySA+ (CS0-004)',
      description: 'L’analytique comportementale pour le SOC : renseignement sur les menaces, gestion des vulnérabilités, ingénierie de détection et réponse aux incidents. Aligné sur CySA+ CS0-004 (les mêmes quatre domaines que CS0-003).',
      objectives: ['Appliquer le renseignement sur les menaces et le cadre MITRE ATT&CK aux détections', 'Mener la gestion des vulnérabilités et interpréter les données de balayage', 'Concevoir des détections avec des requêtes SIEM et l’analytique comportementale', 'Répondre aux incidents et chasser proactivement dans les journaux'],
      modules: {
        beginner: { title: 'Fondations des opérations de sécurité', summary: 'Renseignement sur les menaces, cadres de référence et gestion des vulnérabilités.' },
        intermediate: { title: 'Détecter et analyser', summary: 'SIEM, télémétrie EDR et analyse d’attaques.' },
        advanced: { title: 'Répondre et améliorer', summary: 'Réponse aux incidents, criminalistique et processus SOC.' },
      },
    },
    'aws-security-specialty': {
      title: 'AWS Security – Specialty',
      description: 'Sécuriser les charges de travail AWS de bout en bout : identité, contrôles de détection, protection de l’infrastructure, protection des données et réponse aux incidents. Aligné sur l’examen SCS-C03.',
      objectives: ['Architecturer IAM, les SCP et l’accès inter-comptes à grande échelle', 'Déployer les contrôles de détection avec CloudTrail, GuardDuty et Security Hub', 'Protéger les réseaux, le calcul et la périphérie avec des contrôles en couches', 'Chiffrer et gouverner les données avec KMS, et répondre aux incidents cloud'],
      modules: {
        beginner: { title: 'Identité et accès', summary: 'IAM, fédération et garde-fous de permissions.' },
        intermediate: { title: 'Journalisation et détection', summary: 'CloudTrail, Config, GuardDuty et Security Hub.' },
        advanced: { title: 'Protéger et répondre', summary: 'Protection des données, sécurité réseau et réponse aux incidents.' },
      },
    },
    'ai-engineering': {
      title: 'Ingénierie IA / ML',
      description: 'Des fondamentaux de l’apprentissage automatique aux applications LLM en production, aux agents, à l’évaluation et à la sécurité de l’IA.',
      objectives: ['Expliquer comment les modèles de ML et les réseaux de neurones apprennent', 'Construire des applications LLM augmentées par la recherche et utilisant des outils', 'Évaluer et affiner les modèles', 'Sécuriser et gouverner les systèmes d’IA (OWASP LLM Top 10, NIST AI RMF)'],
      modules: {
        beginner: { title: 'Fondations ML et LLM', summary: 'Bases du ML, apprentissage profond et fonctionnement des LLM.' },
        intermediate: { title: 'Construire des applications LLM', summary: 'RAG, API, outils, affinage et évaluation.' },
        advanced: { title: 'Agents, sécurité et gouvernance de l’IA', summary: 'Orchestration d’agents, injection de prompt et risque IA.' },
      },
    },
    'cissp-domains': {
      title: 'Domaines du CISSP',
      description: 'Les huit domaines du CISSP avec l’état d’esprit du manager d’abord. La destination du parcours de certification Road to CISSP.',
      objectives: ['Penser comme un manager : le risque d’abord, puis les contrôles', 'Maîtriser les huit domaines à la profondeur du CISSP', 'Relier les contrôles techniques à la gouvernance et aux objectifs d’affaires'],
      modules: {
        beginner: { title: 'État d’esprit, risque et actifs', summary: 'État d’esprit du manager, domaine 1 et domaine 2.' },
        intermediate: { title: 'Architecture, réseaux et identité', summary: 'Domaines 3, 4 et 5.' },
        advanced: { title: 'Tests, opérations et logiciels', summary: 'Domaines 6, 7 et 8.' },
      },
    },
    'linux-administration': {
      title: 'Administration Linux',
      description: 'Le système d’exploitation du cloud, du SOC et de chaque serveur que vous toucherez : aisance dans le shell, permissions, utilisateurs, paquets, systemd, réseaux, scripts bash et durcissement — aligné sur CompTIA Linux+.',
      objectives: ['Naviguer, manipuler et chercher dans le système de fichiers depuis le shell', 'Gérer les permissions, les utilisateurs, les groupes et sudo en sécurité', 'Installer des logiciels et gérer les services avec systemd', 'Écrire des scripts bash qui automatisent le vrai travail d’administration', 'Durcir un serveur Linux : SSH, pare-feu, correctifs, moindre privilège'],
      modules: {
        beginner: { title: 'Fondamentaux du shell', summary: 'Ligne de commande, permissions, utilisateurs et pipelines de texte.' },
        intermediate: { title: 'Administration système', summary: 'Paquets, services systemd et outils réseau.' },
        advanced: { title: 'Scripts, dépannage et durcissement', summary: 'Automatisation bash, journaux et bases de la sécurité Linux.' },
      },
    },
    'terraform-iac': {
      title: 'Terraform et infrastructure en code',
      description: 'Définir, planifier et provisionner l’infrastructure cloud comme du code versionné. Du flux de base init → plan → apply aux variables, à l’état, aux modules et à la sécurité de production — avec un vrai laboratoire IaC pratique (terraform init/validate/plan + tfsec, hors ligne).',
      objectives: ['Exécuter le flux Terraform de base en confiance et en sécurité', 'Paramétrer les configurations avec variables, locals et outputs', 'Gérer l’état avec des backends distants et le verrouillage', 'Construire des modules réutilisables et composer l’infrastructure', 'Livrer l’IaC via un pipeline revu, encadré par des politiques et balayé'],
      modules: {
        beginner: { title: 'Fondamentaux IaC et flux de base', summary: 'HCL, providers, resources et init → plan → apply.' },
        intermediate: { title: 'Variables, état et expressions', summary: 'Entrées, sorties, fonctions, état distant et backends.' },
        advanced: { title: 'Modules, cycle de vie et production', summary: 'Modules réutilisables, méta-arguments, politique en code et CI/CD.' },
      },
    },
    'cpp-programming': {
      title: 'Programmation C++',
      description: 'Le langage système derrière les jeux, les navigateurs, les bases de données et les appareils embarqués. Du modèle de compilation et des types aux pointeurs, à la POO, à la STL et à la gestion moderne de la mémoire RAII / pointeurs intelligents — avec l’accent sur un code rapide et sûr en mémoire.',
      objectives: ['Construire et exécuter des programmes C++ et raisonner sur le modèle de compilation', 'Utiliser correctement les pointeurs, les références et la pile/le tas', 'Concevoir des classes avec constructeurs, héritage et polymorphisme', 'Travailler couramment avec la STL (vector, map, string, algorithmes)', 'Gérer la mémoire en sécurité avec RAII, les pointeurs intelligents et la sémantique de déplacement'],
      modules: {
        beginner: { title: 'Fondamentaux du C++', summary: 'Modèle de compilation, types, contrôle du flux et fonctions.' },
        intermediate: { title: 'Pointeurs, classes et STL', summary: 'Mémoire, POO et conteneurs standard.' },
        advanced: { title: 'C++ moderne et sécurité', summary: 'RAII, pointeurs intelligents, templates et éviter le comportement indéfini.' },
      },
    },
    'go-programming': {
      title: 'Programmation Go',
      description: 'Le langage simple, rapide et compilé statiquement derrière Docker, Kubernetes et Terraform. De la chaîne d’outils et des types aux slices, aux interfaces, à la gestion explicite des erreurs et à la concurrence de premier ordre avec goroutines et channels.',
      objectives: ['Construire des programmes et modules Go avec la chaîne d’outils go', 'Utiliser slices, maps et structs de façon idiomatique', 'Modéliser le comportement avec les méthodes et les interfaces implicites', 'Gérer les erreurs explicitement et bien les envelopper', 'Écrire du code concurrent avec goroutines, channels et sync'],
      modules: {
        beginner: { title: 'Fondamentaux de Go', summary: 'Chaîne d’outils, types, contrôle du flux et fonctions.' },
        intermediate: { title: 'Données, méthodes et erreurs', summary: 'Slices et maps, structs, interfaces et gestion des erreurs.' },
        advanced: { title: 'Concurrence et bibliothèque standard', summary: 'Goroutines, channels, net/http, JSON et tests.' },
      },
    },
    'rust-programming': {
      title: 'Programmation Rust',
      description: 'Programmation système sûre en mémoire sans ramasse-miettes. Maîtrisez le modèle de propriété et d’emprunt, la correspondance de motifs avec les enums, la gestion d’erreurs Option/Result, les traits et les génériques, et une concurrence sans peur qui attrape les courses de données à la compilation.',
      objectives: ['Construire et gérer des projets Rust avec Cargo', 'Raisonner sur la propriété, l’emprunt et les durées de vie', 'Modéliser les données avec structs, enums, Option et Result', 'Abstraire avec traits et génériques à coût nul à l’exécution', 'Écrire du code concurrent sans courses de données par construction'],
      modules: {
        beginner: { title: 'Fondamentaux de Rust', summary: 'Cargo, types, mutabilité et contrôle du flux.' },
        intermediate: { title: 'Propriété, données et erreurs', summary: 'Emprunt, structs/enums, collections et Result.' },
        advanced: { title: 'Traits, génériques et concurrence', summary: 'Abstraction et concurrence sans peur, sans courses.' },
      },
    },
    'sql-databases': {
      title: 'SQL et bases de données',
      description: 'Interroger, façonner et protéger les données relationnelles. De SELECT, du filtrage et de l’agrégation aux jointures, sous-requêtes et conception de schémas, jusqu’aux transactions, à l’indexation et à la défense contre l’injection SQL avec des requêtes paramétrées et le moindre privilège.',
      objectives: ['Écrire des requêtes SELECT avec filtrage, tri et agrégation', 'Combiner les tables avec des jointures internes et externes', 'Concevoir des tables avec clés, contraintes et normalisation', 'Utiliser sous-requêtes, CTE et opérateurs d’ensemble', 'Raisonner sur les transactions, les index et la défense contre l’injection SQL'],
      modules: {
        beginner: { title: 'Fondamentaux des requêtes', summary: 'SELECT, filtrage, tri et agrégation.' },
        intermediate: { title: 'Jointures, schémas et sous-requêtes', summary: 'Combiner les tables, modifier les données et requêtes imbriquées.' },
        advanced: { title: 'Performance et sécurité', summary: 'Indexation, normalisation, transactions et défense contre l’injection.' },
      },
    },
    'docker-containers': {
      title: 'Docker et conteneurs',
      description: 'Construire, livrer et exécuter des applications dans des conteneurs portables. Des images et du Dockerfile aux volumes, aux réseaux et à Docker Compose, jusqu’aux images petites, au moindre privilège, balayées pour les vulnérabilités, et aux opérations de production.',
      objectives: ['Expliquer les conteneurs par rapport aux VM et le modèle image/conteneur', 'Écrire des Dockerfiles et construire des images efficaces et mises en cache', 'Exécuter des conteneurs avec ports, volumes et réseaux', 'Orchestrer des applications multi-conteneurs avec Docker Compose', 'Durcir les images : multi-étapes, non-root, balayées et petites'],
      modules: {
        beginner: { title: 'Conteneurs et images', summary: 'Conteneurs ou VM, le Dockerfile et l’exécution de conteneurs.' },
        intermediate: { title: 'Données, réseaux et Compose', summary: 'Volumes, réseaux, registres et applications multi-conteneurs.' },
        advanced: { title: 'Optimisation, sécurité et opérations', summary: 'Images petites au moindre privilège, balayage et opérations.' },
      },
    },
    'kubernetes-orchestration': {
      title: 'Orchestration Kubernetes',
      description: 'Exécuter les conteneurs à grande échelle avec une infrastructure déclarative et auto-réparatrice. Des pods, Deployments et manifestes aux Services, Ingress, stockage et mises à jour progressives, jusqu’aux StatefulSets, à l’autoscaling et à la sécurité du cluster avec RBAC et politiques réseau.',
      objectives: ['Expliquer l’architecture du cluster et le modèle de réconciliation', 'Déployer et mettre à l’échelle les charges avec Deployments et manifestes', 'Exposer les applications avec Services, DNS et Ingress', 'Persister les données et mener des mises à jour progressives avec sondes de santé', 'Sécuriser un cluster avec RBAC, politiques réseau et durcissement des pods'],
      modules: {
        beginner: { title: 'Cluster, pods et manifestes', summary: 'Architecture, charges de travail, espaces de noms et configuration.' },
        intermediate: { title: 'Réseaux, stockage et déploiements', summary: 'Services, Ingress, persistance, mise à l’échelle et sondes.' },
        advanced: { title: 'Charges de travail, opérations et sécurité', summary: 'StatefulSets, débogage, RBAC et politiques réseau.' },
      },
    },
    'git-version-control': {
      title: 'Git et gestion de versions',
      description: 'Le système de gestion de versions sur lequel chaque développeur et chaque équipe compte. Des trois zones et du cycle stage → commit → push au branchement, à la fusion et à la résolution de conflits, jusqu’au rebasage, aux flux de travail et à un historique propre sans secrets.',
      objectives: ['Suivre les changements avec le cycle stage, commit et push', 'Brancher, fusionner et résoudre les conflits en confiance', 'Collaborer via les dépôts distants, les pull requests et les revues', 'Annuler les erreurs en sécurité avec restore, reset, revert et reflog', 'Garder l’historique propre et les secrets hors du dépôt'],
      modules: {
        beginner: { title: 'Fondamentaux de Git', summary: 'Les trois zones, la mise en scène, les commits et les dépôts distants.' },
        intermediate: { title: 'Branchement, fusion et annulation', summary: 'Branches, conflits, rebase et annulation de changements.' },
        advanced: { title: 'Flux de travail et bonnes pratiques', summary: 'Branches de fonctionnalité, PR, mécanismes internes, historique et sécurité.' },
      },
    },
    'intro-to-it': {
      title: 'Introduction aux technologies de l’information',
      description: 'La rampe d’accès à l’informatique : ce que sont les ordinateurs, comment ils comptent et stockent l’information, ce que font les pièces à l’intérieur, et comment travailler avec les fichiers et la ligne de commande. Du binaire et des systèmes de numération au matériel, au stockage, aux systèmes d’exploitation et au démarrage, jusqu’aux systèmes de fichiers et à la CLI.',
      objectives: ['Expliquer ce qu’est l’informatique : matériel, logiciels, réseaux et données', 'Lire et convertir le binaire, le décimal et l’hexadécimal', 'Nommer les pièces d’un ordinateur et le rôle de chacune', 'Expliquer le fonctionnement du stockage et de la mémoire, et l’organisation des disques', 'Décrire ce que fait un système d’exploitation et comment un ordinateur démarre', 'Travailler avec les systèmes de fichiers, les chemins et la ligne de commande'],
      modules: {
        beginner: { title: 'Ce qu’est l’informatique', summary: 'Matériel, logiciels, données, réseaux — et le rôle d’assistance informatique.' },
        intermediate: { title: 'Matériel et stockage', summary: 'CPU, mémoire, stockage et organisation des disques.' },
        advanced: { title: 'Systèmes d’exploitation et travail avec les ordinateurs', summary: 'Ce que fait le système, le démarrage, les fichiers, les chemins et la CLI.' },
      },
    },
  },
};
