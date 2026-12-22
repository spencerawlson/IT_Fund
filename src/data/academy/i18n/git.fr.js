// Traduction fr-FR (français de France, registre « vous ») des decks
// Git (8 decks, 80 cartes, 2 puzzles) — tranche cartes du 2026-12-19,
// qui complète le parcours Git en fr/es (leçons + cartes). SOURCE
// D'AUTEUR UNIQUEMENT : lue par scripts/export-content.mjs via
// cardsI18n.js ; ne jamais importer depuis le code de l'application
// (les réponses premium ne doivent pas entrer dans le bundle public).
// Règle de l'UUID partagé : chaque traduction recouvre l'UUID anglais
// de la même carte/puzzle (la progression est clé par UUID), jamais un
// nouvel UUID ni un rev augmenté. Commandes, chemins et acronymes
// restent en anglais (docs/LOCALIZATION-GLOSSARY.md). Options
// équilibrées en longueur : la bonne réponse n'est jamais la plus
// longue et la plus courte fait au moins 80 % de la plus longue.
// Authoring source only — exporter-read; shared-UUID overlays, see cardsI18n.js.
export default {
  "git-basics": {
    "title": "Bases de Git",
    "summary": "Ce qu'est Git et les trois zones d'un dépôt.",
    "cards": {
      "d1d67e07-de61-4c91-8cdf-df06a3296205": {
        "q": "Quel type de système de contrôle de version est Git ?",
        "a": "Un VCS distribué : chaque clone est une copie complète avec tout l'historique",
        "x": "Vous pouvez committer, brancher et voir l'historique hors ligne.",
        "wrong": [
          "Un VCS centralisé où l'historique ne vit que sur le serveur central distant",
          "Un simple outil de sauvegarde qui copie les fichiers vers un serveur distant en pratique",
          "Un service de synchronisation de fichiers entre vos différents appareils"
        ]
      },
      "431ae069-8981-4e68-a81a-dc6806c0c9cb": {
        "q": "Que fait `git init` ?",
        "a": "Il crée un nouveau dépôt Git vide dans le répertoire courant de travail",
        "x": "Il ajoute un dossier caché .git qui contient tout l'historique.",
        "wrong": [
          "Il clone un dépôt distant depuis une URL et récupère sa branche par défaut",
          "Il crée le tout premier commit du projet avec un message par défaut inclus",
          "Il prépare tous les fichiers du répertoire pour le prochain commit à venir"
        ]
      },
      "136c14f3-5722-4a7d-9258-6017a34ad5dd": {
        "q": "Que fait `git clone <url>` ?",
        "a": "Il copie un dépôt distant, historique complet inclus, sur votre machine",
        "x": "Il configure origin comme dépôt distant automatiquement.",
        "wrong": [
          "Il télécharge seulement la dernière version d'un fichier, sans historique",
          "Il crée un dépôt vide localement, sans aucun commit ni aucune branche du tout",
          "Il pousse votre code local vers le serveur distant indiqué dans l'URL donnée"
        ]
      },
      "e2eabb88-1c84-44cf-8c1a-849d54bf2157": {
        "q": "Quelles sont les trois zones principales de Git ?",
        "a": "Le répertoire de travail, la zone de préparation (index) et le dépôt (.git)",
        "x": "Vous modifiez dans le répertoire, préparez, puis committez.",
        "wrong": [
          "Les copies locale, distante et cloud du même dépôt de projet partagé entre tous",
          "La branche courante, l'étiquette de version et le pointeur HEAD du dépôt local",
          "Les trois commandes add, commit et push utilisées dans le cycle de travail"
        ]
      },
      "b278a796-b386-40dd-b57c-2fecf908f5fb": {
        "q": "Que montre `git status` ?",
        "a": "Quels fichiers sont modifiés, préparés ou non suivis dans le dépôt local",
        "x": "Votre premier réflexe pour voir l'état du dépôt.",
        "wrong": [
          "L'historique complet des commits de la branche courante, du plus récent au plus ancien",
          "L'URL du dépôt distant configuré comme origin pour fetch et pour push",
          "Le diff détaillé de tous les fichiers modifiés depuis le dernier commit fait"
        ]
      },
      "f94b40fc-925a-4ce0-bfde-01d34e5433cf": {
        "q": "Qu'est-ce que la zone de préparation (index) ?",
        "a": "Un espace d'attente où vous assemblez exactement le prochain commit à créer",
        "x": "Elle vous permet de committer une partie de vos changements.",
        "wrong": [
          "Le dépôt distant où les commits partagés sont stockés pour toute l'équipe du projet",
          "Le répertoire de travail lui-même, où vous modifiez les fichiers avant de choisir",
          "Le journal des commits qui liste l'historique complet de la branche courante"
        ]
      },
      "b0f426f1-a2b5-4567-a0c9-c63a46081f27": {
        "q": "Que représente un commit ?",
        "a": "Un instantané des fichiers préparés à un moment donné, avec message et parent, dans ce système",
        "x": "Git stocke des instantanés, pas seulement des diffs.",
        "wrong": [
          "Un changement d'une seule ligne dans un fichier, stocké comme un diff précis",
          "Un pointeur de branche qui avance à chaque changement apporté au projet entier",
          "Un push qui téléverse les fichiers actuels vers le dépôt distant de l'équipe"
        ]
      },
      "db41db99-2ec1-4d4e-96c9-6941674d26c3": {
        "q": "Qu'est-ce que le répertoire .git ?",
        "a": "Le dossier caché qui contient tout le dépôt : objets, références et configuration",
        "x": "Supprimez-le et vous perdez l'historique des versions.",
        "wrong": [
          "Une sauvegarde automatique du projet créée à chaque commit effectué localement",
          "La zone de préparation où les changements attendent le prochain commit du dépôt en pratique",
          "Un cache distant qui accélère les téléchargements depuis le serveur de l'équipe"
        ]
      },
      "a7eb9c37-dc52-4b59-ab3c-32fdddd29daa": {
        "q": "Pourquoi le côté « distribué » de Git est-il un avantage ?",
        "a": "Vous travaillez entièrement hors ligne et chaque clone sauvegarde l'historique, dans ce service",
        "x": "Aucun point de défaillance central unique.",
        "wrong": [
          "Il exige une connexion constante à un serveur central avant chaque commit fait",
          "Une seule personne à la fois peut modifier le projet, ce qui évite les conflits",
          "Il ne stocke aucun historique, ce qui garde le dépôt très léger sur le disque"
        ]
      },
      "e695ce97-d29c-420f-b6f8-303b51ea54c1": {
        "q": "Que suit un dépôt ?",
        "a": "L'historique des changements d'un ensemble de fichiers, c'est-à-dire un projet, en usage normal",
        "x": "Les commits forment une chaîne qui remonte dans le temps.",
        "wrong": [
          "Seulement les derniers fichiers du répertoire de travail, sans versions anciennes",
          "Les processus du système en cours d'exécution sur votre machine de développement",
          "Le trafic réseau qui passe entre votre machine et le serveur distant du projet"
        ]
      }
    }
  },
  "git-staging-commits": {
    "title": "Indexation et commits",
    "summary": "add, commit, diff, log et .gitignore.",
    "cards": {
      "0d41bad2-e01c-4830-a962-4ab383995959": {
        "q": "Que fait `git add <file>` ?",
        "a": "Il prépare les changements actuels du fichier pour le prochain commit à créer",
        "x": "git add . prépare tout dans le répertoire.",
        "wrong": [
          "Il committe le fichier dans l'historique du dépôt avec un message de commit",
          "Il supprime le fichier du répertoire de travail et de l'historique du projet en pratique",
          "Il pousse le fichier vers le dépôt distant pour que l'équipe le récupère"
        ]
      },
      "c8b2ea45-6946-4277-9327-7cd4143dd4a3": {
        "q": "Que fait `git commit -m \"msg\"` ?",
        "a": "Il enregistre les changements préparés comme un nouveau commit avec ce message",
        "x": "Seuls les changements préparés sont committés.",
        "wrong": [
          "Il prépare tous les fichiers modifiés et les pousse vers le dépôt distant",
          "Il pousse les commits locaux vers le dépôt distant de l'équipe du projet",
          "Il crée une nouvelle branche à partir du commit courant de votre dépôt local en pratique"
        ]
      },
      "5711f9b0-7e05-4fe9-ad0f-020d00d83b34": {
        "q": "Que montre `git diff` (sans arguments) ?",
        "a": "Les changements non préparés : répertoire de travail contre zone de préparation",
        "x": "git diff --staged montre le préparé contre le dernier commit.",
        "wrong": [
          "L'historique complet des commits de la branche, du plus récent au plus ancien en pratique",
          "Les changements préparés comparés au dernier commit, prêts à être enregistrés",
          "Les différences entre votre branche locale et la branche distante du serveur"
        ]
      },
      "80f32f3d-425e-4c8e-a7b2-6e9f86cabd1f": {
        "q": "Que montre `git log` ?",
        "a": "L'historique des commits de la branche courante, le plus récent en premier",
        "x": "--oneline donne une vue compacte.",
        "wrong": [
          "Les changements non committés du répertoire de travail, la modification récente d'abord",
          "L'URL du dépôt distant configuré comme origin pour les fetch et les push",
          "Le contenu actuel de la zone de préparation, prêt pour le prochain commit, en soi"
        ]
      },
      "7ac841dd-f466-4f17-a064-6decebb39f42": {
        "q": "Que fait un fichier .gitignore ?",
        "a": "Il dit à Git quels fichiers et motifs non suivis ignorer, comme .env",
        "x": "Il garde les produits de compilation et les secrets hors du dépôt.",
        "wrong": [
          "Il supprime les fichiers listés du dépôt et de l'historique du projet entier",
          "Il masque l'historique des commits aux autres membres de l'équipe du projet",
          "Il ignore automatiquement les conflits de fusion lors des merges entre branches"
        ]
      },
      "43c7bc28-1b04-414e-8623-49fbe07fcc2d": {
        "q": "Qu'est-ce qui fait un bon commit ?",
        "a": "Un changement petit et ciblé, avec un message clair qui explique pourquoi",
        "x": "Les commits atomiques sont faciles à relire et à annuler.",
        "wrong": [
          "Un commit géant par jour qui regroupe tous les changements, même sans rapport",
          "Beaucoup de fichiers modifiés à la fois, sans aucun message de commit du tout",
          "Seulement des changements d'espaces blancs, pour garder l'historique bien propre"
        ]
      },
      "e534828e-5b29-470a-9390-1a71e927e900": {
        "q": "Comment retirer de la préparation un fichier ajouté par erreur ?",
        "a": "git restore --staged <file> (anciennement : git reset <file> aussi)",
        "x": "Cela laisse vos modifications de travail intactes.",
        "wrong": [
          "git rm <file>, qui supprime le fichier du répertoire et prépare cette suppression",
          "git commit --undo, qui annule la préparation et le dernier commit en une fois",
          "git delete <file>, qui retire le fichier de la préparation et du disque dur"
        ]
      },
      "7ca1f50c-1a1e-48b9-a412-f00e2c1b2b48": {
        "q": "Committer envoie-t-il votre travail vers le dépôt distant ?",
        "a": "Non : le commit est local, vous devez pousser pour le partager avec l'équipe",
        "x": "Les commits s'accumulent localement jusqu'au push.",
        "wrong": [
          "Oui, automatiquement : chaque commit est téléversé dès sa création sur le serveur",
          "Seulement lorsque vous utilisez l'option -m avec un message de commit détaillé",
          "Seulement sur la branche main, jamais sur les branches de fonctionnalité locales"
        ]
      },
      "071dd108-b73e-4633-8b91-57e9771a34da": {
        "q": "Qu'affiche `git show <commit>` ?",
        "a": "Les détails et le diff d'un commit précis de l'historique de votre dépôt local, dans cette application",
        "x": "Pratique pour relire exactement ce qui a changé.",
        "wrong": [
          "La liste des branches, la courante marquée et les distantes affichées à côté",
          "Le contenu de la zone de préparation, prêt pour le prochain commit à enregistrer",
          "Tous les dépôts distants configurés avec leurs URL de fetch et de push"
        ]
      },
      "86712474-22dd-40fe-8c5c-057e8fad45e7": {
        "q": "Pourquoi ne jamais committer de secrets ?",
        "a": "Git garde tout l'historique : un secret committé reste récupérable après suppression, dans l'ensemble",
        "x": "Utilisez .gitignore et un scan pre-commit ; renouvelez ce qui fuit.",
        "wrong": [
          "Ils rendent le dépôt beaucoup trop gros à cloner pour les nouveaux arrivants",
          "Git les chiffre de toute façon automatiquement avant de les stocker dans l'historique",
          "Cela casse la compilation du projet dès le prochain lancement de la CI partagée"
        ]
      }
    },
    "puzzles": {
      "5d6fc329-2ed5-451c-92d1-4202b314e377": {
        "prompt": "Ordonnez les étapes pour enregistrer et partager un changement dans Git.",
        "items": [
          "Modifier un fichier (répertoire de travail)",
          "git add (préparer le changement)",
          "git commit (enregistrer un instantané)",
          "git push (partager vers le dépôt distant)"
        ],
        "x": "Les changements circulent : répertoire de travail → zone de préparation → dépôt local → dépôt distant. Un commit reste local jusqu'au push."
      }
    }
  },
  "git-remotes": {
    "title": "Dépôts distants et synchronisation",
    "summary": "push, pull, fetch et branches de suivi.",
    "cards": {
      "6049ab79-a2ef-461f-a057-d1e4e20bcb8a": {
        "q": "Qu'est-ce qu'un « remote » dans Git ?",
        "a": "Une référence nommée vers une autre copie du dépôt, par exemple sur GitHub",
        "x": "Le dépôt distant par défaut s'appelle origin.",
        "wrong": [
          "Une branche qui suit le travail d'un autre développeur sur le même projet partagé",
          "Un commit spécial qui marque le point de synchronisation avec le serveur distant",
          "Une étiquette de version posée sur le commit publié pour les utilisateurs finaux"
        ]
      },
      "1befeacf-e6f6-48cd-b7cc-180c7a2888cb": {
        "q": "Que fait `git push` ?",
        "a": "Il téléverse vos commits locaux vers la branche distante du dépôt de l'équipe, pour ce service",
        "x": "Définissez l'amont une fois avec -u origin <branch>.",
        "wrong": [
          "Il télécharge les commits de la branche distante et les fusionne dans la vôtre",
          "Il fusionne deux branches locales entre elles en créant un commit de fusion",
          "Il supprime le dépôt distant et toutes ses branches du serveur d'hébergement"
        ]
      },
      "85b0c156-5224-40b6-963b-72517af7555d": {
        "q": "Que fait `git pull` ?",
        "a": "Il récupère les changements distants ET les fusionne dans votre branche courante",
        "x": "C'est fetch + fusion en une seule étape.",
        "wrong": [
          "Il téléverse vos commits locaux vers le dépôt distant pour les partager ensuite en pratique",
          "Il télécharge seulement, sans jamais fusionner dans votre branche de travail",
          "Il crée une nouvelle branche locale à partir de la branche distante récupérée"
        ]
      },
      "93d82b6c-5994-40e8-b93b-73a22b139580": {
        "q": "Que fait `git fetch` que pull ne fait pas ?",
        "a": "Il télécharge les changements distants SANS les fusionner dans votre travail, pour ce système",
        "x": "Cela vous permet de relire avant d'intégrer.",
        "wrong": [
          "Il pousse vos commits locaux vers le dépôt distant de l'équipe du projet entier",
          "Il fusionne automatiquement, en mettant à jour votre branche avec le distant",
          "Il supprime les branches locales qui n'existent plus sur le serveur distant"
        ]
      },
      "c428b37f-e218-4310-8141-90d2d3d6651a": {
        "q": "Qu'est-ce qu'origin ?",
        "a": "Le nom par défaut conventionnel du dépôt distant depuis lequel vous avez cloné, pour ce service",
        "x": "Vous pouvez en ajouter d'autres, comme upstream, avec git remote add.",
        "wrong": [
          "La branche principale du dépôt, celle que chaque clone récupère en premier lieu",
          "Votre tout premier commit, celui qui a créé l'historique du projet au départ",
          "La zone de préparation où les changements attendent avant le prochain commit"
        ]
      },
      "643c7f78-2412-4065-ba7e-adc6c258a459": {
        "q": "Que montre `git remote -v` ?",
        "a": "Les dépôts distants configurés et leurs URL de fetch et de push respectives",
        "x": "Cela vérifie où va votre code.",
        "wrong": [
          "Le journal des commits de la branche courante, le plus récent affiché en premier",
          "La liste complète des branches locales et distantes connues de votre dépôt",
          "Le diff entre votre branche locale et la branche distante correspondante du serveur"
        ]
      },
      "84f9db45-7f61-4f83-816b-37181112570a": {
        "q": "Qu'est-ce qu'une branche de suivi (upstream) ?",
        "a": "Une branche locale reliée à une branche distante, pour que push/pull connaissent la cible",
        "x": "git branch --set-upstream-to ou push -u la définit.",
        "wrong": [
          "Une branche supprimée sur le distant mais conservée localement dans votre dépôt",
          "Une étiquette de version qui suit les publications successives du projet entier",
          "La zone de préparation, qui suit les fichiers prêts pour le prochain commit local en pratique"
        ]
      },
      "fb057607-43a6-4361-980f-f6712aa288d8": {
        "q": "Que fait `git push -u origin main` ?",
        "a": "Il pousse main et définit origin/main comme amont pour les prochains push/pull",
        "x": "Après cela, un simple git push fonctionne.",
        "wrong": [
          "Il récupère main depuis origin et fusionne les changements distants dans le vôtre",
          "Il supprime le dépôt distant origin et toutes les branches qu'il contient encore",
          "Il force le push en écrasant l'historique distant avec votre historique local"
        ]
      },
      "b65d4631-d8b7-4065-9737-ed0cdb84ef12": {
        "q": "Pourquoi lancer `git pull` avant de commencer à travailler ?",
        "a": "Pour intégrer tôt les changements des autres et réduire les conflits plus tard, dans l'ensemble",
        "x": "Travailler sur du code périmé cause des fusions pénibles.",
        "wrong": [
          "C'est obligatoire avant de pouvoir committer quoi que ce soit dans votre dépôt local",
          "Pour sauvegarder localement votre travail non committé dans un instantané sûr",
          "Il pousse votre code vers le distant, ce qui libère votre répertoire de travail"
        ]
      },
      "b366df7e-631c-44bb-9138-d2470925bdbe": {
        "q": "Quel est le risque de `git push --force` ?",
        "a": "Il peut écraser les commits des autres sur une branche partagée : perte de données, pour ce système",
        "x": "Préférez --force-with-lease, et ne forcez jamais l'historique partagé.",
        "wrong": [
          "Il est toujours sûr, car Git conserve automatiquement une copie de l'ancien état",
          "Il ne vous affecte que vous, le distant gardant une copie séparée de chaque commit",
          "Il fusionne automatiquement votre historique avec celui du distant avant de pousser"
        ]
      }
    }
  },
  "git-branching": {
    "title": "Branches et fusions",
    "summary": "Branches légères, HEAD et fusions.",
    "cards": {
      "73c6aadf-914c-47b0-88af-eff2dea1da1a": {
        "q": "Qu'est-ce qu'une branche Git, sous le capot ?",
        "a": "Un pointeur léger et mobile vers un commit précis de l'historique du dépôt local, en usage normal",
        "x": "En créer une est presque gratuit : juste une nouvelle référence.",
        "wrong": [
          "Une copie complète des fichiers, dupliquée dans un répertoire séparé sur le disque",
          "Un dépôt distant supplémentaire créé automatiquement pour chaque fonctionnalité du projet",
          "Un dossier de sauvegarde qui contient l'état du projet avant chaque modification"
        ]
      },
      "bcac6267-4758-4ede-8962-aecc9ed1bd4a": {
        "q": "Qu'est-ce que HEAD ?",
        "a": "Un pointeur vers votre branche courante, donc vers le commit où vous vous trouvez",
        "x": "Changer de branche déplace HEAD.",
        "wrong": [
          "Le dernier commit de la branche main du dépôt distant hébergé sur le serveur",
          "Le tout premier commit de l'historique, celui qui a démarré le projet au départ, dans les faits",
          "La zone de préparation, là où les changements attendent le prochain commit local en pratique"
        ]
      },
      "9b2f4faa-7324-464d-9012-288834679c40": {
        "q": "Comment créer une nouvelle branche et passer dessus ?",
        "a": "git switch -c <name> (ou git checkout -b <name> dans l'ancienne syntaxe Git)",
        "x": "Elle part de votre commit courant.",
        "wrong": [
          "git branch --go <name>, qui crée la branche et déplace votre répertoire dessus",
          "git new <name>, la commande dédiée à la création de branches dans Git moderne",
          "git merge <name>, qui crée la branche puis la fusionne dans la branche courante"
        ]
      },
      "ca803ea6-5194-40a4-aa6f-88512c616360": {
        "q": "Que fait `git merge <branch>` ?",
        "a": "Il intègre les commits d'une autre branche dans votre branche courante de travail",
        "x": "Il crée un commit de fusion, sauf s'il peut avancer en avance rapide.",
        "wrong": [
          "Il supprime la branche après avoir déplacé ses commits sur votre branche courante en pratique",
          "Il change de branche et met à jour votre répertoire de travail pour correspondre, dans ce dispositif",
          "Il pousse la branche vers le dépôt distant pour que l'équipe puisse la relire"
        ]
      },
      "c8c404d9-d004-4a7e-ab32-bb2ae0079941": {
        "q": "Qu'est-ce qu'une fusion en avance rapide (fast-forward) ?",
        "a": "Déplacer le pointeur de branche vers l'avant sans historique divergent entre branches",
        "x": "Aucun commit de fusion n'est nécessaire.",
        "wrong": [
          "Une fusion qui écrase les changements de l'autre branche avec ceux de la vôtre",
          "Un rebase qui rejoue vos commits par-dessus la branche principale du projet entier en pratique",
          "Un conflit qui survient quand les deux branches ont modifié les mêmes lignes"
        ]
      },
      "b59ecddc-923c-4dd7-9b16-4eebf0fe5f9e": {
        "q": "Quand un commit de fusion est-il créé ?",
        "a": "Quand les deux branches ont des commits divergents : une vraie fusion à trois voies, dans ce système",
        "x": "Il a deux parents et relie les historiques.",
        "wrong": [
          "Toujours, à chaque fusion, même quand l'historique est parfaitement linéaire et simple",
          "Jamais, Git avance toujours le pointeur sans créer de commit supplémentaire du tout",
          "Seulement lors du push, quand la branche distante a avancé devant votre branche locale"
        ]
      },
      "fea3257a-2e80-44f5-bbd5-7d538bfd607c": {
        "q": "Comment lister les branches ?",
        "a": "git branch (ajoutez -a pour voir aussi les branches distantes du dépôt partagé)",
        "x": "La branche courante est marquée d'un *.",
        "wrong": [
          "git list, la commande générale qui énumère les objets du dépôt local courant",
          "git show-branch seulement, sans aucune autre commande possible dans Git moderne en pratique",
          "git log --branches, qui liste chaque branche avec son dernier commit à côté"
        ]
      },
      "50e34c45-f461-4efc-940e-93c0fab65e5a": {
        "q": "Comment supprimer une branche fusionnée ?",
        "a": "git branch -d <name> supprime la branche fusionnée de votre dépôt local courant (dans ce réseau)",
        "x": "-D force la suppression d'une branche non fusionnée.",
        "wrong": [
          "git remove <name>, qui retire le pointeur de branche et ses commits du dépôt",
          "git branch --kill, l'option forcée qui supprime même les branches non fusionnées",
          "git delete <name>, la commande dédiée à la suppression de branches dans Git"
        ]
      },
      "2d9c182a-8785-49a4-ad36-57fd17656527": {
        "q": "Pourquoi une branche pour chaque fonctionnalité ou correction ?",
        "a": "Pour isoler le travail, garder main stable et rendre les changements relisibles",
        "x": "Les branches sont bon marché : utilisez-les librement.",
        "wrong": [
          "Pour éviter de committer, en gardant tout le travail non committé dans le répertoire",
          "Git l'exige : impossible de committer directement sur la branche principale main",
          "Uniquement pour les sauvegardes, au cas où le dépôt principal serait perdu un jour"
        ]
      },
      "09e83358-1391-40df-9fae-ba92a27a6bf3": {
        "q": "Que fait `git switch main` ?",
        "a": "Il déplace HEAD vers la branche main et met à jour votre répertoire de travail",
        "x": "Committez ou faites un stash d'abord pour ne rien perdre.",
        "wrong": [
          "Il fusionne votre branche courante dans main et crée un commit de fusion ensuite",
          "Il fusionne main dans votre branche courante pour la mettre à jour avec le distant",
          "Il crée la branche main si elle n'existe pas encore dans votre dépôt local actuel"
        ]
      }
    }
  },
  "git-conflicts": {
    "title": "Conflits, fusion et rebase",
    "summary": "Résoudre les conflits et intégrer l'historique.",
    "cards": {
      "9972e29d-8fad-4be5-80f0-3fd6f21b0a0c": {
        "q": "Qu'est-ce qui cause un conflit de fusion ?",
        "a": "Deux branches ont changé les mêmes lignes, Git ne peut pas fusionner automatiquement",
        "x": "Vous devez choisir le résultat correct à la main.",
        "wrong": [
          "N'importe quelle fusion, car combiner deux branches crée toujours des conflits à résoudre",
          "Un push vers le dépôt distant, qui écrase les changements des autres développeurs",
          "La création d'une nouvelle branche à partir d'un commit ancien de l'historique local, dans cet environnement"
        ]
      },
      "eed8a948-e460-4975-b612-02da0ac7c5ab": {
        "q": "Que signifient les marqueurs <<<<<<<, =======, >>>>>>> ?",
        "a": "Ils délimitent les versions en conflit, la vôtre contre la leur, dans le fichier",
        "x": "Modifiez jusqu'au bon résultat et SUPPRIMEZ les trois marqueurs.",
        "wrong": [
          "Ce sont des commentaires que Git insère pour documenter la fusion entre les branches",
          "Ce sont des numéros de ligne qui indiquent où chaque version commence dans le fichier",
          "Gardez-les dans le fichier, Git les retire automatiquement au moment du commit final"
        ]
      },
      "d7d63524-53e4-408e-8919-13689fbe1752": {
        "q": "Après avoir modifié un fichier en conflit, qu'est-ce qui termine la fusion ?",
        "a": "git add du fichier, puis git commit (ou git merge --continue pour continuer)",
        "x": "La préparation marque le conflit comme résolu.",
        "wrong": [
          "git merge --abort, qui annule la fusion et ramène la branche à son état précédent",
          "Rien du tout : Git termine la fusion automatiquement dès que le fichier est modifié",
          "git push, qui envoie la résolution vers le dépôt distant et clôt la fusion là-bas"
        ]
      },
      "cd4592d2-57ce-45e6-a4c0-82dbf4d5b4b0": {
        "q": "Comment abandonner une fusion en cours ?",
        "a": "git merge --abort ramène la branche à son état d'avant le début de la fusion",
        "x": "Cela retourne à l'état d'avant la fusion.",
        "wrong": [
          "git reset --hard origin, qui réinitialise la branche sur le dépôt distant partagé",
          "git undo, la commande générale qui annule la dernière opération effectuée dans Git",
          "Supprimer le répertoire .git, ce qui efface tout l'historique du projet en entier"
        ]
      },
      "e6900c0e-5beb-4951-873a-58919aa55c82": {
        "q": "Que fait `git rebase main` à votre branche ?",
        "a": "Il réapplique vos commits par-dessus le dernier main, créant un historique linéaire",
        "x": "Il réécrit vos commits, avec de nouvelles empreintes.",
        "wrong": [
          "Il fusionne main dans la vôtre, en ajoutant un commit de fusion qui joint les historiques",
          "Il supprime vos commits et repart de zéro depuis la branche principale du projet",
          "Il pousse votre branche vers main sur le dépôt distant pour la partager avec l'équipe"
        ]
      },
      "cc007401-7ff7-4a41-9d8b-2e3bbaaa81e1": {
        "q": "Fusion contre rebase : la différence clé ?",
        "a": "La fusion préserve l'historique avec un commit de fusion ; le rebase le réécrit en ligne droite",
        "x": "Le rebase donne un historique plus propre mais change les empreintes.",
        "wrong": [
          "Le rebase préserve l'historique avec un commit de fusion ; la fusion le réécrit en ligne droite aussi",
          "Le rebase conserve les commits de fusion et la forme exacte des branches d'origine",
          "La fusion réécrit l'historique en changeant les empreintes de tous les commits concernés"
        ]
      },
      "e0c0a94f-288a-4eed-860e-0d387d21a03e": {
        "q": "La règle d'or du rebase ?",
        "a": "Ne rebasez jamais des commits poussés/partagés : cela réécrit l'historique des autres, dans ce service",
        "x": "Ne rebasez que le travail local non poussé.",
        "wrong": [
          "Rebasez toujours les branches partagées pour garder un historique parfaitement linéaire",
          "Rebasez avant chaque commit, pour que l'historique reste propre en permanence partout",
          "Le rebase n'est jamais sûr, même sur du travail local que personne d'autre n'a vu"
        ]
      },
      "d9ef79ad-e61e-4265-828e-47b47b862cf3": {
        "q": "Qu'est-ce qui fait une fusion à trois voies ?",
        "a": "Git utilise les deux pointes de branche plus leur ancêtre commun pour calculer la fusion",
        "x": "L'ancêtre aide à résoudre automatiquement les changements sans conflit.",
        "wrong": [
          "Seulement les deux pointes, comparées directement sans utiliser aucun ancêtre commun en pratique",
          "Une seule branche, dont les commits sont rejoués un par un par-dessus la principale",
          "Le dépôt distant seulement, qui décide du résultat final de la fusion entre branches"
        ]
      },
      "3890f369-a932-488a-a3cd-e4226f50e52d": {
        "q": "Comment éviter de committer des marqueurs de conflit ?",
        "a": "Un hook pre-commit ou git diff --check qui bloque <<<<<<< et les autres marqueurs",
        "x": "Les marqueurs committés cassent les compilations (c'est arrivé ici !).",
        "wrong": [
          "Rien ne peut l'empêcher : il faut relire chaque fichier à la main avant chaque commit",
          "Seule la CI peut le détecter, après que le code a été poussé vers le dépôt distant",
          "Le rebase les retire en réécrivant la branche, donc les marqueurs disparaissent seuls"
        ]
      },
      "b3c35fec-130c-4ca1-b8f3-1a103fd36666": {
        "q": "Que fait `git rebase --continue` ?",
        "a": "Il continue après la résolution d'un conflit en plein rebase, correction préparée, pour ce système",
        "x": "--abort annule tout le rebase.",
        "wrong": [
          "Il démarre un nouveau rebase depuis la branche courante vers le dernier main distant",
          "Il pousse la branche vers le dépôt distant une fois le rebase terminé proprement",
          "Il fusionne à la place, en abandonnant le rebase et en créant un commit de fusion"
        ]
      }
    },
    "puzzles": {
      "ae5bc51d-cec0-4d60-9413-c4db1a033cee": {
        "prompt": "Ordonnez les étapes pour résoudre un conflit de fusion.",
        "items": [
          "git merge déclenche un conflit",
          "Modifier le fichier en retirant <<<<<<< ======= >>>>>>>",
          "git add du fichier résolu",
          "git commit pour terminer la fusion"
        ],
        "x": "Vous modifiez jusqu'au résultat correct et supprimez les trois marqueurs, puis la préparation marque la résolution et le commit termine la fusion."
      }
    }
  },
  "git-undo": {
    "title": "Annuler des modifications",
    "summary": "restore, reset, revert, stash et reflog.",
    "cards": {
      "9e500c0e-3bc3-4549-93db-31836f81af3d": {
        "q": "Comment jeter les changements non préparés d'un fichier ?",
        "a": "git restore <file> (anciennement : git checkout -- <file> aussi dans Git)",
        "x": "C'est destructif : les modifications sont perdues.",
        "wrong": [
          "git reset <file>, qui retire le fichier de la préparation sans toucher aux modifications",
          "git revert <file>, qui crée un commit annulant les changements du fichier concerné",
          "git clean <file>, qui supprime les fichiers non suivis du répertoire de travail local"
        ]
      },
      "f3404bdd-93d1-4099-b5e8-26f06bba04d8": {
        "q": "Que fait `git revert <commit>` ?",
        "a": "Il crée un NOUVEAU commit qui annule les changements d'un commit donné de l'historique",
        "x": "Sûr pour l'historique partagé : il ajoute, ne réécrit jamais.",
        "wrong": [
          "Il supprime le commit de l'historique entièrement, avec ses changements et son message en pratique",
          "Il réinitialise la branche sur ce commit et jette tous les commits plus récents",
          "Il modifie le commit en place pour corriger son contenu sans changer son empreinte"
        ]
      },
      "d752cd07-0df0-4aa3-bccc-37409e4cffb9": {
        "q": "Que fait `git reset --soft HEAD~1` ?",
        "a": "Il annule le dernier commit mais garde ses changements préparés pour re-committer",
        "x": "Parfait pour re-committer autrement.",
        "wrong": [
          "Il jette les changements du dernier commit et nettoie le répertoire de travail entier",
          "Il annule le commit sur le distant, en gardant votre branche locale inchangée ensuite",
          "Il supprime les fichiers modifiés par le dernier commit du répertoire de travail local"
        ]
      },
      "53b4a155-028e-4723-90ac-8a345eda9637": {
        "q": "Que fait `git reset --hard`, et quel est le risque ?",
        "a": "Il réinitialise la branche et EFFACE les changements de travail/préparés non committés",
        "x": "À utiliser avec prudence ; préférez un stash d'abord.",
        "wrong": [
          "Il garde tous les changements mais les retire de la préparation, fichiers intacts",
          "Il retire seulement les fichiers de la préparation ; la branche ne bouge pas du tout en pratique",
          "Il crée un nouveau commit qui annule le dernier en toute sécurité pour l'équipe"
        ]
      },
      "ee26d40c-b79a-4e60-b36d-4e8b301e130e": {
        "q": "Que fait `git commit --amend` ?",
        "a": "Il remplace le dernier commit : corriger son message ou ajouter des changements préparés",
        "x": "Évitez d'amender les commits déjà poussés.",
        "wrong": [
          "Il crée un deuxième commit à côté du dernier, en gardant l'original dans l'historique en pratique",
          "Il pousse le commit vers le dépôt distant pour le partager avec toute l'équipe",
          "Il annule le dernier commit en créant un commit inverse dans l'historique du dépôt"
        ]
      },
      "ebeba106-677a-4f89-81b7-8b19a03ae8d6": {
        "q": "Que fait `git stash` ?",
        "a": "Il met de côté vos changements non committés et vous rend un arbre de travail propre",
        "x": "git stash pop les réapplique plus tard.",
        "wrong": [
          "Il les committe avec un message généré, puis nettoie l'arbre de travail du projet",
          "Il les supprime définitivement du répertoire de travail et de la zone de préparation en pratique",
          "Il les pousse vers le dépôt distant pour les sauvegarder sur le serveur de l'équipe, en réalité"
        ]
      },
      "08d3d710-9d6b-496b-8ea8-cc506fbd42d0": {
        "q": "Qu'est-ce que le reflog, et pourquoi est-ce un sauveur ?",
        "a": "Un journal de là où HEAD a été : il peut récupérer des commits « perdus » après un reset",
        "x": "git reflog montre l'historique des déplacements.",
        "wrong": [
          "Le journal des commits de la branche courante, tel que git log l'affiche d'habitude",
          "Un journal de chaque push et pull effectué contre le dépôt distant de l'équipe",
          "Un outil de fusion qui rejoue les commits en conflit pour les résoudre automatiquement en général"
        ]
      },
      "bfc4547d-5d70-41d4-aa34-91900e4fb60d": {
        "q": "Revert contre reset pour un commit déjà poussé ?",
        "a": "Utilisez revert : il ne réécrit pas l'historique partagé, contrairement à reset --hard",
        "x": "Réécrire l'historique poussé casse les collaborateurs.",
        "wrong": [
          "Les deux conviennent également, le résultat final est exactement le même pour l'équipe en pratique",
          "Reset est plus sûr, car réécrire la branche localement laisse le distant intact aussi, dans la plupart des cas",
          "Aucun des deux ne fonctionne une fois le commit poussé vers le dépôt distant partagé"
        ]
      },
      "39d4322d-c6f3-4e0b-a964-0290c2df20fe": {
        "q": "Comment jeter TOUS les commits locaux jusqu'à origin/main ?",
        "a": "git reset --hard origin/main réinitialise la branche (opération destructive à manier)",
        "x": "Assurez-vous que rien de précieux n'est non committé.",
        "wrong": [
          "git revert origin/main, qui crée un commit annulant tout depuis la pointe distante en pratique",
          "git clean, qui supprime les fichiers non suivis du répertoire de travail du projet",
          "git pull, qui récupère les changements distants et les fusionne dans votre branche"
        ]
      },
      "4d26f238-8946-45aa-bc3e-e55867dc56e8": {
        "q": "Que fait `git stash pop` ?",
        "a": "Il réapplique le stash le plus récent et le retire de la liste des stashs conservés",
        "x": "git stash apply le garde dans la liste.",
        "wrong": [
          "Il supprime le stash sans l'appliquer, en jetant les changements mis de côté avant en pratique",
          "Il committe le stash avec un message automatique dans l'historique de la branche",
          "Il crée une nouvelle branche à partir du contenu du stash le plus récent conservé, dans cette conception"
        ]
      }
    }
  },
  "git-workflows": {
    "title": "Flux de travail et collaboration",
    "summary": "Branches de fonctionnalité, PR, rebase -i, cherry-pick et étiquettes (tags).",
    "cards": {
      "e79fb98c-f354-413f-bf01-610aef37c399": {
        "q": "Qu'est-ce que le flux de travail par branches de fonctionnalité ?",
        "a": "Chaque changement est développé sur sa propre branche et fusionné via une relecture",
        "x": "Cela garde main livrable et les changements isolés.",
        "wrong": [
          "Tout committer directement sur main, sans aucune branche ni relecture par l'équipe, en règle générale",
          "Une branche par personne pour toujours, chacun travaillant seul sur sa longue branche",
          "Aucune branche du tout : tout le monde modifie les mêmes fichiers en même temps"
        ]
      },
      "1d6a1fee-2bef-44c2-b847-2696bd5e1996": {
        "q": "Qu'est-ce qu'une demande de tirage (merge request) ?",
        "a": "Une proposition de fusionner une branche, avec relecture et discussion avant l'atterrissage",
        "x": "C'est là que se font la relecture de code et les portes CI.",
        "wrong": [
          "Une commande Git qui fusionne deux branches localement sans aucune relecture d'équipe en pratique",
          "Une fusion forcée qui écrase la branche principale avec le contenu de la branche",
          "Une sauvegarde automatique de la branche créée avant chaque fusion vers main ensuite"
        ]
      },
      "eca5dcee-771a-41fd-89ef-836ee82c20e5": {
        "q": "Que permet `git rebase -i` (interactif) ?",
        "a": "Réordonner, écraser (squash), modifier ou supprimer des commits avant de les partager",
        "x": "Nettoyer un historique local désordonné.",
        "wrong": [
          "Pousser en production, en déployant la branche sur le serveur dès la fin du rebase en pratique",
          "Fusionner des branches entre elles en créant un commit de fusion à deux parents",
          "Résoudre les dépôts distants en synchronisant toutes les branches avec le serveur"
        ]
      },
      "4cee1686-befa-4d0a-bf29-c43e99287bbe": {
        "q": "Que fait l'écrasement (squash) de commits ?",
        "a": "Il combine plusieurs commits en un seul commit propre dans l'historique de la branche",
        "x": "Cela donne un seul changement logique et propre dans l'historique.",
        "wrong": [
          "Il divise un commit en morceaux plus petits, un par changement logique du projet",
          "Il supprime tout l'historique de la branche et repart d'un commit initial unique",
          "Il crée une étiquette de version sur le commit le plus récent de la branche locale en pratique"
        ]
      },
      "4fccee72-f644-458c-a562-a00cf502d22d": {
        "q": "Que fait `git cherry-pick <commit>` ?",
        "a": "Il applique un commit précis d'une branche sur votre branche courante de travail",
        "x": "Utile pour les corrections urgentes entre branches.",
        "wrong": [
          "Il fusionne une branche entière, en apportant chaque commit sur votre branche courante",
          "Il supprime un commit de l'historique et réécrit les commits qui le suivent ensuite",
          "Il annule le commit en créant un commit inverse dans l'historique de votre branche"
        ]
      },
      "9d68bd45-fca1-4c50-94ad-c5fcea97816e": {
        "q": "À quoi sert une étiquette (tag) Git ?",
        "a": "À marquer un commit précis, typiquement une version publiée comme v1.2.0 du projet, dans ce système",
        "x": "Les étiquettes annotées stockent un message et un auteur.",
        "wrong": [
          "C'est une branche légère qui suit automatiquement les nouvelles versions du projet",
          "C'est un dépôt distant supplémentaire réservé aux versions publiées pour les clients",
          "C'est la zone de préparation, qui marque les fichiers prêts pour le prochain commit"
        ]
      },
      "b9d2e98e-3169-470d-accc-7457507ec7e1": {
        "q": "Qu'est-ce que « forker » sur une plateforme comme GitHub ?",
        "a": "Créer votre propre copie côté serveur d'un dépôt pour contribuer via demandes de tirage",
        "x": "Courant pour les contributions open source.",
        "wrong": [
          "Supprimer un dépôt de la plateforme d'hébergement, code et historique compris ensuite en pratique",
          "Créer une branche locale de longue durée pour travailler seul sur une fonctionnalité",
          "Un conflit de fusion qui survient quand deux forks modifient les mêmes lignes du code, comme prévu"
        ]
      },
      "46c8fff7-b473-4454-9162-764e7f01358f": {
        "q": "Basé sur le tronc contre GitFlow, en une ligne ?",
        "a": "Tronc : fusions fréquentes vers main derrière des drapeaux ; GitFlow : branches longues",
        "x": "Le tronc convient à la livraison continue.",
        "wrong": [
          "GitFlow : petites fusions fréquentes vers main derrière des drapeaux ; tronc : branches longues",
          "Les deux évitent complètement les branches et travaillent directement sur main toujours, avec cette approche",
          "GitFlow n'a aucune branche : tout se fait sur main avec des étiquettes de version"
        ]
      },
      "b23bd3b1-a025-424f-8e0d-aab5d3b0c6af": {
        "q": "Pourquoi garder les demandes de tirage petites ?",
        "a": "Elles sont plus rapides à relire, moins risquées et plus faciles à annuler ensuite, en usage normal",
        "x": "Les grosses PR cachent des bogues et bloquent la relecture.",
        "wrong": [
          "Pour éviter la CI, qui ne se lance que sur les demandes de tirage volumineuses",
          "Git l'exige : les demandes de tirage ont une limite de taille imposée par l'outil",
          "Pour de plus gros commits, car les grands changements demandent plus de description"
        ]
      },
      "00ada075-9a32-4bd5-aab1-ac9b482c6bcf": {
        "q": "Que fait typiquement une vérification CI sur une PR ?",
        "a": "Elle lance lint/tests/compilation pour que le code cassé ne puisse pas être fusionné",
        "x": "Un garde-fou contre les régressions.",
        "wrong": [
          "Elle déploie en production, en envoyant la branche de la PR directement aux clients en pratique",
          "Elle écrase les commits de la branche en un seul avant la fusion vers main ensuite, dans ce modèle",
          "Elle supprime la branche une fois la demande de tirage fermée par les relecteurs"
        ]
      }
    }
  },
  "git-internals-hygiene": {
    "title": "Fonctionnement interne et bonnes pratiques",
    "summary": "Le modèle d'objets, l'intégrité de l'historique et la sécurité.",
    "cards": {
      "9b40e432-ae12-40c3-80d1-c5e060b07dbc": {
        "q": "Qu'est-ce qui identifie un commit Git ?",
        "a": "Une empreinte cryptographique (SHA-1, en transition vers SHA-256) de son contenu exact, pour ce service",
        "x": "Changez quoi que ce soit et l'empreinte change : falsification visible.",
        "wrong": [
          "Un numéro séquentiel attribué à la création du commit, qui augmente de un à chaque fois",
          "Le nom de l'auteur du commit, combiné à la date et à l'heure de sa création locale",
          "Le nom de la branche sur laquelle le commit a été créé par le développeur du projet"
        ]
      },
      "f7c6a5a0-cb31-4bd0-bc8a-c9703d5d0647": {
        "q": "Quels sont les types d'objets de base de Git ?",
        "a": "blob (contenu de fichier), tree (répertoire), commit et tag (étiquette de version)",
        "x": "Tout est un objet haché dans .git/objects.",
        "wrong": [
          "Des lignes et des tables, comme dans une base de données relationnelle classique du projet",
          "Des branches seulement, qui pointent vers des fichiers stockés hors du dépôt Git local",
          "Des fichiers et des dossiers seulement, sans aucun objet commit dans le modèle interne"
        ]
      },
      "53591451-66e2-40f0-aa0c-14f73d6037c4": {
        "q": "Quelle structure de données est l'historique Git ?",
        "a": "Un graphe orienté acyclique (DAG) de commits reliés à leurs parents dans l'historique, dans l'ensemble",
        "x": "Branches et fusions sont de simples nœuds et arêtes.",
        "wrong": [
          "Une liste chaînée seulement, chaque commit pointant vers exactement un parent unique",
          "Une seule ligne toujours, sans aucune ramification possible dans l'historique du projet",
          "Une table de hachage qui associe chaque fichier à sa dernière version connue du dépôt"
        ]
      },
      "046c3b51-691e-4876-ab7f-61f58a88dfb5": {
        "q": "Pourquoi réécrire l'historique partagé cause-t-il des problèmes ?",
        "a": "Cela change les empreintes des commits : les clones des collaborateurs divergent et cassent",
        "x": "Ne réécrivez que les commits locaux non poussés.",
        "wrong": [
          "Cela ne cause jamais de problèmes, chaque clone mettant ses empreintes à jour tout seul",
          "Cela accélère les choses en raccourcissant l'historique que les clones doivent télécharger en pratique",
          "Cela supprime le dépôt distant et oblige toute l'équipe à recloner le projet en entier"
        ]
      },
      "e7334936-4509-4f53-8d89-0ad3b1bfacac": {
        "q": "Comment garder les secrets hors d'un dépôt ?",
        "a": ".gitignore plus un scanner de secrets pre-commit (gitleaks) ; renouvelez ce qui fuit",
        "x": "L'historique rend un secret committé difficile à effacer.",
        "wrong": [
          "Supprimer le fichier dans un commit ultérieur pour qu'il n'apparaisse plus dans l'arbre",
          "Compter sur Git, qui chiffre les fichiers ressemblant à des identifiants de connexion",
          "Pousser seulement vers un dépôt privé, où les secrets restent cachés des regards extérieurs"
        ]
      },
      "65d160ab-a3b2-46bb-b86c-1603054418d2": {
        "q": "À quoi servent les commits et étiquettes signés ?",
        "a": "À prouver cryptographiquement qui les a écrits, avec des signatures GPG ou SSH valides, dans ce service",
        "x": "Cela protège contre l'usurpation dans l'historique.",
        "wrong": [
          "À la compression, en réduisant le commit et ses objets pour économiser l'espace disque",
          "À des fusions plus rapides, car Git vérifie les signatures avant de fusionner les branches",
          "À des dépôts plus petits, les signatures remplaçant le contenu des commits signés ensuite"
        ]
      },
      "0f684296-7e15-462c-872c-cf7c7f079e09": {
        "q": "À quoi sert Git LFS ?",
        "a": "À stocker les gros fichiers binaires hors de l'historique Git normal, via des pointeurs",
        "x": "Cela garde le dépôt petit et les clones rapides.",
        "wrong": [
          "À chiffrer le dépôt, en brouillant les fichiers pour les seuls détenteurs de la clé",
          "À vérifier les commits avec un linter avant qu'ils n'entrent dans l'historique partagé, en exploitation courante",
          "C'est un modèle de branches pour les gros projets avec beaucoup de contributeurs actifs en pratique"
        ]
      },
      "a54ee342-4447-4c5e-a7c6-b8a891e42d82": {
        "q": "Pourquoi éviter de committer directement de gros binaires ?",
        "a": "Ils gonflent l'historique de chaque clone pour toujours et ralentissent les opérations",
        "x": "Utilisez LFS ou gardez-les hors de Git.",
        "wrong": [
          "Ils ne peuvent pas être committés, Git refusant les fichiers au-dessus d'une limite fixe",
          "Ils sont chiffrés automatiquement, ce qui les rend illisibles pour les autres membres",
          "Aucun inconvénient : les gros binaires se comportent comme les fichiers texte ordinaires"
        ]
      },
      "5d810101-ecfa-4837-921e-7345a03b657c": {
        "q": "Que permet un hook pre-commit ?",
        "a": "Lancer des vérifications (lint, tests, scans de secrets/marqueurs) avant l'enregistrement",
        "x": "Cela attrape les problèmes au point le plus tôt.",
        "wrong": [
          "Déployer le code dès que le commit est enregistré dans l'historique de la branche locale, brièvement",
          "Pousser automatiquement vers le dépôt distant après chaque commit effectué localement",
          "Fusionner les branches automatiquement quand les vérifications passent sans aucune erreur en pratique"
        ]
      },
      "15caeb33-ed76-4b6c-b19f-ceaa849a6c2a": {
        "q": "Pourquoi un bon message de commit est-il précieux ?",
        "a": "Il explique POURQUOI un changement a été fait : inestimable pour déboguer l'historique",
        "x": "Votre futur vous, et les relecteurs, comptent dessus.",
        "wrong": [
          "Il est exigé par Git, qui refuse tout commit sans message détaillé et bien structuré",
          "Il accélère les compilations, un message détaillé aidant le système à compiler plus vite",
          "Il n'a aucune valeur : seul le diff compte pour comprendre l'historique du projet entier"
        ]
      }
    }
  }
};
