// Traduction fr-FR (français de France, registre « vous ») des leçons
// Git (8/8) — source d'auteur uniquement, lue par
// scripts/export-content.mjs. Ne jamais importer depuis le code de
// l'application : les corps premium traduits passent par l'API de
// contenu avec droit d'accès, comme l'anglais. Structure strictement
// parallèle à ../git.js — le test de parité src/i18n/lessonI18n.test.js
// le vérifie. Les commandes et le code restent en anglais ; les
// commentaires et libellés sont traduits.

/** @type {Record<string, import('../../schema').LessonContent>} */
export default {
  'git-basics': {
    overview: [
      "Tout projet sérieux est une longue discussion avec son propre passé : ce qui a changé, quand, pourquoi et par qui. Git est l'outil qui garde cette discussion honnête. Il enregistre l'historique de vos fichiers comme une chaîne d'instantanés, pour que vous puissiez voyager dans le temps — comparer, revenir en arrière, créer des branches et reconstruire exactement l'état du code à n'importe quel jour qui comptait.",
      "Cette leçon explique ce qui rend Git distribué, comment un dépôt est créé, et les trois zones que traverse chaque modification : le répertoire de travail où vous modifiez, la zone de préparation où vous assemblez un commit, et le dépôt où vit l'historique.",
    ],
    learn: [
      {
        heading: 'Distribué par conception',
        body: [
          "Les anciens systèmes étaient centralisés : un seul serveur détenait l'historique, et vous en empruntiez des morceaux. Git est distribué — lorsque vous clonez un dépôt, vous obtenez l'historique entier, chaque commit jusqu'au premier, sur votre propre machine. Vous pouvez committer, créer des branches, inspecter le journal et comparer des versions sans réseau, parce que le projet complet vit localement dans un répertoire caché .git.",
          "Cette conception a deux conséquences à intérioriser tôt. D'abord, presque tout est rapide, parce que tout est local — aucun aller-retour vers un serveur pour voir les changements d'hier. Ensuite, chaque clone est une sauvegarde complète ; perdez le serveur central et la copie de n'importe quel développeur peut restaurer le projet en entier. Le partage est un acte délibéré et séparé (push et pull), pas quelque chose qui se produit dans votre dos.",
        ],
      },
      {
        heading: 'Les trois zones',
        body: [
          "Une modification dans Git traverse trois endroits. Le répertoire de travail contient les fichiers que vous voyez et modifiez. La zone de préparation (aussi appelée index) est un espace d'attente où vous assemblez précisément ce que le prochain instantané contiendra. Le dépôt est l'historique committé lui-même, stocké dans .git. Vous modifiez dans la première, vous préparez dans la deuxième et vous committez dans la troisième.",
          "La zone de préparation est la partie que les débutants sous-estiment. Elle existe pour qu'un commit soit une unité délibérée et soignée plutôt que « ce qui traînait par là ». Vous pouvez modifier cinq fichiers mais n'en préparer que deux, en committant un seul changement cohérent et en laissant le reste pour plus tard. `git init` crée un nouveau dépôt vide, `git clone <url>` copie un dépôt existant avec tout son historique, et `git status` est votre compagnon constant — il vous dit à tout moment quels fichiers sont non suivis, modifiés ou préparés.",
        ],
      },
      {
        heading: 'Configurer Git et ignorer des fichiers',
        body: [
          "Avant votre premier commit, dites à Git qui vous êtes : `git config --global user.name \"Ana Silva\"` et `git config --global user.email ana@example.com`. Ces informations sont enregistrées dans chaque commit. Parmi les autres réglages utiles : `git config --global init.defaultBranch main` et un éditeur par défaut pour les messages de commit. `git config --list --show-origin` montre chaque réglage et le fichier dont il provient.",
          "Un fichier `.gitignore` liste les motifs que Git ne doit jamais suivre : les produits de compilation (`dist/`, `*.o`), les dépendances (`node_modules/`), les fichiers d'éditeur et, par-dessus tout, les secrets comme `.env`. Ajoutez-le dès le début d'un projet ; ignorer un fichier déjà committé ne le retire pas de l'historique. `git check-ignore -v file` explique quelle règle ignore un fichier, et les modèles de type gitignore.io donnent des listes de départ raisonnables par langage.",
        ],
      },
    ],
    examples: [
      {
        title: 'Premier dépôt',
        code: '$ git init demo && cd demo\n$ echo \'# Démo\' > README.md\n$ git status --short\n?? README.md\n$ git add README.md\n$ git commit -m "Add README"\n$ git log --oneline\na1b2c3d Add README',
        explanation: "Les fichiers passent de non suivis à préparés (git add) puis à committés (git commit). git status vous dit dans quel état se trouve chaque fichier.",
      },
    ],
    cheatSheet: [
      ['VCS distribué', "Chaque clone détient tout l'historique ; travaillez et committez hors ligne"],
      ['Dépôt (.git)', "Dossier caché contenant tout l'historique, les objets, les références et la configuration"],
      ['Répertoire de travail', 'Les fichiers que vous voyez et modifiez réellement'],
      ['Zone de préparation (index)', 'Espace d\'attente pour exactement ce que le prochain commit contiendra'],
      ['git init', 'Créer un nouveau dépôt vide dans le dossier courant'],
      ['git clone <url>', "Copier un dépôt distant, historique complet inclus"],
      ['git status', 'Montrer les fichiers non suivis, modifiés et préparés — votre premier réflexe'],
      ['Instantané, pas diff', "Un commit enregistre l'état du projet, pas seulement les changements de lignes"],
    ],
    further_reading: [
      { title: 'Documentation Git', url: 'https://git-scm.com/doc' },
      { title: 'Pro Git — À propos du contrôle de version', url: 'https://git-scm.com/book/en/v2/Getting-Started-About-Version-Control' },
      { title: 'Pro Git — Installer Git', url: 'https://git-scm.com/book/en/v2/Getting-Started-Installing-Git' },
    ],
  },
  'git-staging-commits': {
    overview: [
      "Un commit est l'atome de l'historique Git : un instantané étiqueté auquel vous pouvez revenir, que vous pouvez comparer ou annuler. Faire de bons commits est une compétence, pas une formalité — un historique propre de petits changements bien décrits est un cadeau pour chaque futur lecteur du projet, à commencer par vous dans six mois.",
      "Cette leçon couvre le cycle préparer-puis-committer, l'inspection de ce que vous êtes sur le point d'enregistrer avec diff, la lecture de l'historique avec log, l'élimination du bruit avec .gitignore, et la règle qui compte le plus : ne jamais committer un secret.",
    ],
    learn: [
      {
        heading: 'Préparer, puis committer',
        body: [
          "`git add <file>` copie les changements actuels d'un fichier dans la zone de préparation ; `git add .` prépare tout ce qui se trouve sous le répertoire courant. Ensuite, `git commit -m \"message\"` enregistre exactement ce qui est préparé — et seulement ce qui est préparé — comme un nouveau commit. Les changements non préparés restent dans votre répertoire de travail, intacts. Ce rythme en deux temps vous permet de diviser un après-midi de modifications désordonnées en plusieurs commits propres et logiques.",
          "Avant de committer, regardez. `git diff` montre les changements non préparés (répertoire de travail contre zone de préparation), et `git diff --staged` montre ce que vous êtes sur le point de committer (zone de préparation contre dernier commit). Relire votre propre diff attrape les lignes de débogage égarées, les suppressions accidentelles et le secret occasionnel avant qu'ils n'entrent dans l'historique. Si vous avez préparé quelque chose par erreur, `git restore --staged <file>` le retire de la zone de préparation en laissant vos modifications intactes.",
        ],
      },
      {
        heading: 'Historique, hygiène et secrets',
        body: [
          "`git log` affiche l'historique des commits, le plus récent d'abord ; `git log --oneline` compresse chaque commit en une seule ligne lisible, et `git show <commit>` déploie un commit en son diff complet. Un bon message de commit explique pourquoi un changement a été fait, pas seulement quoi — le diff montre déjà le quoi. Gardez les commits petits et ciblés pour que chacun puisse être compris, relu et annulé indépendamment.",
          "Un fichier .gitignore liste les motifs que Git ne doit jamais suivre — produits de compilation, dossiers de dépendances comme node_modules, configuration locale et, par-dessus tout, les secrets comme les fichiers .env et les clés privées. C'est capital parce que Git conserve l'historique pour toujours : un mot de passe committé une fois puis « supprimé » dans le commit suivant est toujours dans l'historique, entièrement récupérable. L'habitude est simple et non négociable : les secrets vont dans .gitignore, jamais dans un commit, et tout ce qui fuit doit être renouvelé (rotation), pas seulement retiré.",
        ],
      },
      {
        heading: 'Écrire de bons messages de commit',
        body: [
          "Un message de commit est une note pour un futur lecteur, souvent vous-même, qui essaie de comprendre pourquoi le code a changé. Une convention très répandue est une ligne de résumé courte d'environ 50 caractères à l'impératif (« Fix rounding in invoice totals », pas « Fixed stuff »), une ligne vide, puis un corps qui explique pourquoi le changement était nécessaire et tout ce qui n'est pas évident dans la manière de faire. Le diff montre déjà ce qui a changé.",
          "Gardez chaque commit à un seul changement logique, pour qu'il puisse être relu, annulé ou repris (cherry-pick) indépendamment. Certaines équipes adoptent les Conventional Commits (`feat:`, `fix:`, `docs:`), qui permettent aux outils de générer automatiquement les journaux de changements et les numéros de version. Avant de committer, relisez `git diff --staged` une fois de plus ; c'est la relecture la moins chère qui soit, et elle attrape le code de débogage et les secrets.",
        ],
      },
    ],
    examples: [
      {
        title: "Préparer une partie d'un changement",
        code: '$ git add -p app.py          # choisissez les blocs : y = préparer, n = passer\n$ git diff --staged          # ce qui sera committé\n$ git diff                   # ce qui est encore non préparé\n$ git commit -m "Fix rounding in invoice totals"',
        explanation: "La préparation interactive permet à une session de travail désordonnée de devenir plusieurs commits ciblés, chacun avec un message clair.",
      },
    ],
    cheatSheet: [
      ['git add <file>', "Préparer les changements d'un fichier pour le prochain commit (git add . prépare tout)"],
      ['git commit -m "…"', 'Enregistrer les changements préparés comme un nouveau commit'],
      ['git diff', 'Changements non préparés : répertoire de travail contre zone de préparation'],
      ['git diff --staged', 'Changements préparés : ce que le prochain commit contiendra'],
      ['git log --oneline', "Historique compact, un commit par ligne"],
      ['git restore --staged <f>', "Retirer un fichier de la préparation sans perdre vos modifications"],
      ['.gitignore', 'Motifs que Git ne suit jamais : produits de compilation, dépendances, secrets'],
      ['Règle des secrets', "L'historique est éternel — ne committez jamais de secrets ; renouvelez tout ce qui fuit"],
    ],
    further_reading: [
      { title: 'Pro Git — Enregistrer des changements', url: 'https://git-scm.com/book/en/v2/Git-Basics-Recording-Changes-to-the-Repository' },
      { title: 'Documentation git-add', url: 'https://git-scm.com/docs/git-add' },
      { title: 'Documentation git-commit', url: 'https://git-scm.com/docs/git-commit' },
    ],
  },
  'git-remotes': {
    overview: [
      "Un commit vit sur votre machine jusqu'à ce que vous le partagiez délibérément. Les dépôts distants (remotes) sont le modèle Git des autres copies du dépôt — sur GitHub, GitLab, le serveur d'un collègue — et les commandes push/pull/fetch sont la façon dont votre historique local et l'historique partagé restent synchronisés.",
      "Cette leçon explique ce qu'est un dépôt distant, la différence entre fetch et pull, les branches de suivi qui se souviennent où pousser, et la discipline qui empêche la collaboration de tourner au cauchemar de fusion.",
    ],
    learn: [
      {
        heading: 'Dépôts distants, push et pull',
        body: [
          "Un dépôt distant est une référence nommée vers une autre copie du dépôt. Lorsque vous clonez, Git en ajoute automatiquement un appelé origin, qui pointe vers la source ; `git remote -v` les liste avec leurs URL. `git push` téléverse vos commits locaux vers une branche distante, et `git pull` récupère les commits distants et les fusionne dans votre branche courante. Rien ne traverse le réseau sans que vous le demandiez — vos commits s'accumulent localement jusqu'à ce que vous poussiez.",
          "Le premier push d'une branche définit habituellement son amont (upstream) : `git push -u origin main` téléverse main et enregistre origin/main comme sa branche de suivi, de sorte qu'ensuite un simple `git push` ou `git pull` connaît la cible sans que vous la répétiez. Vous pouvez avoir plus d'un dépôt distant — un motif courant en open source nomme votre propre fork origin et le projet dont vous l'avez forké upstream.",
        ],
      },
      {
        heading: 'Fetch contre pull, et collaborer proprement',
        body: [
          "`git fetch` et `git pull` sont souvent confondus. Fetch télécharge les nouveaux commits du dépôt distant mais ne touche pas à votre branche de travail — il met simplement à jour votre vision de ce que le distant contient, ce qui vous permet d'inspecter les changements entrants avant de les intégrer. Pull, c'est fetch plus une fusion automatique dans votre branche courante. Quand vous voulez regarder avant de sauter, fetch ; quand vous êtes prêt à intégrer, pull.",
          "L'habitude qui évite la douleur est de faire un pull avant de commencer à travailler et de pousser souvent. Commencer la journée sur du code que vos coéquipiers ont changé il y a des heures signifie une réconciliation plus grosse et plus désordonnée plus tard. Et traitez `git push --force` comme une arme chargée : sur une branche partagée, il peut effacer les commits des autres. Si vous devez vraiment réécrire une branche poussée, préférez `--force-with-lease`, qui refuse d'écraser un travail que vous n'avez pas vu — et ne forcez jamais le push d'une branche sur laquelle d'autres construisent.",
        ],
      },
      {
        heading: "Authentification, forks et rester à jour",
        body: [
          "On atteint les dépôts distants en HTTPS ou en SSH. HTTPS utilise un jeton d'accès personnel ou un gestionnaire d'identifiants plutôt que le mot de passe de votre compte ; SSH utilise une paire de clés, la clé publique étant ajoutée à votre compte d'hébergement. `git remote -v` montre l'URL de chaque dépôt distant, et `git remote set-url origin git@github.com:org/repo.git` fait passer un clone de HTTPS à SSH.",
          "Lorsque vous contribuez à un projet vers lequel vous ne pouvez pas pousser, vous le forkez et clonez votre fork comme `origin`, puis ajoutez l'original comme `upstream` : `git remote add upstream https://github.com/org/repo.git`. Pour rester à jour, `git fetch upstream` puis fusionnez ou rebasez `upstream/main` dans votre branche. `git push --force-with-lease` est la façon sûre de mettre à jour une branche après un rebase : il refuse si quelqu'un d'autre a poussé entre-temps.",
        ],
      },
    ],
    examples: [
      {
        title: 'Fetch, inspecter, puis intégrer',
        code: "$ git fetch origin\n$ git log --oneline main..origin/main     # commits que vous n'avez pas encore\n4e5f6a7 Update dependencies\n$ git merge --ff-only origin/main         # ou : git pull --rebase\n$ git push -u origin feature/login        # définir l'amont au premier push",
        explanation: "fetch est toujours sûr : il télécharge sans toucher à vos branches, pour que vous puissiez regarder avant de fusionner.",
      },
    ],
    cheatSheet: [
      ['Dépôt distant (remote)', "Référence nommée vers une autre copie du dépôt ; par défaut origin"],
      ['git push', 'Téléverser les commits locaux vers la branche distante'],
      ['git pull', 'Récupérer les changements distants ET les fusionner dans votre branche'],
      ['git fetch', 'Télécharger les changements distants SANS fusionner — regardez avant de sauter'],
      ['git push -u origin main', "Pousser et définir l'amont pour les prochains push/pull"],
      ['git remote -v', 'Lister les dépôts distants et leurs URL de fetch/push'],
      ['Pull avant de travailler', "Intégrez tôt les changements des autres pour éviter les gros conflits"],
      ['--force-with-lease', "Push forcé plus sûr ; refuse d'écraser un travail non vu"],
    ],
    further_reading: [
      { title: 'Pro Git — Travailler avec les dépôts distants', url: 'https://git-scm.com/book/en/v2/Git-Basics-Working-with-Remotes' },
      { title: 'Documentation git-push', url: 'https://git-scm.com/docs/git-push' },
      { title: 'Documentation git-fetch', url: 'https://git-scm.com/docs/git-fetch' },
    ],
  },
  'git-branching': {
    overview: [
      "Les branches sont le moment où Git cesse d'être un outil de sauvegarde et devient une façon de travailler. Une branche est une ligne de développement bon marché et jetable — essayez une idée, construisez une fonctionnalité, corrigez un bogue — le tout sans déranger la ligne principale stable jusqu'à ce que vous soyez prêt à la fusionner.",
      "Cette leçon explique ce qu'est vraiment une branche (un pointeur mobile), ce que suit HEAD, comment créer des branches et passer de l'une à l'autre, et comment la fusion réunit des historiques divergents — parfois en avance rapide (fast-forward), parfois en vrai commit de fusion.",
    ],
    learn: [
      {
        heading: 'Branches et HEAD',
        body: [
          "Sous le capot, une branche n'est presque rien : un pointeur léger et mobile vers un commit. En créer une ne copie aucun fichier — cela écrit juste une nouvelle référence, ce qui explique pourquoi créer une branche dans Git est instantané et pourquoi vous devriez le faire librement. HEAD est le pointeur vers votre branche courante, et donc vers le commit sur lequel vous vous tenez ; changer de branche déplace HEAD et met à jour votre répertoire de travail pour correspondre.",
          "`git switch -c <name>` (ou l'ancien `git checkout -b <name>`) crée une branche à partir de votre commit courant et vous y déplace. `git branch` liste les branches en marquant la courante ; `git switch main` vous ramène sur main. Le modèle mental est simple et puissant : les commits forment un graphe, les branches sont des notes autocollantes qui pointent vers des commits de ce graphe, et HEAD est la note qui dit « vous êtes ici ».",
        ],
      },
      {
        heading: 'Fusionner les branches',
        body: [
          "`git merge <branch>` intègre les commits d'une autre branche dans celle où vous êtes. Lorsque votre branche courante n'a pas avancé depuis que l'autre s'en est détachée, Git peut simplement faire glisser le pointeur vers l'avant — une fusion en avance rapide, sans commit supplémentaire, parce que l'historique est déjà linéaire. Lorsque les deux branches ont de nouveaux commits, Git effectue une vraie fusion à trois voies et enregistre un commit de fusion à deux parents, qui relie les deux lignes d'historique.",
          "Le rythme quotidien est le suivant : une branche pour chaque fonctionnalité ou correction, des commits jusqu'à ce que ce soit terminé, retour sur main, et fusion de la branche. Cela garde main livrable pendant que le travail avance en isolation, et rend chaque changement relisible comme une unité. Quand une branche est fusionnée et n'est plus nécessaire, `git branch -d <name>` la supprime proprement (n'utilisez -D que pour forcer la suppression d'un travail non fusionné dont vous êtes sûr de vouloir vous débarrasser).",
        ],
      },
      {
        heading: 'Inspecter et ranger les branches',
        body: [
          "`git branch -vv` liste les branches locales avec leur dernier commit et la branche distante que chacune suit, y compris leur avance ou leur retard. `git branch --merged main` montre les branches dont le travail est déjà dans main et qui peuvent être supprimées avec `git branch -d`. `-D` force la suppression d'un travail non fusionné, alors ne l'utilisez que lorsque vous êtes sûr. `git fetch --prune` retire les branches de suivi distant qui ont été supprimées sur le serveur.",
          "`git log --oneline --graph --all` dessine toute la structure des branches dans le terminal, ce qui aide lorsque vous ne savez pas où une branche a commencé ou ce qu'une fusion apportera. `git log main..feature` liste les commits de feature qui ne sont pas encore dans main, et `git diff main...feature` montre les changements que la branche feature a introduits depuis sa divergence.",
        ],
      },
    ],
    examples: [
      {
        title: "Cycle de vie d'une branche de fonctionnalité",
        code: '$ git switch -c feature/search\n# ...commits...\n$ git switch main && git pull\n$ git merge --no-ff feature/search\n$ git branch -d feature/search\n$ git log --oneline --graph -5',
        explanation: "Les branches sont des pointeurs bon marché vers des commits. --no-ff conserve un commit de fusion pour que la fonctionnalité reste visible comme une unité dans l'historique.",
      },
    ],
    cheatSheet: [
      ['Branche', 'Pointeur léger et mobile vers un commit — bon marché à créer'],
      ['HEAD', 'Pointeur vers votre branche courante (et le commit où vous êtes)'],
      ['git switch -c <name>', 'Créer une branche et s\'y déplacer'],
      ['git switch <name>', 'Passer à une branche existante ; met à jour le répertoire de travail'],
      ['git merge <branch>', 'Intégrer une autre branche dans la courante'],
      ['Avance rapide (fast-forward)', "Déplacer le pointeur vers l'avant quand l'historique est linéaire — pas de commit de fusion"],
      ['Commit de fusion', 'Créé quand les deux branches ont divergé ; il a deux parents'],
      ['git branch -d <name>', 'Supprimer une branche fusionnée (-D force la suppression)'],
    ],
    further_reading: [
      { title: 'Pro Git — Les branches en bref', url: 'https://git-scm.com/book/en/v2/Git-Branching-Branches-in-a-Nutshell' },
      { title: 'Documentation git-branch', url: 'https://git-scm.com/docs/git-branch' },
      { title: 'Documentation git-checkout', url: 'https://git-scm.com/docs/git-checkout' },
    ],
  },
  'git-conflicts': {
    overview: [
      "Tôt ou tard, deux branches modifient les mêmes lignes, et Git s'arrête pour vous demander quelle version gagne. Un conflit de fusion n'est pas une erreur — c'est Git qui refuse de deviner. En résoudre un est une compétence routinière et apprenable, et la comprendre dissipe la plupart des peurs que les débutants attachent à la fusion.",
      "Cette leçon explique ce qui cause un conflit, comment lire et résoudre les marqueurs que Git laisse dans un fichier, et le choix plus profond entre fusion (merge) et rebase pour intégrer le travail d'une branche par-dessus une autre.",
    ],
    learn: [
      {
        heading: 'Lire et résoudre un conflit',
        body: [
          "Un conflit se produit lorsque deux branches modifient la même région d'un fichier de façons incompatibles ; Git peut fusionner automatiquement les changements qui touchent des endroits différents, mais les modifications qui se chevauchent, il vous les laisse. Il marque le fichier avec trois délimiteurs : tout ce qui se trouve entre `<<<<<<<` et `=======` est la version de votre branche courante, tout ce qui se trouve entre `=======` et `>>>>>>>` est la version entrante. Vous modifiez la région jusqu'au résultat final correct et supprimez les trois marqueurs.",
          "Une fois que le fichier se lit comme il faut, faites `git add` sur le fichier pour marquer le conflit comme résolu, puis `git commit` (ou `git merge --continue`) pour terminer la fusion. Si vous décidez que tout était une erreur, `git merge --abort` ramène la branche à son état d'avant la fusion. Une leçon durement apprise dans ce projet même : committer un fichier avec les marqueurs de conflit encore dedans casse le code — un hook pre-commit qui recherche `<<<<<<<` est une assurance bon marché.",
        ],
      },
      {
        heading: 'Fusion contre rebase',
        body: [
          "Il y a deux façons d'apporter le dernier travail de main dans votre branche de fonctionnalité. `git merge main` crée un commit de fusion qui joint les historiques, en préservant exactement ce qui s'est passé — branches, fourches et tout le reste. `git rebase main` rejoue plutôt les commits de votre branche un par un par-dessus le main actuel, produisant un historique propre et linéaire, comme si vous étiez parti de main aujourd'hui. Le rebase réécrit vos commits et leur donne de nouvelles empreintes (hashes).",
          "Le compromis est entre honnêteté et propreté, et la règle d'or tranche la plupart des débats : ne rebasez jamais des commits que vous avez déjà poussés et partagés. Réécrire l'historique public change les empreintes sous les pieds de vos collaborateurs et casse leurs clones. Rebasez librement votre propre travail local non poussé pour le ranger avant de le partager ; utilisez la fusion pour intégrer tout ce que les autres ont déjà. Les conflits peuvent aussi survenir pendant un rebase — résolvez, `git add`, puis `git rebase --continue`.",
        ],
      },
      {
        heading: 'Des outils qui facilitent les conflits',
        body: [
          "Définir `git config --global merge.conflictstyle zdiff3` ajoute une troisième section aux marqueurs de conflit montrant la version de l'ancêtre commun, ce qui rend beaucoup plus facile de voir ce que chaque côté a changé. `git mergetool` ouvre un outil de fusion visuel configuré, et la plupart des éditeurs, y compris VS Code, montrent les conflits avec des boutons pour accepter l'un ou l'autre côté, ou les deux. Après la résolution, lancez les tests avant de committer : une fusion sans conflit peut quand même produire du code cassé.",
          "Si vous résolvez le même conflit à répétition, par exemple pendant le rebase d'une branche de longue durée, activez rerere (`git config --global rerere.enabled true`), qui enregistre comment vous avez résolu un conflit et le réapplique automatiquement la fois suivante. Les conflits sont moins nombreux et plus petits lorsque les branches sont de courte durée et fusionnées souvent.",
        ],
      },
    ],
    examples: [
      {
        title: 'Résoudre un conflit de fusion',
        code: "<<<<<<< HEAD\nTIMEOUT = 30\n=======\nTIMEOUT = 60\n>>>>>>> feature/slow-api\n\n# modifiez jusqu'au résultat voulu, retirez les marqueurs :\nTIMEOUT = 60\n$ git add config.py && git commit",
        explanation: "Git marque les deux versions ; vous décidez du résultat correct, puis vous le préparez pour marquer le conflit comme résolu. Lancez les tests avant de committer.",
      },
    ],
    cheatSheet: [
      ['Conflit de fusion', 'Deux branches ont changé les mêmes lignes ; Git vous demande de choisir'],
      ['<<<<<<< ======= >>>>>>>', 'Marqueurs autour des deux versions — modifiez et SUPPRIMEZ les trois'],
      ['Résoudre', 'Modifiez jusqu\'au bon résultat, git add le fichier, puis git commit'],
      ['git merge --abort', "Abandonner et revenir à l'état d'avant la fusion"],
      ['git merge main', "Intégrer avec un commit de fusion ; préserve l'historique vrai"],
      ['git rebase main', 'Rejouer vos commits par-dessus main ; linéaire, nouvelles empreintes'],
      ["Règle d'or", 'Ne rebasez jamais des commits déjà poussés/partagés'],
      ['git rebase --continue', 'Continuer après avoir résolu un conflit en plein rebase'],
    ],
    further_reading: [
      { title: 'Pro Git — Branches et fusions de base', url: 'https://git-scm.com/book/en/v2/Git-Branching-Basic-Branching-and-Merging' },
      { title: 'Documentation git-merge', url: 'https://git-scm.com/docs/git-merge' },
      { title: 'Pro Git — Fusion avancée', url: 'https://git-scm.com/book/en/v2/Git-Tools-Advanced-Merging' },
    ],
  },
  'git-undo': {
    overview: [
      "Le plus grand cadeau de Git est que presque rien n'est vraiment perdu — si vous connaissez la bonne commande. Annuler des changements est toute une boîte à outils, pas un seul bouton, et choisir le mauvais outil est la façon dont les gens perdent réellement du travail. La distinction qui compte le plus : si un changement est encore privé, ou déjà partagé.",
      "Cette leçon couvre l'abandon de modifications, le dé-commit avec reset, l'annulation sûre d'un commit partagé avec revert, la mise de côté du travail avec stash, et le reflog — le filet de sécurité qui peut récupérer des commits que vous pensiez perdus.",
    ],
    learn: [
      {
        heading: 'Restore, reset et revert',
        body: [
          "`git restore <file>` jette les modifications non préparées d'un fichier et le ramène au dernier état committé — destructif, alors soyez sûr. Pour annuler un commit, `git reset` déplace le pointeur de votre branche vers l'arrière ; `--soft HEAD~1` garde les changements préparés (idéal pour re-committer autrement), `--mixed` (le défaut) les garde dans le répertoire de travail non préparés, et `--hard` les jette entièrement. Ce dernier est le tranchant le plus aiguisé de Git : `git reset --hard` peut effacer du travail non committé sans retour possible.",
          "Reset réécrit l'historique, ce qui le rend inadapté aux commits que vous avez déjà poussés. Pour ceux-là, utilisez `git revert <commit>` — il crée un nouveau commit qui annule les changements de la cible, en laissant l'original en place. Parce que revert ne fait qu'ajouter à l'historique plutôt que le réécrire, il est sûr sur les branches partagées, là où reset casserait les clones de vos collaborateurs.",
        ],
      },
      {
        heading: 'Stash et le filet de sécurité reflog',
        body: [
          "`git stash` met de côté vos changements non committés et vous rend un arbre de travail propre — parfait lorsque vous devez changer de branche en pleine réflexion ou faire un pull sans committer un travail à moitié fini. `git stash pop` réapplique le stash le plus récent et le retire de la liste ; `git stash apply` le réapplique mais le conserve. Et `git commit --amend` remplace le dernier commit, ce qui vous permet de corriger son message ou d'y intégrer un fichier oublié — mais évitez d'amender quoi que ce soit que vous avez déjà poussé.",
          "Le reflog est la fonctionnalité qui transforme la plupart des paniques « j'ai perdu mon travail » en une réparation de deux minutes. `git reflog` enregistre partout où HEAD a été — chaque commit, reset, checkout et fusion — même les commits vers lesquels aucune branche ne pointe plus. Après un mauvais `reset --hard`, le reflog liste toujours le commit depuis lequel vous avez reset, et vous pouvez le récupérer. Git supprime très rarement vos commits immédiatement ; le reflog est la façon de les retrouver.",
        ],
      },
      {
        heading: "Choisir l'annulation la plus sûre",
        body: [
          "Avant d'annuler quoi que ce soit, vérifiez si les commits ont été poussés. L'historique local non poussé peut être réécrit librement avec `git reset`, `git commit --amend` ou un rebase interactif. L'historique partagé ne devrait pas être réécrit, parce que les copies des collaborateurs contiennent toujours les anciens commits ; utilisez `git revert`, qui ajoute un nouveau commit annulant le changement, et qui fonctionne même pour les fusions avec `git revert -m 1 <merge>`.",
          "`git reset` a trois modes. `--soft` déplace la branche mais garde vos changements préparés, `--mixed` (le défaut) les garde non préparés, et `--hard` les jette. Le travail non committé perdu à cause de `--hard` est très difficile à récupérer, alors faites un stash ou un commit d'abord. Pour récupérer un seul fichier depuis un commit plus ancien, `git restore --source=<commit> path/to/file` est précis et laisse tout le reste tranquille.",
        ],
      },
    ],
    examples: [
      {
        title: "Choisir la bonne annulation",
        code: "Situation                                 Commande\n----------------------------------------  -------------------------------\nJeter les modifications non préparées     git restore app.py\nRetirer un fichier de la préparation      git restore --staged app.py\nCorriger le message du dernier commit     git commit --amend\nAnnuler un commit poussé en sécurité      git revert <sha>\nRetrouver un commit « perdu »             git reflog",
        explanation: "Ne réécrivez que l'historique non poussé ; pour tout ce qui est partagé, revert crée un nouveau commit qui annule le changement.",
      },
    ],
    cheatSheet: [
      ['git restore <file>', "Jeter les modifications non préparées d'un fichier (destructif)"],
      ['git reset --soft HEAD~1', 'Annuler le dernier commit, garder ses changements préparés'],
      ['git reset --hard', 'Reset et EFFACER les changements de travail/préparés — sans retour'],
      ['git revert <commit>', 'Nouveau commit qui en annule un — sûr pour l\'historique partagé'],
      ['git commit --amend', 'Remplacer le dernier commit (n\'amendez pas les commits poussés)'],
      ['git stash / pop', 'Mettre de côté les changements non committés, puis les réappliquer'],
      ['git reflog', 'Journal de là où HEAD a été — récupérez les commits « perdus »'],
      ['revert contre reset', 'Poussé ? revert. Local seulement ? reset convient'],
    ],
    further_reading: [
      { title: 'Documentation git-reset', url: 'https://git-scm.com/docs/git-reset' },
      { title: 'Documentation git-revert', url: 'https://git-scm.com/docs/git-revert' },
      { title: 'Pro Git — Annuler des choses', url: 'https://git-scm.com/book/en/v2/Git-Basics-Undoing-Things' },
    ],
  },
  'git-workflows': {
    overview: [
      "Les commandes ne sont que la moitié de Git ; l'autre moitié est la façon dont une équipe convient de les utiliser. Un flux de travail (workflow) est la chorégraphie partagée — où le travail se fait, comment il est relu, et comment il atterrit sur la ligne principale — qui permet à beaucoup de gens de changer la même base de code sans chaos.",
      "Cette leçon couvre le flux de travail par branches de fonctionnalité et les demandes de tirage (pull requests), les outils de nettoyage que sont le rebase interactif et le cherry-pick, les étiquettes de version (tags), et les grandes formes du développement basé sur le tronc (trunk-based) contre GitFlow.",
    ],
    learn: [
      {
        heading: 'Branches de fonctionnalité et demandes de tirage',
        body: [
          "Le modèle dominant est simple : chaque changement — une fonctionnalité, une correction — obtient sa propre branche à partir de main, est développé en isolation, et est proposé en retour via une demande de tirage (appelée merge request sur certaines plateformes). Une demande de tirage est l'endroit où se fait la relecture : les coéquipiers lisent le diff, commentent, demandent des changements, et les vérifications d'intégration continue lancent le lint, les tests et la compilation pour que le code cassé ne puisse pas fusionner. Ce n'est que lorsqu'elle est approuvée et au vert que la branche atterrit sur main.",
          "Gardez les demandes de tirage petites. Un changement ciblé de quelques fichiers est relu soigneusement en quelques minutes ; une méga-branche de mille lignes est approuvée sans regarder, cache des bogues et est pénible à annuler. Les petites branches fusionnent souvent, gardent main proche du travail de tout le monde et réduisent les conflits — tout le système fonctionne mieux lorsque chaque unité de changement est quelque chose qu'un humain peut réellement garder en tête.",
        ],
      },
      {
        heading: "Façonner l'historique et les versions",
        body: [
          "Avant de partager une branche, vous pouvez la ranger. `git rebase -i` (rebase interactif) vous permet de réordonner, modifier, supprimer ou écraser (squash) des commits — en pliant « wip », « fix typo » et « actually fix it » en un seul commit propre qui raconte une histoire cohérente. `git cherry-pick <commit>` copie un seul commit d'une branche sur une autre, la façon standard d'appliquer une correction urgente (hotfix) entre branches. Et `git tag v1.2.0` marque un commit précis comme une version, donnant aux humains et aux systèmes de déploiement un nom stable à pointer.",
          "Les équipes choisissent une forme d'ensemble. Le développement basé sur le tronc garde tout le monde à fusionner de petits changements dans main fréquemment, souvent derrière des drapeaux de fonctionnalité (feature flags), ce qui convient à la livraison continue. GitFlow utilise des branches develop et release de plus longue durée avec un chemin plus cérémoniel vers la production, ce qui convient aux versions numérotées et planifiées. Les flux par fork, courants en open source, donnent à chaque contributeur sa propre copie côté serveur depuis laquelle il propose. Il n'y a pas de réponse unique — seulement celle que votre équipe suit réellement.",
        ],
      },
      {
        heading: 'Protéger la branche principale',
        body: [
          "Quel que soit le flux de travail d'une équipe, la branche principale devrait toujours être livrable. Les plateformes d'hébergement l'imposent avec des règles de protection de branche : exiger des demandes de tirage plutôt que des push directs, exiger au moins une relecture approbatrice, exiger que les vérifications CI passent, et exiger que les branches soient à jour avant la fusion. Un fichier CODEOWNERS achemine automatiquement les relectures des chemins sensibles, comme l'infrastructure ou le code d'authentification, vers les bonnes personnes.",
          "Convenez de la façon dont les demandes de tirage sont fusionnées. Un commit de fusion préserve chaque commit et la forme de la branche ; la fusion par squash écrase une branche en un seul commit sur main, donnant un historique propre ; la fusion par rebase rejoue les commits en ligne droite. Beaucoup d'équipes font du squash par défaut. Les commits et étiquettes signés (signature GPG ou SSH) permettent aux relecteurs de vérifier qui a écrit un changement.",
        ],
      },
    ],
    examples: [
      {
        title: 'Flux basé sur le tronc avec une demande de tirage',
        code: '$ git switch -c fix/null-total main\n$ git commit -am "Handle empty cart total"\n$ git push -u origin fix/null-total\n# ouvrir la PR -> la CI lance les tests -> relecture -> fusion squash vers main en un jour\n$ git switch main && git pull && git branch -d fix/null-total',
        explanation: "Les branches de courte durée fusionnées chaque jour gardent les conflits petits ; les fonctionnalités inachevées se cachent derrière des drapeaux plutôt que dans des branches de longue durée.",
      },
    ],
    cheatSheet: [
      ['Flux par branches de fonctionnalité', 'Une branche par changement, fusionnée via relecture — main reste stable'],
      ['Demande de tirage (pull request)', 'Proposition de fusion, avec relecture, discussion et portes CI'],
      ['CI sur une PR', 'Lance lint/tests/compilation pour que le code cassé ne fusionne pas'],
      ['git rebase -i', 'Interactif : réordonner, modifier, supprimer ou écraser des commits avant de partager'],
      ['Squash', 'Plier plusieurs commits en un seul changement propre et logique'],
      ['git cherry-pick <commit>', "Appliquer un seul commit d'une branche sur une autre"],
      ['git tag v1.2.0', 'Marquer un commit comme une version'],
      ['Tronc contre GitFlow', 'Petites fusions fréquentes vers main contre branches de version longue durée'],
    ],
    further_reading: [
      { title: 'Pro Git — Flux de travail avec les branches', url: 'https://git-scm.com/book/en/v2/Git-Branching-Branching-Workflows' },
      { title: 'GitHub Flow', url: 'https://docs.github.com/en/get-started/using-github/github-flow' },
      { title: 'Comparer les flux de travail Git — Atlassian', url: 'https://www.atlassian.com/git/tutorials/comparing-workflows' },
    ],
  },
  'git-internals-hygiene': {
    overview: [
      "Git peut sembler magique jusqu'à ce que vous voyiez la poignée d'idées simples en dessous — et ces idées expliquent pourquoi certaines opérations sont sûres, pourquoi d'autres sont dangereuses, et pourquoi l'historique est si difficile à falsifier. Comprendre le modèle d'objets transforme Git d'un ensemble d'incantations mémorisées en un système sur lequel vous pouvez raisonner.",
      "Cette leçon couvre la façon dont les commits sont identifiés par des empreintes cryptographiques, les quatre types d'objets, le graphe des commits, et les disciplines de bonnes pratiques — garder les secrets dehors, signer les commits, gérer les gros fichiers, et ne jamais réécrire l'historique partagé — qui gardent un dépôt sain et digne de confiance.",
    ],
    learn: [
      {
        heading: "Le modèle d'objets",
        body: [
          "Tout dans Git est un objet haché stocké sous .git/objects. Il y a quatre types : un blob contient le contenu d'un fichier, un tree représente un répertoire (des noms pointant vers des blobs et d'autres trees), un commit pointe vers un tree plus son ou ses commits parents et porte l'auteur et le message, et un tag peut annoter un objet précis. Chaque objet est nommé par une empreinte cryptographique de son contenu — historiquement SHA-1, en transition vers SHA-256.",
          "Le hachage par contenu est ce qui rend l'historique infalsifiable de façon visible : changez un seul octet dans n'importe quel commit et son empreinte change, ce qui change à son tour l'empreinte de chaque descendant. Les commits eux-mêmes forment un graphe orienté acyclique (DAG) — chacun pointant vers ses parents — et les branches et fusions sont simplement des nœuds et des arêtes dans ce graphe. C'est aussi pourquoi réécrire un commit que tout le monde a déjà est si perturbateur : nouveau contenu signifie nouvelles empreintes, et les historiques de vos collaborateurs ne s'alignent plus avec le vôtre.",
        ],
      },
      {
        heading: 'Garder un dépôt en bonne santé',
        body: [
          "La discipline la plus importante est de garder les secrets dehors. Parce que chaque commit est permanent et adressé par contenu, un mot de passe committé vit dans l'historique même après que vous l'avez « supprimé » — alors utilisez .gitignore plus un scanner de secrets comme gitleaks dans un hook pre-commit, et si quelque chose fuit, renouvelez l'identifiant plutôt que de faire confiance à un nettoyage. Pour la provenance, signer les commits et les étiquettes avec GPG ou SSH prouve cryptographiquement qui les a écrits, en défendant contre l'usurpation dans le journal.",
          "Quelques habitudes de plus gardent les dépôts rapides et sains. Les gros binaires gonflent l'historique de chaque clone pour toujours, alors stockez-les avec Git LFS, qui garde des pointeurs légers dans Git et les octets ailleurs. Écrivez des messages de commit qui expliquent le pourquoi, parce que les futurs débogueurs les liront. Et traitez la règle d'or comme sacrée : ne réécrivez jamais l'historique qui a été partagé. Le nettoyage local avant de pousser est du bon artisanat ; réécrire l'historique public est la façon de casser tout le monde en aval de vous.",
        ],
      },
      {
        heading: 'Gros fichiers, secrets et maintenance du dépôt',
        body: [
          "Git stocke chaque version de chaque fichier pour toujours, alors les gros fichiers binaires rendent les clones lents et les dépôts énormes. Git LFS stocke les gros fichiers comme les images, les modèles et les jeux de données sur un serveur séparé et ne garde que de petits fichiers pointeurs dans le dépôt. Suivez les motifs avec `git lfs track \"*.psd\"` avant de les committer.",
          "Si un secret est committé, traitez-le comme compromis et révoquez-le immédiatement ; puis retirez-le de l'historique avec `git filter-repo` (le remplaçant recommandé de `git filter-branch`) ou BFG, et forcez le push, en sachant que les clones et forks existants détiennent toujours l'ancien historique. Empêchez-le la fois suivante avec un scanner de secrets pre-commit comme gitleaks. `git gc` emballe les objets et nettoie, et `git fsck` vérifie l'intégrité du dépôt.",
        ],
      },
    ],
    examples: [
      {
        title: "Regarder à l'intérieur d'un objet commit",
        code: '$ git cat-file -p HEAD\ntree 9b2c...\nparent 4e5f...\nauthor Ana <ana@example.com> 1715500000 +0000\ncommitter Ana <ana@example.com> 1715500000 +0000\n\nAdd README\n$ git cat-file -p 9b2c...\n100644 blob 7d1e...    README.md',
        explanation: "Un commit pointe vers un tree (une liste de répertoire), qui pointe vers des blobs (contenus de fichiers), le tout adressé par empreinte. Changez n'importe quel octet et chaque empreinte au-dessus change.",
      },
    ],
    cheatSheet: [
      ['Empreinte de commit', 'Empreinte cryptographique (SHA-1 → SHA-256) du contenu — falsification visible'],
      ["Types d'objets", 'blob (fichier), tree (répertoire), commit, tag'],
      ['DAG', "L'historique est un graphe orienté acyclique de commits reliés à leurs parents"],
      ['Secrets dehors', '.gitignore + un scanner (gitleaks) ; renouvelez tout ce qui fuit'],
      ['Commits signés', "Les signatures GPG/SSH prouvent la paternité, déjouent l'usurpation"],
      ['Git LFS', "Stocke les gros binaires hors de l'historique via des pointeurs"],
      ['Bons messages', 'Expliquez POURQUOI — inestimable pour déboguer l\'historique plus tard'],
      ["Règle d'or", "Ne réécrivez jamais l'historique partagé ; rangez seulement le travail local"],
    ],
    further_reading: [
      { title: 'Pro Git — Plomberie et porcelaine', url: 'https://git-scm.com/book/en/v2/Git-Internals-Plumbing-and-Porcelain' },
      { title: 'Documentation git-gc', url: 'https://git-scm.com/docs/git-gc' },
      { title: 'Pro Git — Les objets Git', url: 'https://git-scm.com/book/en/v2/Git-Internals-Git-Objects' },
    ],
  },
};
