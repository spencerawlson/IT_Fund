// Traduction fr-FR (français de France, registre « vous ») des leçons
// Docker (8/8 : docker-basics … docker-ops en ordre de leçons,
// complétée le 2026-12-23) — source d'auteur uniquement, lue par
// scripts/export-content.mjs. Ne jamais importer depuis le code de
// l'application : les corps premium traduits passent par l'API de
// contenu avec droit d'accès, comme l'anglais. Structure strictement
// parallèle à ../docker.js — le test de parité
// src/i18n/lessonI18n.test.js le vérifie. Les commandes, le code et
// les acronymes restent en anglais ; les commentaires et libellés
// sont traduits.

/** @type {Record<string, import('../../schema').LessonContent>} */
export default {
  "docker-basics": {
    overview: [
      "Avant les conteneurs, livrer un logiciel revenait à livrer un espoir : cela fonctionnait sur l'ordinateur portable du développeur, et tout le monde croisait les doigts pour que cela fonctionne en production. Un conteneur met fin à ce pari en regroupant l'application avec tout ce dont elle a besoin — code, environnement d'exécution, bibliothèques — dans une seule unité portable qui se comporte de façon identique partout où elle s'exécute.",
      "Cette leçon couvre ce que sont réellement les conteneurs, en quoi ils diffèrent des machines virtuelles, et le modèle image/conteneur au cœur de Docker : un modèle en lecture seule, et les instances exécutables créées à partir de lui.",
    ],
    learn: [
      {
        heading: "Des conteneurs, pas des machines virtuelles",
        body: [
          "Une machine virtuelle virtualise le matériel : chacune transporte un système d'exploitation invité complet, son propre noyau, sa propre empreinte mémoire — lourde, lente à démarrer, coûteuse à faire tourner en nombre. Un conteneur virtualise plutôt le système d'exploitation. Les conteneurs sont des processus isolés sur l'hôte, séparés par les espaces de noms Linux et limités en ressources par les cgroups, tous partageant le noyau de l'hôte. Le résultat démarre en millisecondes et sirote la mémoire là où une VM la dévore.",
          "Cette légèreté est tout l'intérêt. Comme les conteneurs partagent le noyau, vous pouvez en faire tourner des dizaines sur un hôte qui peinerait avec une poignée de VM. Et comme chaque conteneur transporte ses propres dépendances, l'application qui a passé les tests sur un ordinateur portable est, octet pour octet, le même artefact que celui livré en production. « Ça marche sur ma machine » cesse d'être une blague et devient une garantie.",
        ],
      },
      {
        heading: "Images et conteneurs : modèle et instance",
        body: [
          "Une image Docker est un modèle en lecture seule — une pile de couches de système de fichiers plus des métadonnées décrivant comment les exécuter. Rien dans une image ne change à l'exécution ; c'est la recette, figée. Un conteneur est une instance exécutable d'une image : Docker ajoute une fine couche inscriptible par-dessus et démarre le processus défini dans ses propres espaces de noms isolés.",
          "Une image peut engendrer de nombreux conteneurs, chacun indépendant. Exécutez `docker run nginx` et Docker récupère l'image si elle n'est pas locale, crée le conteneur et le démarre — cette seule commande est toute l'histoire du déploiement pour les cas simples. `docker ps` montre ce qui tourne ; `docker images` montre les modèles en attente sur le disque. Le moteur lui-même comporte deux parties : le démon dockerd qui fait le travail, et la CLI qui lui parle via une API.",
        ],
      },
      {
        heading: "Comment les conteneurs sont isolés",
        body: [
          "Un conteneur est un processus Linux ordinaire avec des vues restreintes du système. Les espaces de noms lui donnent ses propres identifiants de processus, interfaces réseau, points de montage et nom d'hôte, de sorte qu'il ne voit que ses propres processus et fichiers. Les groupes de contrôle (cgroups) limitent la quantité de CPU, de mémoire et d'E/S qu'il peut utiliser. Comme les conteneurs partagent le noyau de l'hôte, ils démarrent en millisecondes et utilisent peu de mémoire, mais ils ne sont pas aussi fortement isolés que les machines virtuelles.",
          "Ce noyau partagé compte pour la sécurité et la portabilité. Une vulnérabilité du noyau peut permettre à un processus de s'échapper de son conteneur, et les conteneurs Linux ont besoin d'un noyau Linux : Docker Desktop sous Windows et macOS les exécute dans une VM Linux légère. Quand une forte isolation entre locataires est requise, utilisez des VM, ou des environnements d'exécution en bac à sable comme gVisor ou Kata Containers.",
        ],
      },
    ],
    examples: [
      {
        title: "Image contre conteneur",
        code: "$ docker pull nginx:1.27            # télécharger une image (modèle en lecture seule)\n$ docker run -d --name web -p 8080:80 nginx:1.27   # démarrer un conteneur à partir d'elle\n$ docker ps\nCONTAINER ID  IMAGE       STATUS        PORTS                  NAMES\n3f1c2a...     nginx:1.27  Up 5 seconds  0.0.0.0:8080->80/tcp   web\n$ docker stop web && docker rm web",
        explanation: "Une image peut démarrer de nombreux conteneurs. Supprimer un conteneur efface sa couche inscriptible, pas l'image.",
      },
    ],
    cheatSheet: [
      ["Conteneur", "Processus isolé partageant le noyau de l'hôte — léger, rapide à démarrer"],
      ["Machine virtuelle", "Système invité complet sur matériel virtualisé — plus lourde, plus lente à démarrer"],
      ["Image", "Modèle en lecture seule de couches ; un conteneur est son instance exécutable"],
      ["docker run <image>", "Crée et démarre un conteneur (récupère d'abord l'image si elle manque)"],
      ["docker ps", "Liste les conteneurs en cours d'exécution (-a inclut les arrêtés)"],
      ["docker images", "Liste les images locales avec dépôt, étiquette, id et taille"],
      ["Docker Engine", "Le démon dockerd plus la CLI qui le pilote"],
      ["Espaces de noms / cgroups", "La machinerie Linux derrière l'isolation et les limites de ressources"],
    ],
    further_reading: [
      { title: "Docker Get Started", url: "https://docs.docker.com/get-started/" },
      { title: "Vue d'ensemble de Docker Engine", url: "https://docs.docker.com/engine/" },
      { title: "Référence CLI Docker", url: "https://docs.docker.com/reference/cli/docker/" },
    ],
  },
  "docker-images": {
    overview: [
      "Chaque image Docker commence sa vie comme un fichier texte. Le Dockerfile est une recette — une courte liste d'instructions que Docker exécute de haut en bas, chacune ajoutant une couche à l'image. Apprenez à écrire un bon Dockerfile et vous contrôlez tout de la façon dont votre application est construite, mise en cache et livrée.",
      "Cette leçon parcourt les instructions essentielles, comment la mise en cache des couches rend les constructions rapides, et les petites disciplines — ordre, .dockerignore, WORKDIR — qui séparent un Dockerfile qui fonctionne d'un Dockerfile qui fonctionne bien.",
    ],
    learn: [
      {
        heading: "Le Dockerfile : une recette en couches",
        body: [
          "Il commence, presque toujours, par FROM : l'image de base sur laquelle tout le reste se construit — un environnement d'exécution de langage, un Linux minimal, ce dont votre application a besoin. Ensuite, chaque instruction ajoute une couche : RUN exécute une commande pendant la construction (installer des paquets, compiler du code), COPY déplace des fichiers du contexte de construction dans l'image, et le couple ENTRYPOINT et CMD définit ce qui s'exécute réellement quand un conteneur démarre — ENTRYPOINT nomme l'exécutable, CMD fournit ses arguments par défaut.",
          "Deux instructions méritent une attention particulière parce que les débutants les lisent mal. EXPOSE documente le port sur lequel le conteneur écoute, mais ce ne sont que des métadonnées — cela n'ouvre rien et ne publie rien ; vous devez toujours mapper le port à l'exécution avec -p. Et WORKDIR définit le répertoire de travail pour tout ce qui suit, en créant le répertoire si besoin, de sorte que vos étapes COPY et RUN atterrissent quelque part de sensé au lieu de la racine du système de fichiers.",
        ],
      },
      {
        heading: "Mise en cache des couches : construire vite en construisant intelligemment",
        body: [
          "Docker met en cache le résultat de chaque couche. Reconstruisez, et toute instruction dont les entrées n'ont pas changé est sautée — c'est pourquoi l'ordre des instructions compte énormément. Placez d'abord les étapes qui changent rarement et en dernier celles qui changent constamment : COPY le manifeste de dépendances et installez avant de copier le source, de sorte qu'un changement de code d'une ligne ne déclenche pas une réinstallation complète des dépendances.",
          "Deux autres habitudes complètent le tableau. Un fichier .dockerignore garde .git, node_modules et les autres volumes sans rapport avec la construction hors du contexte de construction, de sorte que moins de données traversent vers le démon et que les images restent minces. Et souvenez-vous que chaque RUN crée une couche — le cache est votre ami pendant le développement, mais un historique de couches boursouflé est votre ennemi en production, un thème que la leçon d'optimisation pousse plus loin.",
        ],
      },
      {
        heading: "Écrire un bon Dockerfile",
        body: [
          "Épinglez l'image de base à une version précise, comme `python:3.12-slim`, plutôt que `latest`, pour que les constructions soient reproductibles. Ajoutez un fichier `.dockerignore` listant `.git`, `node_modules`, les données de test et les secrets, pour qu'ils ne soient jamais envoyés à la construction ni copiés dans l'image. Combinez les commandes liées dans un seul `RUN` et nettoyez dans la même étape, par exemple `apt-get update && apt-get install -y --no-install-recommends curl && rm -rf /var/lib/apt/lists/*`, parce que les fichiers supprimés dans une couche ultérieure prennent toujours de la place dans une couche antérieure.",
          "Connaissez la différence entre `CMD` et `ENTRYPOINT` : `ENTRYPOINT` définit l'exécutable et `CMD` fournit les arguments par défaut que `docker run` peut remplacer. Utilisez la forme exec (`[\"python\", \"app.py\"]`) pour que le processus reçoive les signaux et s'arrête proprement. Ne passez jamais de secrets avec `ARG` ou `ENV`, visibles dans l'historique de l'image ; utilisez plutôt les montages de secrets BuildKit (`RUN --mount=type=secret`).",
        ],
      },
    ],
    examples: [
      {
        title: "Un Dockerfile favorable au cache",
        code: "FROM python:3.12-slim\nWORKDIR /app\nCOPY requirements.txt .\nRUN pip install --no-cache-dir -r requirements.txt   # en cache jusqu'au changement des exigences\nCOPY . .                                            # les changements de code ne reconstruisent qu'à partir d'ici\nUSER 1000\nCMD [\"python\", \"app.py\"]",
        explanation: "Copiez le fichier de dépendances et installez avant de copier le code source, pour que modifier le code ne réinstalle pas chaque paquet.",
      },
    ],
    cheatSheet: [
      ["FROM", "Définit l'image de base ; (presque) toujours la première instruction"],
      ["RUN", "Exécute une commande pendant la construction ; chacune ajoute une couche"],
      ["COPY", "Ajoute des fichiers du contexte de construction dans l'image"],
      ["CMD / ENTRYPOINT", "Commande par défaut / exécutable lancé au démarrage du conteneur"],
      ["EXPOSE", "Documente le port d'écoute (métadonnées seulement — ne le publie pas)"],
      ["WORKDIR", "Définit le répertoire de travail pour les instructions suivantes et le conteneur"],
      [".dockerignore", "Exclut des fichiers du contexte de construction pour des constructions plus rapides et plus petites"],
      ["Cache de couches", "Les étapes inchangées sont sautées à la reconstruction — ordonnez les peu changeantes d'abord"],
    ],
    further_reading: [
      { title: "Référence Dockerfile", url: "https://docs.docker.com/build/concepts/dockerfile/" },
      { title: "Couches d'image", url: "https://docs.docker.com/build/concepts/layers/" },
      { title: "docker image — référence CLI", url: "https://docs.docker.com/reference/cli/docker/image/" },
    ],
  },
  "docker-run": {
    overview: [
      "Construire l'image est la moitié du métier ; bien l'exécuter est l'autre moitié. La commande `docker run` semble simple, mais ses options sont le volant de tout ce qu'un conteneur fait : où il tourne, comment on l'atteint, ce qu'il peut voir, et ce qui se passe quand il s'arrête.",
      "Cette leçon couvre les options que vous utiliserez quotidiennement, comment entrer dans un conteneur en cours d'exécution, lire ses journaux et gérer son cycle de vie — plus la vérité sur les conteneurs qui surprend tout le monde exactement une fois.",
    ],
    learn: [
      {
        heading: "Les options qui comptent",
        body: [
          "La plupart des conteneurs tournent détachés avec -d, en arrière-plan, plutôt que de retenir votre terminal. Les ports sont publiés avec -p 8080:80 — port de l'hôte d'abord, port du conteneur ensuite — c'est ainsi que le monde extérieur entre. Donnez au conteneur un nom avec --name web pour pouvoir l'adresser par quelque chose de plus convivial qu'un id hexadécimal, passez la configuration avec -e KEY=value, et ajoutez --rm pour les exécutions jetables afin que le conteneur se nettoie lui-même à la sortie au lieu de joncher votre système.",
          "Pour le travail interactif, -it combine -i (garder stdin ouvert) et -t (allouer un terminal) : `docker run -it ubuntu bash` vous dépose dans un shell à l'intérieur d'un conteneur Ubuntu frais, parfait pour explorer une image. Ces options se composent librement — `-d -p 8080:80 --name web --rm -e MODE=prod` est une invocation parfaitement ordinaire, presque de production.",
        ],
      },
      {
        heading: "À l'intérieur, autour et après",
        body: [
          "Un conteneur en cours d'exécution n'est pas une boîte noire. `docker exec -it <container> sh` démarre un nouveau shell à l'intérieur du conteneur existant — exec tourne à côté du processus principal, il ne le remplace pas. `docker logs` (avec -f pour suivre) montre ce que le processus principal a affiché, là où commence chaque session de débogage. Et `docker stop` suivi de `docker rm` termine le cycle de vie ; `docker rm -f` fait les deux d'un coup.",
          "Voici la vérité qui surprend tout le monde une fois : tout ce qui est écrit à l'intérieur du conteneur — hors d'un volume — meurt avec lui. La couche inscriptible du conteneur est supprimée lors du retrait, par conception. Les conteneurs sont éphémères ; ce sont du bétail, pas des animaux de compagnie. Si les données comptent, elles appartiennent à un volume, exactement là où commence la leçon suivante.",
        ],
      },
      {
        heading: "Cycle de vie et nettoyage des conteneurs",
        body: [
          "Un conteneur passe par les états créé, en cours d'exécution, en pause, arrêté et supprimé. `docker stop` envoie SIGTERM et, après un délai de grâce (10 secondes par défaut), SIGKILL, de sorte que les applications devraient gérer SIGTERM et s'arrêter proprement. `docker kill` envoie SIGKILL immédiatement. Un conteneur arrêté garde sa couche inscriptible jusqu'à ce que vous le supprimiez, raison pour laquelle `docker ps -a` montre souvent une longue liste de conteneurs sortis.",
          "Nettoyez régulièrement : `docker container prune` supprime les conteneurs arrêtés, `docker image prune` supprime les images pendantes, et `docker system df` montre combien d'espace les images, conteneurs, volumes et le cache de construction utilisent. `docker system prune -a --volumes` supprime tout ce qui est inutilisé, y compris les volumes, alors lisez son avertissement avant de l'exécuter sur une machine avec des données dont vous avez besoin.",
        ],
      },
    ],
    examples: [
      {
        title: "Options d'exécution courantes",
        code: "docker run -d \\\n  --name api \\\n  -p 127.0.0.1:8000:8000 \\\n  -e DATABASE_URL=postgres://db:5432/app \\\n  --restart unless-stopped \\\n  --memory 512m --cpus 1 \\\n  myorg/api:1.4.2",
        explanation: "Lier à 127.0.0.1 garde le port hors de l'interface publique ; les limites empêchent un conteneur d'affamer l'hôte ; épinglez une étiquette d'image plutôt que latest.",
      },
    ],
    cheatSheet: [
      ["-d", "Détaché : exécuter le conteneur en arrière-plan"],
      ["-p 8080:80", "Publier : mapper le port 8080 de l'hôte au port 80 du conteneur"],
      ["--rm", "Supprimer le conteneur automatiquement à sa sortie"],
      ["-e KEY=value", "Définir une variable d'environnement (--env-file pour plusieurs)"],
      ["--name web", "Nom convivial au lieu d'un id de conteneur"],
      ["-it", "Terminal interactif : -i garde stdin ouvert, -t alloue un TTY"],
      ["docker exec -it <c> sh", "Ouvrir un shell à l'intérieur d'un conteneur en cours d'exécution"],
      ["docker logs [-f]", "Lire (et suivre) les journaux du conteneur"],
      ["docker stop / rm", "Arrêter, puis supprimer ; docker rm -f fait les deux"],
    ],
    further_reading: [
      { title: "docker run — référence CLI", url: "https://docs.docker.com/reference/cli/docker/container/run/" },
      { title: "docker container — référence CLI", url: "https://docs.docker.com/reference/cli/docker/container/" },
      { title: "Référence CLI Docker", url: "https://docs.docker.com/reference/cli/docker/" },
    ],
  },
  "docker-data-net": {
    overview: [
      "Deux problèmes apparaissent dès que les conteneurs deviennent sérieux : les données doivent survivre au conteneur qui les a créées, et les conteneurs doivent se parler. Docker répond au premier avec les volumes et au second avec les réseaux — et les deux ont une subtilité de plus que les débutants ne l'attendent.",
      "Cette leçon couvre le stockage persistant, la distinction volume/montage bind, le réseau des conteneurs de bridge à none, et la règle d'or des secrets.",
    ],
    learn: [
      {
        heading: "Volumes : des données qui survivent",
        body: [
          "Un volume est un stockage géré par Docker qui vit indépendamment de tout conteneur. Montez un volume nommé avec -v myvol:/data et Docker le crée si besoin ; supprimez chaque conteneur et les données restent, prêtes pour le suivant. C'est le domicile correct pour les bases de données, les téléversements, tout ce que vous pleureriez de perdre. Écrire dans la couche propre du conteneur à la place est l'erreur classique du débutant — rapide, facile, et parti dès que le conteneur est supprimé.",
          "Les montages bind sont le frère : ils mappent un chemin précis de l'hôte dans le conteneur, ce qui les rend parfaits pour le développement — montez votre arborescence source et modifiez en direct pendant que le conteneur exécute votre code. La règle empirique : volumes pour les données de production que Docker gère, montages bind pour les fichiers que vous modifiez sur l'hôte. Et ne cuisez jamais de secrets dans l'image ni dans le Dockerfile ; la configuration arrive à l'exécution via les variables d'environnement, des fichiers montés, ou un gestionnaire de secrets.",
        ],
      },
      {
        heading: "Réseaux : des conteneurs qui se parlent",
        body: [
          "Le réseau bridge par défaut donne aux conteneurs un sous-réseau privé où ils peuvent s'atteindre — et sur un bridge défini par l'utilisateur, ils le font par nom, grâce au DNS intégré de Docker. Votre conteneur web se connecte simplement à « db », sans adresses IP mémorisées. Cette résolution de noms est la raison de préférer les réseaux définis par l'utilisateur au bridge par défaut pour tout ce qui est réel.",
          "Deux modes spéciaux complètent le tableau. `--network host` partage carrément la pile réseau de l'hôte — aucun mappage de port nécessaire, légèrement plus rapide, mais le conteneur abandonne l'isolation réseau (et il se comporte différemment sur les hôtes non-Linux). `--network none` est l'opposé : aucun réseau du tout, pour les charges non fiables ou entièrement hors ligne. La plupart du temps, cependant, vous vivrez sur un réseau bridge et laisserez le DNS faire le travail.",
        ],
      },
      {
        heading: "Sauvegarder les volumes et publier les ports en sécurité",
        body: [
          "Les volumes vivent hors du conteneur, ils ont donc besoin de leurs propres sauvegardes. Une méthode courante monte le volume dans un conteneur temporaire et l'archive : `docker run --rm -v pgdata:/data -v \"$PWD\":/backup alpine tar czf /backup/pgdata.tgz -C /data .`. Pour les bases de données, préférez l'outil de dump propre à la base (`pg_dump`, `mysqldump`) pour que la sauvegarde soit cohérente plutôt qu'une copie de fichiers en cours d'écriture.",
          "Publier un port avec `-p 8080:80` se lie à chaque interface de l'hôte par défaut, rendant le service accessible depuis le réseau. Liez à `127.0.0.1:8080:80` pour les services que seul l'hôte devrait atteindre. Notez aussi que Docker écrit ses propres règles iptables pour les ports publiés, qui peuvent contourner les règles du pare-feu de l'hôte comme ufw ; vérifiez ce qui est réellement exposé avec `ss -tlnp` et un balayage depuis une autre machine.",
        ],
      },
    ],
    examples: [
      {
        title: "Volume nommé et réseau défini par l'utilisateur",
        code: "docker network create appnet\ndocker volume create pgdata\ndocker run -d --name db --network appnet -v pgdata:/var/lib/postgresql/data \\\n  -e POSTGRES_PASSWORD_FILE=/run/secrets/pg postgres:16\ndocker run -d --name api --network appnet myorg/api:1.4.2\n# à l'intérieur de api, la base de données est accessible au nom d'hôte 'db'",
        explanation: "Les conteneurs sur un réseau défini par l'utilisateur se résolvent par nom (le bridge par défaut ne le fait pas), et le volume nommé garde les données quand le conteneur db est remplacé.",
      },
    ],
    cheatSheet: [
      ["Volume", "Stockage persistant géré par Docker ; survit au retrait du conteneur"],
      ["Montage bind", "Mappe un chemin de l'hôte dans le conteneur ; idéal pour la modification dev en direct"],
      ["-v myvol:/data", "Monte le volume nommé myvol à /data (créé s'il manque)"],
      ["réseau bridge", "Par défaut : sous-réseau privé ; les bridges définis par l'utilisateur ajoutent le DNS par nom de conteneur"],
      ["--network host", "Partage la pile réseau de l'hôte ; aucun mappage de port, moins d'isolation"],
      ["--network none", "Aucun accès réseau du tout ; isolation maximale"],
      ["Règle des secrets", "Jamais dans les images ou Dockerfiles — injectez à l'exécution via env, fichiers, ou un gestionnaire"],
      ["DNS intégré", "Les conteneurs sur un bridge défini par l'utilisateur se résolvent par nom"],
    ],
    further_reading: [
      { title: "Volumes Docker", url: "https://docs.docker.com/engine/storage/volumes/" },
      { title: "Vue d'ensemble du réseau Docker", url: "https://docs.docker.com/engine/network/" },
      { title: "docker volume — référence CLI", url: "https://docs.docker.com/reference/cli/docker/volume/" },
    ],
  },
  "docker-compose": {
    overview: [
      "Les applications réelles sont rarement un seul conteneur. Une application web a besoin de sa base de données, de son cache, peut-être d'une file — et les démarrer à la main, dans l'ordre, avec les bonnes options, est une corvée qui supplie d'être automatisée. Docker Compose remplace un dossier de scripts shell par un seul fichier YAML déclaratif.",
      "Cette leçon couvre le fichier compose, le modèle service/réseau/volume, les commandes quotidiennes du cycle de vie, et comment les services se trouvent et se configurent mutuellement.",
    ],
    learn: [
      {
        heading: "Un fichier pour toute la pile",
        body: [
          "Le fichier compose.yaml déclare des services — chacun une définition de conteneur avec son image ou contexte de construction, ports, environnement et volumes — plus les réseaux et volumes qu'ils partagent. `docker compose up` le lit et donne vie à toute la pile ; ajoutez -d pour tourner détaché. Quand vous avez fini, `docker compose down` arrête tout et supprime les conteneurs et réseaux qu'il a créés, un démontage propre en une commande.",
          "Les services s'atteignent par nom sur le réseau que Compose crée pour eux : l'application se connecte à « db:5432 » et ne se soucie jamais de l'hôte ou de l'IP où la base de données a atterri. Les dépendances sont déclarées avec depends_on — avec une réserve à mémoriser : il attend que le conteneur démarre, pas que la base de données à l'intérieur soit prête. Associez-le à un healthcheck quand l'ordre de démarrage compte vraiment.",
        ],
      },
      {
        heading: "Compose au quotidien",
        body: [
          "La configuration vit avec le service, pas dans l'image : le mappage environment: (ou env_file:) garde les secrets et réglages hors des artefacts construits, où ils appartiennent. Quand le code change, `docker compose up --build` reconstruit les images qui ont un contexte de construction avant de démarrer. Et quand un service a besoin de muscle, `docker compose up --scale web=3` exécute trois copies — Compose gère les répliques pendant que quelque chose en amont répartit le trafic.",
          "Compose est délibérément mono-hôte : il orchestre les conteneurs sur une machine magnifiquement, et cela couvre le développement, la CI, les démos et les petits déploiements de production. Quand vous dépassez un hôte — vrai clustering, auto-guérison entre machines — c'est le moment où Kubernetes entre en scène, et le parcours suivant attend.",
        ],
      },
      {
        heading: "Environnements, surcharges et secrets dans Compose",
        body: [
          "Compose lit les variables d'un fichier `.env` dans le répertoire du projet et les substitue dans `compose.yaml`, par exemple `image: myapp:${APP_VERSION}`. Les différences par environnement vont dans des fichiers de surcharge : `compose.override.yaml` est fusionné automatiquement pour le développement local, et `docker compose -f compose.yaml -f compose.prod.yaml up -d` applique les réglages de production. `docker compose config` affiche la configuration finale fusionnée, le moyen le plus rapide de vérifier ce qui tournera.",
          "Gardez les secrets hors du YAML et hors du contrôle de version. Compose prend en charge une section `secrets:` qui monte des fichiers à `/run/secrets/<name>` dans le conteneur, que de nombreuses images officielles lisent via des variables `_FILE` comme `POSTGRES_PASSWORD_FILE`. Les profils (`profiles: [debug]`) laissent les services optionnels comme les outils d'administration ne démarrer que sur demande avec `--profile debug`.",
        ],
      },
    ],
    examples: [
      {
        title: "Un fichier compose avec un contrôle de santé",
        code: "services:\n  db:\n    image: postgres:16\n    volumes: [pgdata:/var/lib/postgresql/data]\n    healthcheck:\n      test: [\"CMD-SHELL\", \"pg_isready -U postgres\"]\n      interval: 5s\n  api:\n    build: .\n    ports: [\"8000:8000\"]\n    depends_on:\n      db: { condition: service_healthy }\nvolumes:\n  pgdata:",
        explanation: "depends_on avec service_healthy attend jusqu'à ce que la base de données accepte réellement les connexions, pas seulement jusqu'à ce que son conteneur ait démarré.",
      },
    ],
    cheatSheet: [
      ["compose.yaml", "Déclare services, réseaux, volumes pour toute la pile"],
      ["service", "Une définition de conteneur : image/construction, ports, env, volumes"],
      ["docker compose up [-d]", "Crée et démarre tous les services (détaché avec -d)"],
      ["docker compose down", "Arrête et supprime les conteneurs et réseaux de la pile"],
      ["depends_on", "Dépendance d'ordre de démarrage (attend le démarrage, pas la disponibilité)"],
      ["Découverte de services", "Les services s'atteignent par nom, par ex. db:5432"],
      ["--build", "Reconstruire les images avant de démarrer : up --build"],
      ["--scale web=3", "Exécuter trois répliques du service web"],
    ],
    further_reading: [
      { title: "Vue d'ensemble de Docker Compose", url: "https://docs.docker.com/compose/" },
      { title: "Référence du fichier Compose", url: "https://docs.docker.com/compose/compose-file/" },
      { title: "Plusieurs fichiers Compose", url: "https://docs.docker.com/compose/how-tos/multiple-compose-files/" },
    ],
  },
  "docker-registry": {
    overview: [
      "Une image assise sur votre ordinateur portable n'aide personne. Les registres — Docker Hub, GitHub Container Registry, Amazon ECR — sont la couche de distribution : l'endroit où les images vivent pour que tout hôte, exécuteur CI ou cluster puisse récupérer exactement l'artefact que vous avez construit.",
      "Cette leçon couvre l'étiquetage et la traîtrise de `latest`, les digests immuables, push et pull, les registres privés, et pourquoi vous balayez tout ce que vous n'avez pas construit vous-même.",
    ],
    learn: [
      {
        heading: "Étiquettes, digests, et le mensonge de `latest`",
        body: [
          "Une étiquette comme app:1.2.0 nomme une version d'un dépôt — lisible par l'humain, pratique, et mutable : vous pouvez pousser une image différente sous la même étiquette demain. `latest` est l'étiquette la plus mal comprise de toutes ; c'est simplement le défaut quand vous omettez une étiquette, pas une promesse de nouveauté. Rien ne la met à jour pour vous. En production, épinglez des versions explicites, parce que « latest » aujourd'hui et « latest » le mois prochain peuvent être des logiciels différents.",
          "Le digest — cette chaîne sha256:... — est l'antidote. Il adresse par contenu les octets exacts de l'image : immuable, inviolable, reproductible. Épinglez par digest pour les déploiements où la certitude compte, et ré-étiquetez librement avec `docker tag local:tag registry/repo:tag` en préparant une image pour son voyage vers un registre.",
        ],
      },
      {
        heading: "Push, pull et confiance",
        body: [
          "Le cycle de vie est simple : `docker login` une fois, `docker push` pour téléverser, `docker pull` pour télécharger (et `docker run` récupère automatiquement quand l'image manque localement). Les organisations exécutent des registres privés pour garder les images propriétaires internes et contrôler exactement ce qui entre dans leurs clusters — pratique standard dans tout pipeline CI sérieux.",
          "Mais un registre est une étagère, pas une garantie. Les images de base et leurs dépendances portent des vulnérabilités connues, et récupérer aveuglément est la façon dont les CVE entrent en production. Balayez les images — avec Trivy, Docker Scout, ou le scanner intégré de votre registre — avant qu'elles tournent, idéalement comme une porte en CI qui fait échouer la construction. Faites confiance au pipeline, vérifiez l'artefact.",
        ],
      },
      {
        heading: "Signature, balayage et rétention",
        body: [
          "Avant le déploiement, balayez les images à la recherche de vulnérabilités connues avec des outils comme Trivy, Grype ou le scanner intégré du registre, et faites échouer le pipeline sur les découvertes critiques qui ont un correctif. Générez une nomenclature logicielle (SBOM) pour pouvoir répondre à « quelles images contiennent cette bibliothèque vulnérable ? » quand la prochaine CVE majeure sera annoncée.",
          "La signature prouve qu'une image vient de votre pipeline et n'a pas été altérée. Le cosign de Sigstore signe un digest d'image et stocke la signature dans le registre, et les politiques d'admission dans Kubernetes peuvent refuser les images non signées. Définissez des règles de rétention dans le registre pour supprimer les vieilles images non étiquetées, et rendez les étiquettes de version immuables là où le registre le prend en charge, pour que `app:1.4.2` signifie toujours la même image.",
        ],
      },
    ],
    examples: [
      {
        title: "Étiqueter et pousser vers un registre",
        code: "docker build -t myorg/api:1.4.2 .\ndocker tag myorg/api:1.4.2 ghcr.io/myorg/api:1.4.2\necho $GHCR_TOKEN | docker login ghcr.io -u myorg --password-stdin\ndocker push ghcr.io/myorg/api:1.4.2\ndocker buildx imagetools inspect ghcr.io/myorg/api:1.4.2   # affiche le digest",
        explanation: "L'hôte du registre fait partie du nom de l'image. Déployez par digest (@sha256:...) pour une référence immuable ; les étiquettes peuvent être déplacées.",
      },
    ],
    cheatSheet: [
      ["Registre", "Stocke/distribue les images : Docker Hub, GHCR, ECR"],
      ["docker push / pull", "Téléverser vers / télécharger depuis un registre (connexion d'abord)"],
      ["Étiquette (app:1.2.0)", "Nom de version lisible ; mutable — latest n'est qu'un défaut"],
      ["Digest (sha256:…)", "Adresse de contenu immuable ; épinglez-la pour des déploiements reproductibles"],
      ["docker tag", "Ré-étiquette une image locale, par ex. pour un chemin de registre"],
      ["Registre privé", "Distribution et contrôle internes des images ; standard en entreprise"],
      ["Balayage d'images", "Trivy / Scout trouvent les CVE connues — mettez une porte en CI"],
      ["docker login", "S'authentifie à un registre pour push/pull"],
    ],
    further_reading: [
      { title: "Docker Hub", url: "https://docs.docker.com/docker-hub/" },
      { title: "docker tag — référence CLI", url: "https://docs.docker.com/reference/cli/docker/image/tag/" },
      { title: "docker push — référence CLI", url: "https://docs.docker.com/reference/cli/docker/image/push/" },
    ],
  },
  "docker-optimization-security": {
    overview: [
      "Une image de conteneur est un manifeste d'expédition pour votre surface d'attaque : chaque paquet en elle est quelque chose à corriger, chaque couche un endroit où les secrets se cachent, chaque processus root un prix pour un attaquant. Les images petites, au moindre privilège, balayées ne sont pas des préférences esthétiques — ce sont des contrôles de sécurité.",
      "Cette leçon couvre construire petit avec les constructions multi-étapes, tourner au moindre privilège, garder les secrets hors des couches, et prouver que vos images sont ce qu'elles prétendent être.",
    ],
    learn: [
      {
        heading: "Construire petit",
        body: [
          "Les constructions multi-étapes sont le plus grand gain unique : utilisez une étape avec la chaîne d'outils complète pour compiler votre application, puis COPY seulement l'artefact résultant dans une seconde étape d'exécution mince. Le compilateur, les en-têtes, le cache de construction — rien de tout cela ne part. Associez cela à une base minimale comme Alpine ou une image distroless et vous avez coupé la plupart des CVE avant qu'elles existent, parce que moins de paquets signifie moins de vulnérabilités à corriger.",
          "La discipline des couches compose le gain. Ordonnez votre Dockerfile du moins au plus fréquemment changeant pour que le cache de construction fasse un travail maximal. Combinez les commandes RUN liées avec && et nettoyez les caches de paquets dans la même couche — sinon les fichiers supprimés existent toujours dans une couche antérieure, boursouflant l'image et, pire, potentiellement récupérables.",
        ],
      },
      {
        heading: "Tourner au moindre privilège, prouver l'intégrité",
        body: [
          "Puis rétrécissez le rayon d'explosion à l'exécution. Tournez comme un USER non-root — une instruction d'une ligne qui limite ce qu'un processus compromis peut faire. Envisagez --read-only pour que l'application ne puisse pas écrire dans son propre système de fichiers, en montant un volume inscriptible seulement là où elle en a vraiment besoin. Et traitez les couches comme publiques : tout ce qui est cuit dans une couche, même supprimé plus tard, reste récupérable depuis l'historique de l'image. Les secrets entrent à l'exécution, jamais dans la construction.",
          "Enfin, vérifiez. Balayez chaque image à la recherche de CVE connues avec Trivy ou Docker Scout et mettez une porte sur le pipeline selon les résultats. Signez les images avec un outil comme cosign pour que les clusters puissent vérifier l'authenticité avant de déployer — dans un monde d'attaques de chaîne d'approvisionnement, « cette image exacte vient de notre CI » est une affirmation qui vaut d'être prouvée, pas supposée.",
        ],
      },
      {
        heading: "Durcissement à l'exécution",
        body: [
          "Le durcissement de l'image est la moitié du travail ; les options d'exécution décident ce qu'un conteneur compromis peut faire. Abandonnez toutes les capacités Linux et rajoutez seulement ce qui est nécessaire (`--cap-drop ALL --cap-add NET_BIND_SERVICE`), empêchez l'escalade de privilèges avec `--security-opt no-new-privileges`, rendez le système de fichiers racine en lecture seule avec un tmpfs pour l'espace de travail, et définissez des limites de mémoire, CPU et PID. N'utilisez jamais `--privileged` pour les conteneurs d'application.",
          "Ne montez jamais le socket Docker (`/var/run/docker.sock`) dans un conteneur d'application : qui contrôle le socket contrôle l'hôte. Le mode rootless exécute le démon Docker lui-même comme un utilisateur non privilégié, et le remappage d'espace de noms utilisateur mappe root dans le conteneur à un utilisateur non privilégié sur l'hôte. Docker Bench for Security vérifie un hôte contre le CIS Docker Benchmark.",
        ],
      },
    ],
    examples: [
      {
        title: "Construction multi-étapes vers une image minimale",
        code: "FROM golang:1.23 AS build\nWORKDIR /src\nCOPY . .\nRUN CGO_ENABLED=0 go build -o /out/app .\n\nFROM gcr.io/distroless/static-debian12:nonroot\nCOPY --from=build /out/app /app\nUSER nonroot\nENTRYPOINT [\"/app\"]",
        explanation: "Le compilateur et le source restent dans l'étape de construction ; l'image finale ne contient que le binaire, tourne en non-root et n'a pas de shell, donc elle est minuscule avec peu de CVE à balayer.",
      },
    ],
    cheatSheet: [
      ["Construction multi-étapes", "Construire dans une étape à chaîne d'outils complète ; ne livrer que l'artefact dans une étape mince"],
      ["Alpine / distroless", "Bases minimales : moins de paquets, moins de CVE, récupérations plus rapides"],
      ["USER (non-root)", "Tourner en non-root ; limite les dégâts en cas de compromission"],
      ["--read-only", "Résistant à l'altération : l'application ne peut pas écrire dans son système de fichiers"],
      ["Règle des secrets", "Jamais dans les couches/Dockerfile — récupérables depuis l'historique ; injectez à l'exécution"],
      ["Trivy / Scout", "Scanners de vulnérabilités d'images ; mettez une porte sur les constructions en CI"],
      ["cosign", "Signature d'images : prouve l'authenticité, défait l'altération"],
      ["Ordre des couches", "Du moins au plus changeant d'abord ; maximise la réutilisation du cache"],
    ],
    further_reading: [
      { title: "Cache de construction", url: "https://docs.docker.com/build/concepts/cache/" },
      { title: "Sécurité de Docker Engine", url: "https://docs.docker.com/engine/security/" },
      { title: "Docker Scout", url: "https://docs.docker.com/scout/" },
    ],
  },
  "docker-ops": {
    overview: [
      "Le développement se termine à `docker run` ; la production commence dès que quelque chose doit rester debout, rester borné, et vous dire quand il est malade. L'exploitation est la discipline de faire tourner les conteneurs en professionnel : signaux de santé, limites de ressources, journaux, et une routine de débogage calme.",
      "Cette leçon couvre les healthchecks, les limites CPU/mémoire, les politiques de redémarrage, le trio d'observabilité journaux/stats/inspect, et comment penser quand un conteneur se comporte mal.",
    ],
    learn: [
      {
        heading: "Santé, limites et rester debout",
        body: [
          "Une instruction HEALTHCHECK dit à Docker comment demander au conteneur « ça va ? » — et les orchestrateurs écoutent la réponse, redémarrant ou contournant les malsains. C'est la différence entre un processus qui tourne et un service qui fonctionne. Associez-la à des limites de ressources : --memory et --cpus bornent ce qu'un conteneur peut consommer, de sorte qu'une fuite ou un pic dégrade un service au lieu de tuer l'hôte par OOM. Les conteneurs non bornés en production sont une stratégie fondée sur l'espoir.",
          "Les politiques de redémarrage ferment la boucle. `--restart unless-stopped` est le défaut sensé pour les services de longue durée : Docker ramène le conteneur après les plantages et les redémarrages de l'hôte, mais respecte votre arrêt explicite. Ensemble — signal de santé, bornes de ressources, politique de redémarrage — ils transforment un conteneur d'un processus en un service.",
        ],
      },
      {
        heading: "Voir à l'intérieur et déboguer",
        body: [
          "Quand quelque chose va mal, travaillez la même routine à chaque fois. Commencez par `docker logs` : qu'a dit le processus avant de mourir ? S'il tourne toujours, `docker exec -it` vous donne un shell à l'intérieur pour inspecter fichiers, processus et connectivité du point de vue du conteneur. `docker stats` montre CPU, mémoire, réseau et E/S en direct par conteneur — le moyen le plus rapide de repérer celui qui mange l'hôte. Et `docker inspect` déverse la vérité JSON complète : montages, réseaux, environnement, tout ce que le conteneur croit de lui-même.",
          "Préférez des conteneurs petits, à but unique, et cette routine reste courte : un processus par conteneur signifie que les journaux racontent une histoire et que les échecs ont un suspect. Et gardez l'hôte rangé — `docker system prune` récupère les conteneurs arrêtés, images pendantes et réseaux inutilisés qui s'accumulent silencieusement, bien que les options agressives (-a, --volumes) méritent respect et un second regard avant de les exécuter.",
        ],
      },
      {
        heading: "Journalisation et surveillance des conteneurs",
        body: [
          "Les applications dans les conteneurs devraient journaliser vers la sortie standard et l'erreur standard ; Docker capture ces flux et `docker logs` les lit. Le pilote json-file par défaut garde les journaux sur l'hôte sans limite de taille à moins d'en définir une, alors configurez la rotation dans `/etc/docker/daemon.json` (`\"log-opts\": {\"max-size\": \"10m\", \"max-file\": \"3\"}`) ou expédiez les journaux vers un système central avec un pilote comme fluentd, ou un agent qui lit les fichiers.",
          "`docker stats` montre CPU, mémoire, réseau et E/S en direct par conteneur, et `docker events` diffuse les événements du cycle de vie comme les redémarrages et les tueries par manque de mémoire. Pour tout ce qui dépasse un hôte, exportez des métriques (cAdvisor avec Prometheus est un couple courant) et alertez sur les boucles de redémarrage, la mémoire près de la limite et les contrôles de santé en échec.",
        ],
      },
    ],
    examples: [
      {
        title: "Déboguer un conteneur qui redémarre sans cesse",
        code: "$ docker ps -a --filter name=api\napi   Restarting (1) 3 seconds ago\n$ docker logs --tail 20 api\nError: connect ECONNREFUSED 127.0.0.1:5432\n$ docker inspect -f '{{.State.ExitCode}} {{.RestartCount}}' api\n1 14",
        explanation: "Les journaux montrent l'application essayant localhost : dans un conteneur, c'est le conteneur lui-même, pas la base de données. Pointez-la plutôt vers le nom du service db.",
      },
    ],
    cheatSheet: [
      ["HEALTHCHECK", "Commande que Docker exécute pour rapporter la santé du conteneur ; les orchestrateurs agissent dessus"],
      ["--memory / --cpus", "Borner l'utilisation des ressources du conteneur ; protège l'hôte"],
      ["--restart unless-stopped", "Redémarrage auto sur plantage/redémarrage ; respecte les arrêts manuels"],
      ["docker logs [-f]", "Première étape de débogage : qu'a dit le processus ?"],
      ["docker stats", "CPU/mémoire/réseau/E/S en direct par conteneur"],
      ["docker inspect", "Configuration et état JSON complets : montages, réseaux, env"],
      ["docker exec -it", "Shell dans un conteneur en cours d'exécution pour inspection"],
      ["docker system prune", "Récupère conteneurs arrêtés, réseaux inutilisés, images pendantes"],
    ],
    further_reading: [
      { title: "docker logs — référence CLI", url: "https://docs.docker.com/reference/cli/docker/logs/" },
      { title: "docker stats — référence CLI", url: "https://docs.docker.com/reference/cli/docker/stats/" },
      { title: "Contraintes de ressources des conteneurs", url: "https://docs.docker.com/config/containers/resource_constraints/" },
    ],
  },
};
