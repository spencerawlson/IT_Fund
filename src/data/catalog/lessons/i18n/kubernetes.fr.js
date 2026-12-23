// Traduction fr-FR (français de France, registre « vous ») des leçons
// Kubernetes (8/8 : k8s-basics … k8s-security en ordre de leçons,
// complétée le 2026-12-23) — source d'auteur uniquement, lue par
// scripts/export-content.mjs. Ne jamais importer depuis le code de
// l'application : les corps premium traduits passent par l'API de
// contenu avec droit d'accès, comme l'anglais. Structure strictement
// parallèle à ../kubernetes.js — le test de parité
// src/i18n/lessonI18n.test.js le vérifie. Les commandes, le code et
// les acronymes restent en anglais ; les commentaires et libellés
// sont traduits.

/** @type {Record<string, import('../../schema').LessonContent>} */
export default {
  "k8s-basics": {
    overview: [
      "Docker a appris au monde à emballer les applications en conteneurs ; Kubernetes répond à la question suivante — qui les exécute lorsqu'il y en a des centaines, répartis sur des dizaines de machines, et qu'ils ne doivent jamais tomber ? C'est une plateforme qui planifie les conteneurs, les répare lorsqu'ils échouent, les met à l'échelle selon la demande et les relie en réseau, le tout piloté par des déclarations de ce que vous voulez plutôt que par des commandes décrivant comment procéder.",
      "Cette leçon présente les deux moitiés du cluster, les composants du plan de contrôle, le pod comme unité atomique, et le modèle déclaratif qui fait fonctionner l'ensemble.",
    ],
    learn: [
      {
        heading: "Deux moitiés : le cerveau et les muscles",
        body: [
          "Chaque cluster possède un plan de contrôle (control plane) et des nœuds de travail (worker nodes). Le plan de contrôle est le cerveau : le serveur d'API auquel toutes les commandes parlent, le planificateur (scheduler) qui affecte les pods aux nœuds, le controller-manager qui exécute les boucles de réconciliation, et etcd — le magasin clé-valeur qui conserve tout l'état désiré du cluster, sa seule source de vérité. Sauvegardez-le ; perdre etcd, c'est perdre la mémoire du cluster.",
          "Les nœuds de travail sont les muscles. Chacun exécute un kubelet — l'agent qui reçoit les affectations de pods du plan de contrôle et les exécute via le runtime de conteneurs — plus les pièces réseau qui relient les pods entre eux. Vos applications ne tournent jamais sur le plan de contrôle dans une configuration saine ; elles tournent sur les nœuds, et le seul travail du plan de contrôle est de décider où, et de maintenir cet état.",
        ],
      },
      {
        heading: "Déclarez l'état désiré ; laissez les contrôleurs réconcilier",
        body: [
          "Kubernetes est déclaratif par conception, et ce mot porte toute la philosophie : vous décrivez ce qui doit exister — trois réplicas de cette application, cette configuration, ce port — et les contrôleurs comparent en permanence la réalité à votre déclaration, corrigeant les écarts pour toujours. Un pod planté n'est pas un incident à trier ; c'est un écart, et le contrôleur le recrée en routine.",
          "kubectl est la façon de parler au serveur d'API : apply pour déclarer, get pour observer, describe pour enquêter, logs pour lire. Le pod — un ou quelques conteneurs étroitement couplés partageant réseau et stockage — est la plus petite chose que vous puissiez déployer. Vous créerez rarement des pods directement, cependant ; des contrôleurs comme les Deployments le font pour vous, et c'est là que commence la leçon suivante.",
        ],
      },
      {
        heading: "Travailler avec kubectl et les contextes",
        body: [
          "kubectl lit ses informations de connexion dans un fichier kubeconfig (`~/.kube/config` par défaut), qui peut contenir plusieurs clusters, utilisateurs et espaces de noms combinés en contextes. `kubectl config get-contexts` les liste et `kubectl config use-context staging` bascule ; vérifier le contexte courant avant une commande destructrice évite de modifier le mauvais cluster. `kubectl config set-context --current --namespace=shop` définit un espace de noms par défaut.",
          "Quelques options rendent kubectl bien plus utile : `-o wide` ajoute les colonnes nœud et IP, `-o yaml` montre l'objet complet tel qu'il est stocké, `-l app=web` filtre par étiquette, et `--dry-run=client -o yaml` affiche le manifeste qu'une commande créerait sans le créer, un moyen rapide de générer du YAML de départ. `kubectl api-resources` liste tous les types de ressources que le cluster prend en charge.",
        ],
      },
    ],
    examples: [
      {
        title: "Explorer un cluster",
        code: "$ kubectl get nodes\nNAME     STATUS   ROLES           VERSION\ncp-1     Ready    control-plane   v1.31.2\nwork-1   Ready    <none>          v1.31.2\n$ kubectl get pods -A\n$ kubectl describe pod web-7c9d-abc12   # les événements expliquent la planification et les erreurs de récupération d'image\n$ kubectl explain deployment.spec.replicas",
        explanation: "get liste, describe explique (événements compris), et explain documente n'importe quel champ sans quitter le terminal.",
      },
    ],
    cheatSheet: [
      ["Plan de contrôle", "Serveur d'API, scheduler, controller-manager, etcd — le cerveau"],
      ["Nœud de travail", "Exécute les charges via le kubelet et le runtime de conteneurs"],
      ["etcd", "Magasin clé-valeur de tout l'état du cluster ; sauvegardez-le"],
      ["Pod", "Plus petite unité déployable ; un ou plusieurs conteneurs partageant réseau et stockage"],
      ["kubectl", "CLI du serveur d'API : apply / get / describe / logs"],
      ["kubelet", "Agent du nœud qui exécute les pods affectés"],
      ["Déclaratif", "Décrivez l'état désiré ; les contrôleurs y réconcilient la réalité"],
      ["Réconciliation", "Les contrôleurs corrigent les écarts en permanence — les pods plantés sont recréés"],
    ],
    further_reading: [
      { title: "Vue d'ensemble de Kubernetes", url: "https://kubernetes.io/docs/concepts/overview/" },
      { title: "Composants de Kubernetes", url: "https://kubernetes.io/docs/concepts/overview/components/" },
      { title: "Tutoriel sur les bases de Kubernetes", url: "https://kubernetes.io/docs/tutorials/kubernetes-basics/" },
    ],
  },
  "k8s-workloads": {
    overview: [
      "Les pods sont les atomes de Kubernetes, mais des atomes seuls ne font pas un système. En production, vous ne gérez jamais les pods un par un — vous déclarez un Deployment, et il maintient en vie le bon nombre de pods identiques, les met à jour en douceur, et revient en arrière lorsqu'une mise à jour tourne mal.",
      "Cette leçon couvre le pod, pourquoi les pods nus sont une mauvaise idée, et la machinerie Deployment/ReplicaSet — plus les étiquettes et sélecteurs qui maintiennent discrètement tout le modèle ensemble.",
    ],
    learn: [
      {
        heading: "Le pod : petit, partagé, éphémère",
        body: [
          "Un pod regroupe un ou plusieurs conteneurs qui vont ensemble — des conteneurs partageant le même espace de noms réseau (une seule IP, localhost entre eux) et, en option, les mêmes volumes de stockage. Le pod multi-conteneurs classique est une application principale plus un auxiliaire : un sidecar de journalisation, un proxy. Mais les pods sont mortels par conception : les IP changent, les nœuds meurent, les pods sont replanifiés. Ne construisez jamais rien qui suppose qu'un pod vivra longtemps.",
          "Cette mortalité est précisément la raison pour laquelle vous ne créez pas de pods nus en production. Un pod nu n'a aucun contrôleur qui le surveille — si son nœud meurt, personne ne le replanifie, et votre application s'arrête simplement. Les contrôleurs existent pour faire des promesses sur l'avenir, et le Deployment est celui que vous utiliserez le plus.",
        ],
      },
      {
        heading: "Deployments : des pods avec un avenir",
        body: [
          "Un Deployment déclare « je veux N pods identiques de cette spécification », et un ReplicaSet en dessous fait le comptage — ajoutant des pods quand il y en a trop peu, en retirant quand il y en a trop. Mettez à l'échelle avec `kubectl scale deploy/name --replicas=5` ou en modifiant le manifeste ; dans les deux cas, le ReplicaSet fait converger la réalité vers le nombre voulu.",
          "La colle, ce sont les étiquettes et les sélecteurs : les pods portent des étiquettes, et le sélecteur du Deployment les correspond. Cette indirection — les contrôleurs retrouvant leurs pods par étiquette plutôt que par nom — est la façon dont Kubernetes reste flexible, et c'est aussi ainsi que les Services les retrouveront dans la leçon sur le réseau. L'auto-réparation tombe gratuitement : un pod mort signifie que le compte est faux, donc un remplaçant est planifié sur un nœud sain sans que personne soit alerté.",
        ],
      },
      {
        heading: "Pods multi-conteneurs et cycle de vie du pod",
        body: [
          "La plupart des pods exécutent un seul conteneur d'application, mais les auxiliaires sont courants. Les conteneurs d'initialisation (init containers) s'exécutent jusqu'à achèvement avant le démarrage de l'application, par exemple pour attendre une base de données ou lancer une migration. Les conteneurs sidecar tournent aux côtés de l'application pendant toute la vie du pod, comme un expéditeur de journaux ou un proxy de maillage de services ; Kubernetes 1.29+ prend en charge les sidecars natifs comme conteneurs d'initialisation avec `restartPolicy: Always`, de sorte qu'ils démarrent avant le conteneur principal et s'arrêtent après lui.",
          "La phase d'un pod passe de Pending (planifié, récupération des images) à Running, et se termine en Succeeded ou Failed. Les problèmes courants apparaissent dans l'état du conteneur : `ImagePullBackOff` signifie que le nom, l'étiquette ou les identifiants du registre de l'image sont faux ; `CrashLoopBackOff` signifie que le conteneur n'arrête pas de sortir ; `OOMKilled` signifie qu'il a dépassé sa limite de mémoire. `kubectl describe pod` montre tout cela avec les événements qui l'expliquent.",
        ],
      },
    ],
    examples: [
      {
        title: "Un Deployment",
        code: "apiVersion: apps/v1\nkind: Deployment\nmetadata: { name: web }\nspec:\n  replicas: 3\n  selector: { matchLabels: { app: web } }\n  template:\n    metadata: { labels: { app: web } }\n    spec:\n      containers:\n      - name: web\n        image: nginx:1.27\n        ports: [{ containerPort: 80 }]\n        resources:\n          requests: { cpu: 100m, memory: 128Mi }\n          limits:   { memory: 256Mi }",
        explanation: "Le Deployment gère un ReplicaSet qui maintient trois pods en cours d'exécution ; supprimez-en un et un remplaçant est créé.",
      },
    ],
    cheatSheet: [
      ["Pod", "Atome de K8s : conteneurs partageant IP et stockage, planifiés ensemble"],
      ["Pod nu", "Aucun contrôleur — pas replanifié en cas de panne du nœud ; à éviter en production"],
      ["Deployment", "Nombre de réplicas désiré + mises à jour progressives et retours en arrière"],
      ["ReplicaSet", "Garantit que N réplicas de pod tournent ; géré par les Deployments"],
      ["Étiquettes / sélecteurs", "Comment contrôleurs et Services retrouvent leurs pods"],
      ["kubectl apply -f", "Création/mise à jour déclarative depuis un manifeste"],
      ["kubectl scale", "Changer le nombre de réplicas : scale deploy/name --replicas=5"],
      ["Auto-réparation", "Les pods morts sont remplacés automatiquement pour restaurer le compte"],
    ],
    further_reading: [
      { title: "Pods", url: "https://kubernetes.io/docs/concepts/workloads/pods/" },
      { title: "Deployments", url: "https://kubernetes.io/docs/concepts/workloads/controllers/deployment/" },
      { title: "DaemonSets", url: "https://kubernetes.io/docs/concepts/workloads/controllers/daemonset/" },
    ],
  },
  "k8s-config": {
    overview: [
      "Tout dans Kubernetes est un objet décrit en YAML — et la forme de ce YAML est la même partout, d'un espace de noms de deux lignes à un Deployment de cent lignes. Apprenez la forme une fois et vous pourrez lire n'importe quel manifeste jamais écrit.",
      "Cette leçon couvre les quatre champs de chaque manifeste, les espaces de noms pour l'organisation, et le couple ConfigMap/Secret pour faire entrer la configuration dans les pods sans la cuire dans les images.",
    ],
    learn: [
      {
        heading: "Le manifeste : apiVersion, kind, metadata, spec",
        body: [
          "Quatre champs de premier niveau, toujours. apiVersion et kind disent ce qu'est l'objet (« ceci est un Deployment, API apps v1 »). metadata porte son nom, son espace de noms et ses étiquettes. Et spec est le cœur : l'état désiré que vous déclarez — l'image, le nombre de réplicas, les ports. Les contrôleurs lisent spec et le rendent réel ; status, que vous verrez dans la sortie de describe, est en lecture seule et rapporte ce qui existe réellement.",
          "Appliquez un seul fichier ou tout un répertoire avec `kubectl apply -f` — réappliquer le même manifeste fait converger plutôt que dupliquer, et c'est pourquoi les flux GitOps peuvent traiter le dépôt comme la source de vérité. Les espaces de noms partitionnent ensuite le cluster logiquement : dev, staging, team-a — délimitant noms, quotas et accès sans avoir besoin de plus de clusters.",
        ],
      },
      {
        heading: "ConfigMaps, Secrets et la frontière configuration/image",
        body: [
          "Un ConfigMap contient une configuration non sensible sous forme de paires clé-valeur ; un Secret contient des données sensibles, encodées en base64 et contrôlées en accès. Les deux atteignent les pods par les mêmes voies : injectés comme variables d'environnement (via valueFrom) ou montés comme fichiers. Le principe ne change jamais : la même image doit tourner dans chaque environnement, avec une configuration propre à l'environnement injectée au déploiement. Un changement de configuration ne devrait jamais exiger une reconstruction.",
          "Un avertissement que les cartes soulignent à juste titre : un Secret Kubernetes est encodé en base64, pas chiffré, dans etcd par défaut. Traitez-le en conséquence — activez le chiffrement au repos, verrouillez-le avec RBAC, et pour les secrets vraiment critiques, tournez-vous vers un gestionnaire de secrets externe. Les étiquettes, pendant ce temps, font le travail d'organisation discret : metadata.labels est la façon dont les Services sélectionnent les pods, dont les Deployments retrouvent les leurs, dont vous interrogez et regroupez tout. Dans Kubernetes, les étiquettes sont la colle.",
        ],
      },
      {
        heading: "Étiquettes, sélecteurs et gestion des manifestes",
        body: [
          "Les étiquettes sont des paires clé-valeur qui relient les objets Kubernetes entre eux. Le sélecteur d'un Deployment choisit ses pods par étiquette, un Service route vers les pods par étiquette, et une NetworkPolicy s'applique aux pods par étiquette, de sorte qu'une faute de frappe dans une étiquette casse silencieusement la connexion. Utilisez un ensemble cohérent, comme les étiquettes recommandées `app.kubernetes.io/name`, `app.kubernetes.io/version` et `app.kubernetes.io/component`. Les annotations contiennent des métadonnées non identifiantes comme les informations de construction.",
          "Appliquez les manifestes de façon déclarative avec `kubectl apply -f dir/`, et conservez-les dans Git pour que chaque changement soit relu. `kubectl diff -f dir/` montre ce qui changerait avant d'appliquer. Pour les variations entre environnements, Kustomize (intégré à kubectl avec `-k`) superpose des correctifs sur une base, et Helm emballe les manifestes en charts templatés avec des fichiers de valeurs.",
        ],
      },
    ],
    examples: [
      {
        title: "ConfigMap et Secret comme environnement",
        code: "kubectl create configmap app-cfg --from-literal=LOG_LEVEL=info\nkubectl create secret generic db --from-literal=PASSWORD='s3cr3t'\n\n# dans la spécification du pod :\nenvFrom:\n- configMapRef: { name: app-cfg }\nenv:\n- name: DB_PASSWORD\n  valueFrom: { secretKeyRef: { name: db, key: PASSWORD } }",
        explanation: "Les Secrets ne sont qu'encodés en base64 par défaut ; activez le chiffrement au repos pour etcd et restreignez qui peut les lire avec RBAC.",
      },
    ],
    cheatSheet: [
      ["apiVersion/kind/metadata/spec", "Les quatre champs de chaque manifeste ; spec est l'état désiré"],
      ["Espace de noms", "Partition logique : dev, staging, team-a ; délimite noms et quotas"],
      ["ConfigMap", "Configuration non secrète en clé-valeur ; injectée en variables ou fichiers"],
      ["Secret", "Données sensibles, encodées en base64 ; activez chiffrement au repos + RBAC"],
      ["valueFrom", "Injecte les valeurs de ConfigMap/Secret comme variables d'environnement"],
      ["Étiquettes", "Colle de regroupement/sélection : Services et Deployments retrouvent les pods par étiquette"],
      ["kubectl apply -f ./dir/", "Applique chaque manifeste d'un répertoire"],
      ["Frontière configuration/image", "Même image partout ; configuration injectée par environnement"],
    ],
    further_reading: [
      { title: "ConfigMaps", url: "https://kubernetes.io/docs/concepts/configuration/configmap/" },
      { title: "Secrets", url: "https://kubernetes.io/docs/concepts/configuration/secret/" },
      { title: "Vue d'ensemble de la configuration", url: "https://kubernetes.io/docs/concepts/configuration/overview/" },
    ],
  },
  "k8s-networking": {
    overview: [
      "Les pods naissent avec des adresses IP et meurent sans cérémonie — donc rien dans un cluster ne devrait jamais coder en dur l'IP d'un pod. Les Services résolvent cela en se tenant devant les pods avec une IP virtuelle et un nom stables, répartissant la charge sur les pods qui correspondent actuellement. Le réseau dans Kubernetes est l'art des points de terminaison stables sur un substrat éphémère.",
      "Cette leçon couvre les types de Service, comment les Services retrouvent les pods, le DNS du cluster, et Ingress pour le trafic HTTP venu du monde extérieur.",
    ],
    learn: [
      {
        heading: "Services : la porte d'entrée stable",
        body: [
          "Un Service sélectionne des pods par étiquette et les présente derrière une seule IP virtuelle stable. ClusterIP — le type par défaut — n'est joignable qu'à l'intérieur du cluster, ce qui suffit à la plupart du trafic interne. NodePort ouvre un port statique sur l'IP de chaque nœud pour un accès externe simple. LoadBalancer demande au fournisseur cloud de provisionner un vrai répartiteur de charge externe devant le Service — la réponse standard pour le trafic de production sur les clusters gérés.",
          "Derrière l'IP virtuelle se trouvent les endpoints : les IP et ports réels des pods qui soutiennent actuellement le Service, mis à jour automatiquement à mesure que les pods vont et viennent. Les clients ne suivent jamais ce brassage ; ils visent le nom du Service et laissent kube-proxy et les endpoints faire le reste. Et comme les noms sont délimités par espace de noms, deux équipes peuvent chacune avoir un Service appelé « api » sans collision.",
        ],
      },
      {
        heading: "DNS, Ingress et le monde extérieur",
        body: [
          "La découverte de services repose sur le DNS du cluster : dans son espace de noms, un Service est joignable par son nom nu (« db »), et sous forme pleinement qualifiée db.mynamespace.svc.cluster.local depuis n'importe où. CoreDNS sert tout cela, et c'est pourquoi le conseil de la leçon précédente — les services se joignent par nom — fonctionne sans aucun câblage manuel.",
          "Pour le trafic HTTP venu de l'extérieur, Ingress est la porte d'entrée : un seul point d'entrée routant par hôte et chemin vers les bons Services, avec terminaison TLS au passage. Le détail critique que les débutants manquent : un objet Ingress seul ne fait rien — un contrôleur Ingress (nginx, Traefik, ou celui de votre cloud) doit tourner dans le cluster pour mettre en œuvre les règles. Pas de contrôleur, pas de routage.",
        ],
      },
      {
        heading: "Contrôler le trafic avec NetworkPolicy",
        body: [
          "Par défaut, chaque pod peut parler à chaque autre pod du cluster, à travers les espaces de noms. Une NetworkPolicy restreint cela : dès qu'une politique sélectionne un pod pour le trafic entrant, seul le trafic que les politiques autorisent peut l'atteindre. Un motif courant est une politique de refus par défaut par espace de noms (`podSelector: {}` avec `policyTypes: [Ingress, Egress]` et aucune règle), suivie de politiques autorisant des flux précis, comme des pods web vers les pods API sur le port 8080, et la sortie DNS vers kube-system.",
          "NetworkPolicy est appliquée par le plugin réseau, pas par Kubernetes lui-même, donc elle ne fonctionne qu'avec un CNI qui la prend en charge, comme Calico ou Cilium. Testez les politiques après les avoir appliquées : `kubectl exec` dans un pod et essayez de joindre un service qui devrait être bloqué. L'API Gateway est le successeur d'Ingress pour router le trafic externe, avec un routage plus riche et des rôles plus clairs.",
        ],
      },
    ],
    examples: [
      {
        title: "Service et Ingress",
        code: "apiVersion: v1\nkind: Service\nmetadata: { name: web }\nspec:\n  selector: { app: web }\n  ports: [{ port: 80, targetPort: 80 }]\n---\napiVersion: networking.k8s.io/v1\nkind: Ingress\nmetadata: { name: web }\nspec:\n  rules:\n  - host: shop.example.com\n    http:\n      paths:\n      - { path: /, pathType: Prefix, backend: { service: { name: web, port: { number: 80 } } } }",
        explanation: "Le Service donne aux pods un nom et une IP stables (web.<namespace>.svc) ; l'Ingress y route le HTTP externe par hôte et chemin. Un contrôleur Ingress doit être installé.",
      },
    ],
    cheatSheet: [
      ["Service", "IP virtuelle/nom stable devant des pods éphémères ; sélectionne par étiquette"],
      ["ClusterIP", "IP virtuelle interne uniquement ; le type de Service par défaut"],
      ["NodePort", "Expose le Service sur un port statique de chaque nœud"],
      ["LoadBalancer", "Provisionne un répartiteur de charge cloud ; standard pour la production"],
      ["Endpoints", "Les IP/ports réels des pods derrière un Service ; mis à jour automatiquement"],
      ["DNS du cluster", "db → db.ns.svc.cluster.local ; CoreDNS le sert"],
      ["Ingress", "Routage HTTP(S) par hôte/chemin vers les Services ; nécessite un contrôleur"],
      ["Contrôleur Ingress", "Met en œuvre les règles Ingress (nginx, Traefik) ; sans lui, rien ne route"],
    ],
    further_reading: [
      { title: "Services", url: "https://kubernetes.io/docs/concepts/services-networking/service/" },
      { title: "Ingress", url: "https://kubernetes.io/docs/concepts/services-networking/ingress/" },
      { title: "DNS pour les Services et les Pods", url: "https://kubernetes.io/docs/concepts/services-networking/dns-pod-service/" },
    ],
  },
  "k8s-storage": {
    overview: [
      "Les conteneurs sont éphémères et les pods sont mortels — une combinaison fatale pour les données si vous ne la planifiez pas. Kubernetes répond avec un modèle de stockage bâti sur la même philosophie déclarative que tout le reste : décrivez le stockage que vous voulez, et laissez le cluster le provisionner et le lier.",
      "Cette leçon couvre pourquoi les systèmes de fichiers des conteneurs ne suffisent pas, la danse PersistentVolume/PersistentVolumeClaim, les StorageClasses, les modes d'accès, et quel volume choisir quand.",
    ],
    learn: [
      {
        heading: "PV, PVC et le modèle de demande",
        body: [
          "Un PersistentVolume est un morceau de stockage du cluster — provisionné par un administrateur ou dynamiquement — qui attend dans le cluster d'être utilisé. Un PersistentVolumeClaim est la demande d'un pod : « il me faut 10Gi, en lecture-écriture, classe SSD ». Kubernetes lie un PV correspondant à la demande, et le pod monte le PVC, jamais le PV directement. L'indirection est délibérée : les développeurs demandent ce dont ils ont besoin, et la plateforme décide comment le fournir.",
          "Les StorageClasses rendent la magie dynamique. Définissez une classe décrivant un type de stockage — SSD rapide, disque rotatif bon marché — et les nouveaux PVC déclenchent un provisionnement automatique de PV à la demande, sans ticket à l'administrateur. C'est la même philosophie de libre-service que le reste de Kubernetes, appliquée aux disques.",
        ],
      },
      {
        heading: "Choisir le bon volume",
        body: [
          "Tout n'a pas besoin de persistance. Un volume emptyDir vit exactement aussi longtemps que son pod — parfait pour l'espace de travail temporaire et les caches, disparu quand le pod meurt. Tout ce qui doit survivre à une replanification reçoit un PVC : bases de données, téléversements de fichiers, tout ce que vous sauvegarderiez.",
          "Deux autres distinctions comptent. Les modes d'accès décrivent la montabilité : ReadWriteOnce signifie qu'un seul nœud le monte en lecture-écriture ; ReadWriteMany autorise de nombreux nœuds, mais seulement si le backend de stockage le prend en charge. Et le type de charge suit les données : les applications sans état tournent en Deployments avec des pods interchangeables, tandis que les bases de données et les files — tout ce qui exige une identité stable plus son propre stockage — appartiennent à un StatefulSet avec des PVC par pod. Ne stockez jamais les fichiers d'une base de données dans l'image ; les images sont en lecture seule, partagées, et le mauvais endroit pour tout ce qui doit être inscriptible ou durable.",
        ],
      },
      {
        heading: "StatefulSets, instantanés et sécurité des données",
        body: [
          "Pour les bases de données et autres charges avec état, un StatefulSet utilise `volumeClaimTemplates` pour donner à chaque réplica sa propre PersistentVolumeClaim (`data-db-0`, `data-db-1`), et la demande suit le nom stable du pod s'il est replanifié. Réduire l'échelle ne supprime pas ces demandes, donc les données sont toujours là quand vous remontez en charge.",
          "Vérifiez la politique de récupération (reclaim policy) de la StorageClass : `Delete` supprime le disque sous-jacent quand la demande est supprimée, et `Retain` le conserve pour une récupération manuelle. Pour les données de production, utilisez `Retain` ou assurez-vous que des sauvegardes existent. Les VolumeSnapshots (avec un pilote CSI qui les prend en charge) prennent des copies à un instant donné, et des outils comme Velero sauvegardent à la fois les objets Kubernetes et les données des volumes vers un stockage objet. Faire tourner une base de données de production dans Kubernetes est possible, mais un service de base de données géré est souvent plus simple.",
        ],
      },
    ],
    examples: [
      {
        title: "PersistentVolumeClaim",
        code: "apiVersion: v1\nkind: PersistentVolumeClaim\nmetadata: { name: data }\nspec:\n  accessModes: [ReadWriteOnce]\n  storageClassName: standard\n  resources: { requests: { storage: 10Gi } }\n---\n# spécification du pod\nvolumes: [{ name: data, persistentVolumeClaim: { claimName: data } }]\ncontainers: [{ name: db, image: postgres:16, volumeMounts: [{ name: data, mountPath: /var/lib/postgresql/data }] }]",
        explanation: "La demande réclame du stockage ; la StorageClass provisionne un volume dynamiquement. Les données survivent aux redémarrages et aux replanifications du pod.",
      },
    ],
    cheatSheet: [
      ["Stockage éphémère", "Les systèmes de fichiers des conteneurs/pods meurent avec le pod — planifiez-le"],
      ["PersistentVolume (PV)", "Ressource de stockage du cluster, provisionnée statiquement ou dynamiquement"],
      ["PersistentVolumeClaim (PVC)", "La demande de stockage d'un pod ; se lie à un PV correspondant"],
      ["StorageClass", "Permet le provisionnement dynamique de PV par PVC ; définit les niveaux de stockage"],
      ["emptyDir", "Espace temporaire de la durée de vie du pod ; supprimé avec le pod"],
      ["ReadWriteOnce", "Monté en lecture-écriture par un seul nœud (RWM exige un backend compatible)"],
      ["StatefulSet", "Identité stable + stockage par pod pour bases de données et files"],
      ["Jamais dans l'image", "Les fichiers de base de données exigent des PVC inscriptibles et durables — pas des couches d'image"],
    ],
    further_reading: [
      { title: "Volumes persistants", url: "https://kubernetes.io/docs/concepts/storage/persistent-volumes/" },
      { title: "Classes de stockage", url: "https://kubernetes.io/docs/concepts/storage/storage-classes/" },
      { title: "Volumes", url: "https://kubernetes.io/docs/concepts/storage/volumes/" },
    ],
  },
  "k8s-deployments": {
    overview: [
      "Livrer un logiciel signifiait autrefois des fenêtres d'arrêt et des doigts croisés. Kubernetes transforme le déploiement en routine : les nouveaux pods arrivent progressivement pendant que les anciens servent encore, les sondes de santé décident ce qui est vraiment prêt, et une mauvaise version revient en arrière avec une seule commande.",
      "Cette leçon couvre les mises à jour progressives, les trois sondes, la mise à l'échelle automatique, et les demandes et limites de ressources qui gardent un cluster équitable et stable.",
    ],
    learn: [
      {
        heading: "Mises à jour progressives : livrer sans s'arrêter",
        body: [
          "La stratégie par défaut d'un Deployment remplace les pods progressivement : les nouveaux montent, les anciens se drainent, et le Service continue de router vers les pods sains tout du long. Les utilisateurs ne remarquent rien. Si la nouvelle version se comporte mal, `kubectl rollout undo` rembobine vers la révision précédente — les Deployments conservent cet historique précisément pour qu'un mauvais déploiement du vendredi soit une récupération en une commande, pas un incident.",
          "`kubectl rollout status` vous dit si le déploiement s'est réellement terminé, ce qui en fait la porte naturelle dans un pipeline CI/CD : ne déclarez pas victoire avant que chaque nouveau pod soit prêt. Les mises à jour progressives sont le défaut parce qu'elles encodent le bon compromis — avancer avec un filet de sécurité — mais la machinerie ne fonctionne que si le cluster peut distinguer le sain du malsain, et c'est à cela que servent les sondes.",
        ],
      },
      {
        heading: "Sondes, mise à l'échelle automatique et parts équitables",
        body: [
          "Trois sondes, trois questions. Liveness : « ce conteneur est-il encore vivant ? » — un échec le redémarre. Readiness : « devrait-il déjà recevoir du trafic ? » — un pod pas prêt est discrètement retiré des endpoints du Service jusqu'à ce qu'il le soit. Startup : « ce démarreur lent a-t-il fini de démarrer ? » — elle retient la sonde liveness pendant les longues initialisations pour que les conteneurs sains mais lents ne soient pas tués pour être délibérés.",
          "La mise à l'échelle et l'équité complètent le tableau. Le Horizontal Pod Autoscaler ajuste le nombre de réplicas à partir de métriques comme le CPU — mais il lui faut metrics-server en cours d'exécution pour voir quoi que ce soit. Et les demandes (requests) contre limites (limits) sont le contrat d'équité : les demandes guident le placement du planificateur, les limites plafonnent ce qu'un pod peut consommer. Un conteneur qui dépasse sa limite de mémoire est tué par OOM ; la surconsommation de CPU est bridée à la place. Définissez les deux, toujours — des pods sans bornes laissent une charge affamer le nœud et tout le monde dessus.",
        ],
      },
      {
        heading: "Régler les déploiements et protéger la disponibilité",
        body: [
          "La mise à jour progressive d'un Deployment est contrôlée par `maxSurge` (combien de pods supplémentaires peuvent être créés au-delà du nombre désiré) et `maxUnavailable` (combien peuvent manquer). `maxSurge: 1, maxUnavailable: 0` ajoute un nouveau pod avant d'en retirer un ancien, maintenant la pleine capacité au prix de ressources supplémentaires. `minReadySeconds` fait attendre Kubernetes jusqu'à ce qu'un nouveau pod ait été prêt un moment avant de continuer, ce qui attrape les pods qui plantent peu après le démarrage.",
          "Un PodDisruptionBudget protège la disponibilité pendant les perturbations volontaires comme les drainages de nœuds : `minAvailable: 2` empêche un drainage d'évincer des pods s'il en resterait moins de deux. Pour les versions plus risquées, les stratégies canary et blue-green envoient d'abord une petite part du trafic vers la nouvelle version ; des outils comme Argo Rollouts ou un maillage de services les automatisent avec retour en arrière automatique en cas d'erreurs.",
        ],
      },
    ],
    examples: [
      {
        title: "Déployer et revenir en arrière",
        code: "$ kubectl set image deploy/web web=nginx:1.27.1\n$ kubectl rollout status deploy/web\nWaiting for deployment \"web\" rollout to finish: 1 of 3 updated replicas are available...\n$ kubectl rollout history deploy/web\n$ kubectl rollout undo deploy/web          # retour au ReplicaSet précédent",
        explanation: "Les mises à jour progressives remplacent les pods graduellement, conditionnées par les sondes readiness ; une mauvaise version peut être annulée en une commande.",
      },
    ],
    cheatSheet: [
      ["Mise à jour progressive", "Remplacement graduel des pods ; l'application reste disponible tout du long"],
      ["kubectl rollout undo", "Retour en arrière en une commande vers la révision précédente"],
      ["kubectl rollout status", "Le déploiement est-il terminé ? Conditionnez les pipelines CD dessus"],
      ["Sonde liveness", "Malsain → le conteneur est redémarré"],
      ["Sonde readiness", "Pas prêt → retiré des endpoints du Service (pas de trafic)"],
      ["Sonde startup", "Retarde les contrôles liveness pour les conteneurs lents à démarrer"],
      ["HPA", "Met les réplicas à l'échelle automatiquement sur métriques (exige metrics-server)"],
      ["Demandes / limites", "Les demandes guident la planification ; les limites plafonnent l'usage (tué par OOM en cas de dépassement mémoire)"],
    ],
    further_reading: [
      { title: "Deployments", url: "https://kubernetes.io/docs/concepts/workloads/controllers/deployment/" },
      { title: "ReplicaSets", url: "https://kubernetes.io/docs/concepts/workloads/controllers/replicaset/" },
      { title: "StatefulSets", url: "https://kubernetes.io/docs/concepts/workloads/controllers/statefulset/" },
    ],
  },
  "k8s-operations": {
    overview: [
      "Les Deployments couvrent le cas courant, mais les vrais clusters exécutent des charges plus étranges : des bases de données qui exigent des noms stables, des agents qui doivent tourner sur chaque nœud, des travaux par lots qui doivent tourner une fois et s'arrêter. Bien exploiter Kubernetes signifie connaître tout le zoo des charges — et avoir une routine de débogage calme pour quand les choses tournent mal, parce qu'elles tourneront mal.",
      "Cette leçon couvre les StatefulSets, DaemonSets et Jobs, le manuel de débogage, la maintenance des nœuds, et la boucle de contrôleur qui relie tout le système.",
    ],
    learn: [
      {
        heading: "Au-delà des Deployments : le zoo des charges",
        body: [
          "Tournez-vous vers un StatefulSet quand les pods exigent une identité : bases de données, files, tout ce où « réplica 3 » doit être le même réplica 3 après un redémarrage, chacun avec son propre nom stable (app-0, app-1) et son propre PVC. Un DaemonSet résout le problème opposé — une copie d'un pod sur chaque nœud (ou un sous-ensemble choisi) — ce qui est exactement ce que veulent les agents de nœud : collecteurs de journaux, démons de surveillance, plugins CNI. Et un Job exécute des pods jusqu'à achèvement pour le travail par lots, sortant quand c'est fait ; un CronJob planifie les Jobs comme cron planifie les scripts.",
          "Bien choisir compte parce que chaque contrôleur encode des promesses différentes. Les Deployments promettent des réplicas interchangeables ; les StatefulSets promettent une identité stable ; les DaemonSets promettent une couverture par nœud ; les Jobs promettent l'achèvement. Faites correspondre la promesse à la charge et le cluster fait le reste.",
        ],
      },
      {
        heading: "Déboguer comme un opérateur",
        body: [
          "Quand un pod se comporte mal, suivez la routine dans l'ordre. `kubectl logs` d'abord — qu'a dit l'application avant de mourir ? `kubectl describe pod` ensuite — la section des événements révèle les échecs de planification, les erreurs de récupération d'image et les échecs de sondes que les journaux ne montrent jamais. `kubectl exec -it` vous fait entrer dans un pod en cours d'exécution pour inspecter de l'intérieur, et `kubectl get events` donne la vue de tout le cluster : évictions, planifications échouées, le bulletin météo de tout le système.",
          "Apprenez à reconnaître CrashLoopBackOff : un pod qui plante et redémarre avec des délais croissants entre les tentatives — presque toujours un problème d'application (mauvaise configuration, dépendance manquante), diagnostiqué via logs et describe. Pour la maintenance d'un nœud, cordon marque un nœud comme non planifiable et drain évince ses pods pour qu'ils se replanifient ailleurs — la façon gracieuse d'arrêter une machine. En dessous de tout cela tourne la même boucle que suit chaque contrôleur : observer l'état réel, comparer à l'état désiré, agir pour réconcilier, pour toujours. Cette boucle, c'est Kubernetes.",
        ],
      },
      {
        heading: "Observabilité pour les clusters",
        body: [
          "`kubectl top pods` et `kubectl top nodes` montrent l'utilisation actuelle du CPU et de la mémoire, à condition que metrics-server soit installé. Pour l'historique et les alertes, la plupart des clusters exécutent Prometheus pour collecter les métriques du kubelet, de kube-state-metrics et des applications, avec des tableaux de bord Grafana et des règles d'alerte pour des symptômes comme les pods qui redémarrent, les nœuds pas prêts, les volumes persistants qui se remplissent et les Deployments avec des réplicas indisponibles.",
          "Les journaux des conteneurs disparaissent quand un pod est supprimé, donc expédiez-les hors du nœud avec un agent comme Fluent Bit tournant en DaemonSet. `kubectl get events --sort-by=.lastTimestamp` donne une chronologie rapide de ce que le cluster a fait. Pour un conteneur planté, `kubectl logs <pod> --previous` montre la sortie de la dernière exécution échouée, et `kubectl debug` attache un conteneur de débogage éphémère à un pod en cours d'exécution.",
        ],
      },
    ],
    examples: [
      {
        title: "Drainer un nœud pour maintenance",
        code: "$ kubectl cordon work-1                 # aucun nouveau pod planifié ici\n$ kubectl drain work-1 --ignore-daemonsets --delete-emptydir-data\n# ...correctif et redémarrage...\n$ kubectl uncordon work-1",
        explanation: "Drain évince les pods pour que les contrôleurs les recréent ailleurs, en respectant les PodDisruptionBudgets pour que le service reste debout.",
      },
    ],
    cheatSheet: [
      ["StatefulSet", "Identité stable + PVC par pod pour bases de données et files"],
      ["DaemonSet", "Un pod par nœud ; pour les agents : journalisation, surveillance, CNI"],
      ["Job / CronJob", "Travail par lots jusqu'à achèvement ; CronJob le planifie"],
      ["kubectl logs / describe", "Erreurs d'application d'abord, puis événements : planification, récupérations, sondes"],
      ["kubectl exec -it", "Shell dans un pod en cours d'exécution pour inspection en direct"],
      ["CrashLoopBackOff", "Plantages-redémarrages répétés avec attente croissante ; vérifiez logs/describe"],
      ["cordon / drain", "Marquer non planifiable / évincer les pods ; maintenance gracieuse du nœud"],
      ["Boucle de contrôleur", "Observer → comparer → réconcilier, pour toujours ; comment K8s s'auto-répare"],
    ],
    further_reading: [
      { title: "Déboguer un cluster", url: "https://kubernetes.io/docs/tasks/debug/debug-cluster/" },
      { title: "Administration du cluster", url: "https://kubernetes.io/docs/concepts/cluster-administration/" },
      { title: "Référence kubectl", url: "https://kubernetes.io/docs/reference/kubectl/" },
    ],
  },
  "k8s-security": {
    overview: [
      "Un cluster Kubernetes par défaut est permissif : n'importe quel pod peut parler à n'importe quel pod, le compte de service par défaut a souvent plus de droits qu'il ne lui en faut, et les Secrets sont simplement encodés, pas chiffrés. La sécurité de production n'est pas une fonction que vous activez — c'est une série de choix délibérés, chacun fermant une porte que les réglages par défaut ont laissée ouverte.",
      "Cette leçon couvre RBAC, les comptes de service, les politiques réseau, le durcissement des pods, et la sécurité de la chaîne d'approvisionnement : les cinq portes, et comment les fermer.",
    ],
    learn: [
      {
        heading: "RBAC : qui peut faire quoi",
        body: [
          "Le contrôle d'accès basé sur les rôles (Role-Based Access Control) répond à la question la plus importante du cluster : quelles identités peuvent effectuer quelles actions sur quelles ressources. Les Roles (par espace de noms) et ClusterRoles (à l'échelle du cluster) accordent des verbes — get, list, create, delete — et les RoleBindings les attachent aux utilisateurs, groupes ou comptes de service. Chaque pod reçoit une identité ServiceAccount pour parler au serveur d'API, et la discipline est toujours le moindre privilège : chaque charge reçoit son propre compte de service minimal, parce qu'un pod compromis avec cluster-admin est un cluster compromis.",
          "Le compte de service par défaut mérite la suspicion, pas la confiance. Il existe dans chaque espace de noms, et dans de nombreuses configurations il porte des droits plus larges que ce dont une seule charge a besoin. Remplacez-le par charge, délimitez-le étroitement, et auditez les liaisons comme vous auditeriez des règles de pare-feu — parce que c'est ce qu'elles sont.",
        ],
      },
      {
        heading: "Durcir les pods, les réseaux et la chaîne d'approvisionnement",
        body: [
          "Commencez par le pod. Tournez en non-root (runAsNonRoot avec un runAsUser non nul), ne définissez jamais privileged: true — cela accorde un accès quasi-hôte et les Pod Security Standards l'interdisent dans les profils restreints — et abandonnez les capacités Linux inutiles. Appliquez ces standards par espace de noms via le contrôle d'admission pour que le durcissement soit imposé, pas suggéré. Segmentez ensuite le réseau : une NetworkPolicy peut restreindre quels pods et espaces de noms peuvent se parler, mais souvenez-vous que le défaut est tout autoriser jusqu'à ce qu'une politique sélectionne un pod — la première politique que vous écrivez est celle qui commence à appliquer.",
          "Enfin, gardez la chaîne d'approvisionnement. Analysez les images à la recherche de CVE, épinglez les digests pour que « la même étiquette » ne puisse pas devenir silencieusement un logiciel différent, et exigez des politiques d'admission qui bloquent les images non signées ou non analysées. Les secrets atteignent les pods via l'objet Secret — avec chiffrement etcd au repos et RBAC gardant l'accès — ou mieux, depuis un gestionnaire de secrets externe ; ils ne sont jamais cuits dans les images ni commités dans les dépôts. Les quotas et LimitRanges par espace de noms plafonnent ce que chaque locataire peut consommer, parce que la disponibilité est aussi une propriété de sécurité.",
        ],
      },
      {
        heading: "Sécuriser le cluster lui-même",
        body: [
          "Protégez le plan de contrôle : gardez le serveur d'API privé ou restreint aux réseaux connus, authentifiez les utilisateurs via un fournisseur d'identité (OIDC) plutôt que des certificats partagés, activez la journalisation d'audit, et chiffrez les Secrets au repos dans etcd, idéalement avec un fournisseur KMS. Gardez Kubernetes et les images de nœuds à jour ; les versions mineures reçoivent des correctifs en amont pendant environ 14 mois.",
          "Limitez ce que les charges peuvent atteindre. Désactivez le montage automatique du jeton de compte de service pour les pods qui n'appellent pas l'API (`automountServiceAccountToken: false`), et ne liez jamais `cluster-admin` aux comptes d'application. Les politiques d'admission, via ValidatingAdmissionPolicy, Kyverno ou OPA Gatekeeper, peuvent bloquer les pods privilégiés, les images de registres non fiables et les limites de ressources manquantes. Le CIS Kubernetes Benchmark, vérifié avec kube-bench, donne une liste de contrôle complète.",
        ],
      },
    ],
    examples: [
      {
        title: "RBAC au moindre privilège et un pod restreint",
        code: "kind: Role\nmetadata: { name: read-pods, namespace: shop }\nrules:\n- apiGroups: [\"\"]\n  resources: [\"pods\", \"pods/log\"]\n  verbs: [\"get\", \"list\"]\n---\n# étiquette d'espace de noms pour Pod Security Admission\npod-security.kubernetes.io/enforce: restricted\n# les conteneurs doivent alors tourner en non-root, abandonner TOUTES les capacités, pas d'escalade de privilèges",
        explanation: "Les Roles n'accordent que les verbes nécessaires dans un espace de noms ; le Pod Security Standard restreint bloque les réglages de pod risqués à l'admission.",
      },
    ],
    cheatSheet: [
      ["RBAC", "Roles/ClusterRoles accordent des verbes ; les liaisons les attachent aux identités"],
      ["ServiceAccount", "Identité du pod pour le serveur d'API ; délimitez chaque charge au minimum"],
      ["NetworkPolicy", "Restreint le trafic pod-à-pod/espace de noms ; le défaut est tout autoriser"],
      ["runAsNonRoot", "Durcissement securityContext ; ne tournez jamais en root sans raison"],
      ["privileged: true", "Accès quasi-hôte ; interdit par les Pod Security Standards restreints"],
      ["Pod Security Standards", "Défauts d'admission imposés : non-root, pas d'escalade, capacités abandonnées"],
      ["Analyse d'images + digests", "Bloquer les images vulnérables/falsifiées ; les politiques d'admission l'imposent"],
      ["Secrets", "Via objets Secret (chiffrement etcd + RBAC) ou gestionnaires externes ; jamais dans les images"],
    ],
    further_reading: [
      { title: "Bonnes pratiques RBAC", url: "https://kubernetes.io/docs/concepts/security/rbac-good-practices/" },
      { title: "Pod Security Standards", url: "https://kubernetes.io/docs/concepts/security/pod-security-standards/" },
      { title: "ServiceAccounts", url: "https://kubernetes.io/docs/concepts/security/service-accounts/" },
    ],
  },
};
