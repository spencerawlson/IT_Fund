// Traduction fr-FR (français de France) des leçons Administration Linux —
// source d'auteur uniquement, lue par scripts/export-content.mjs. Ne
// jamais importer depuis le code de l'application : les corps premium
// traduits passent par l'API de contenu avec droit d'accès, comme
// l'anglais (lx-cli, leçon gratuite, est regroupée comme l'anglais).
// Structure strictement parallèle à ../linux.js — le test de parité
// src/i18n/lessonI18n.test.js le vérifie. Les commandes et le code
// restent en anglais ; les commentaires et libellés sont traduits.

const code = (...lines) => lines.join('\n');

/** @type {Record<string, import('../../schema').LessonContent>} */
export default {
  'lx-cli': {
    overview: [
      "La ligne de commande est l'interface native de chaque serveur Linux, conteneur et machine virtuelle cloud que vous toucherez un jour. Les outils graphiques vont et viennent ; le shell est toujours là, scriptable et identique partout. Cette leçon forge les réflexes : savoir où vous êtes, vous déplacer, créer et détruire des fichiers, retrouver des éléments et obtenir de l'aide.",
      "Vous apprendrez les dix commandes qui couvrent quatre-vingt-dix pour cent du travail quotidien — `pwd`, `ls`, `cd`, `cp`, `mv`, `rm`, `mkdir`, `touch`, `find` et `man` — ainsi que les habitudes du shell (complétion par Tab, historique, `sudo !!`) qui distinguent les débutants des opérateurs.",
    ],
    learn: [
      {
        heading: "Où vous êtes et ce qui vous entoure",
        body: [
          "`pwd` affiche votre répertoire de travail sous forme de chemin absolu, à partir de `/` (la racine). Un chemin absolu comme `/etc/ssh/sshd_config` fonctionne depuis n'importe où ; un chemin relatif comme `../logs` ou `docs/report.txt` s'interprète à partir de l'endroit où vous vous trouvez.",
          "`ls` liste le contenu d'un répertoire. Les options que vous utiliserez chaque jour : `-l` pour le format long (permissions, propriétaire, taille, date), `-a` pour afficher les fichiers cachés (dotfiles) et `-h` pour des tailles lisibles par un humain. `cd ~` (ou `cd` tout court) vous ramène chez vous ; `cd -` vous renvoie au répertoire précédent.",
        ],
      },
      {
        heading: "Créer, déplacer et détruire",
        body: [
          "`mkdir -p projects/2026/q1` crée toute la chaîne d'un coup, `touch file` crée un fichier vide ou met à jour ses horodatages, `cp -r` copie des arborescences et `mv` déplace aussi bien qu'il renomme. `rm -rf` supprime récursivement sans rien demander et sans corbeille — la commande la plus redoutée, et pour cause : vérifiez le chemin deux fois avant d'appuyer sur Entrée.",
          '`find /var -name "app.log"` parcourt le système de fichiers à la recherche du nom indiqué. Mettez le motif entre guillemets pour que le shell ne le développe pas en premier. Quand vous oubliez une option, `man <command>` ouvre le manuel intégré (q pour quitter, / pour rechercher) ; pour des exemples rapides, `tldr <command>` se parcourt plus vite.',
        ],
      },
      {
        heading: "Trouver des fichiers et obtenir de l'aide",
        body: [
          "Deux commandes répondent à la plupart des questions du type « où est-il ? ». `find /var/log -name '*.log' -mtime -1` parcourt une arborescence de répertoires par nom, type, taille ou date de modification et peut agir sur ce qu'il trouve (`-exec`, ou `-delete` avec prudence). `locate` interroge un index préconstruit et est beaucoup plus rapide, mais ne connaît que les fichiers qui existaient lors de la dernière exécution de `updatedb`. `which python3` montre quel exécutable votre shell lancera réellement.",
          "Quand vous rencontrez une commande inconnue, la documentation est déjà sur le système. `man ls` ouvre la page de manuel, `ls --help` affiche un résumé court et `apropos compress` recherche un mot-clé dans les descriptions des pages de manuel. La complétion par Tab fait gagner de la saisie et rattrape les fautes de frappe : appuyez une fois sur Tab pour compléter un chemin, deux fois pour lister les possibilités. `history` et Ctrl+R vous permettent de retrouver et de relancer des commandes antérieures au lieu de les retaper.",
        ],
      },
    ],
    examples: [
      {
        title: "Navigation quotidienne",
        code: code(
          'pwd                      # /home/ana — où suis-je ?',
          'ls -la                   # détails + fichiers cachés',
          'cd /var/log && ls -lh   # y aller et inspecter',
          "cd -                     # retour où j'étais",
        ),
        explanation: "Cette boucle de quatre commandes couvre l'essentiel de l'exploration du système de fichiers que vous ferez un jour.",
      },
      {
        title: "La récupération classique après un « permission denied »",
        code: code(
          'mkdir /opt/app           # permission refusée',
          'sudo !!                  # relancer la dernière commande avec sudo',
        ),
        explanation: "`!!` se développe en la commande précédente — le correctif le plus rapide pour un sudo oublié.",
      },
    ],
    cheatSheet: [
      ['pwd', "Afficher le répertoire de travail (chemin absolu)"],
      ['ls -la', "Liste détaillée, fichiers cachés inclus"],
      ['cd ~ / cd -', "Rentrer chez soi / revenir au répertoire précédent"],
      ['mkdir -p a/b/c', "Créer des répertoires imbriqués en une étape"],
      ['cp -r / mv', "Copier des arborescences / déplacer ou renommer"],
      ['rm -rf dir/', "Supprimer récursivement, sans confirmation ni retour en arrière"],
      ['find /var -name "x"', "Rechercher dans le système de fichiers par nom"],
      ['man <cmd> / tldr <cmd>', "Manuel complet / exemples rapides"],
      ['Tab', "Compléter automatiquement commandes, chemins et options"],
      ['sudo !!', "Relancer la commande précédente avec sudo"],
    ],
    further_reading: [
      { title: "Manuel GNU Bash", url: 'https://www.gnu.org/software/bash/manual/bash.html' },
      { title: "Manuel GNU Coreutils", url: 'https://www.gnu.org/software/coreutils/manual/html_node/index.html' },
      { title: "Projet Linux man-pages", url: 'https://man7.org/linux/man-pages/' },
    ],
  },
  'lx-perms': {
    overview: [
      "La sécurité Linux commence par trois lettres : r, w, x. Chaque fichier et chaque répertoire porte neuf bits de permission — lecture, écriture, exécution pour le propriétaire, le groupe et tous les autres — et la plupart des mystères « permission denied » (et la plupart des constats d'élévation de privilèges) remontent jusqu'à eux.",
      "Cette leçon vous apprend à lire couramment la sortie de `ls -l`, à parler les deux dialectes de chmod (numérique comme 755 et symbolique comme `u+x`), à changer le propriétaire avec chown, à prévoir les permissions des nouveaux fichiers avec umask et à comprendre les trois bits spéciaux : SUID, SGID et le bit sticky.",
    ],
    learn: [
      {
        heading: "Lire et régler les neuf bits",
        body: [
          "Dans `-rwxr-xr--`, le `-` initial est le type de fichier, puis viennent le propriétaire (rwx), le groupe (r-x) et les autres (r--). Le mode numérique additionne les valeurs r=4, w=2, x=1 par groupe : 755 donne rwxr-xr-x, 644 donne rw-r--r--. Le mode symbolique est plus chirurgical : `chmod u+x script.sh` ajoute l'exécution pour le seul propriétaire ; `chmod go-w file` retire l'écriture au groupe et aux autres.",
          "`chown ana:devs file` définit le propriétaire et le groupe (root/sudo uniquement). Les nouveaux fichiers reçoivent leurs permissions d'une base (666 pour les fichiers, 777 pour les répertoires) moins l'umask : avec l'umask courant 022, les nouveaux fichiers sont en 644 et les nouveaux répertoires en 755.",
        ],
      },
      {
        heading: "Les bits spéciaux : SUID, SGID, sticky",
        body: [
          "Le SUID (4) sur un exécutable le lance avec les privilèges du propriétaire du fichier — `/usr/bin/passwd` appartient à root, de sorte que chacun peut changer son propre mot de passe en sécurité. Il s'affiche sous forme de `s` : `-rwsr-xr-x`. Le SGID (2) sur un répertoire fait hériter les nouveaux fichiers du groupe du répertoire, parfait pour les dossiers de projet partagés.",
          "Le bit sticky (1) sur un répertoire comme /tmp signifie que tout le monde peut créer des fichiers, mais que seul le propriétaire (ou root) peut les supprimer — il s'affiche sous forme de `t` dans `drwxrwxrwt`. Les binaires SUID accessibles en écriture à tous sont un constat d'audit classique : trouvez-les avec `find / -perm -4000 2>/dev/null`.",
        ],
      },
      {
        heading: "Listes de contrôle d'accès et dépannage",
        body: [
          "Les neuf bits de permission n'admettent qu'un propriétaire, un groupe et tous les autres. Quand il vous faut davantage, par exemple donner à une deuxième équipe un accès en lecture sans changer le groupe, les ACL POSIX ajoutent des entrées par utilisateur ou par groupe : `setfacl -m u:ana:r report.txt` accorde à Ana un accès en lecture, et `getfacl report.txt` affiche la liste complète. Un `+` à la fin du mode dans la sortie de `ls -l` vous indique qu'un fichier possède une ACL.",
          "Quand l'accès est refusé, vérifiez chaque répertoire du chemin, pas seulement le fichier : un utilisateur a besoin de la permission d'exécution (x) sur chaque répertoire parent pour atteindre un fichier qui s'y trouve. `namei -l /srv/app/config.yml` liste le propriétaire et le mode de chaque composant en une seule fois. Rappelez-vous aussi que SELinux ou AppArmor peuvent refuser l'accès même quand les bits de permission l'autorisent ; `ls -Z` affiche les étiquettes SELinux et le journal d'audit enregistre les refus.",
        ],
      },
    ],
    examples: [
      {
        title: "Verrouiller un script de clé de déploiement",
        code: code(
          'chmod 740 deploy.sh      # rwxr----- : propriétaire tout, groupe lecture, autres rien',
          'chown ana:devs deploy.sh',
          'ls -l deploy.sh          # -rwxr----- 1 ana devs ...',
        ),
        explanation: "Le numérique pour les grandes lignes, puis vérification avec ls -l.",
      },
      {
        title: "Un répertoire de projet partagé",
        code: code(
          'mkdir /srv/web && chgrp devs /srv/web',
          'chmod 2770 /srv/web      # rwxrwx--- + SGID : les nouveaux fichiers héritent du groupe devs',
        ),
        explanation: "Le SGID maintient la propriété de groupe cohérente, quel que soit celui qui crée le fichier.",
      },
    ],
    cheatSheet: [
      ['r=4, w=2, x=1', "Additionner par groupe pour obtenir le mode numérique (755, 644, 600)"],
      ['chmod u+x / go-w', "Symbolique : ajouter l'exécution au propriétaire / retirer l'écriture au groupe et aux autres"],
      ['chown user:group file', "Changer le propriétaire et le groupe (root requis)"],
      ['umask 022 → 644/755', "Nouveaux fichiers 666-umask, nouveaux répertoires 777-umask"],
      ['SUID (4, s)', "L'exécutable tourne avec les privilèges du propriétaire du fichier"],
      ['SGID (2, s)', "Sur les répertoires : les nouveaux fichiers héritent du groupe du répertoire"],
      ['Bit sticky (1, t)', "Sur les répertoires : seuls les propriétaires peuvent supprimer leurs fichiers"],
      ['find / -perm -4000', "Traquer les binaires SUID pendant un audit"],
    ],
    further_reading: [
      { title: "GNU Coreutils — Permissions de fichiers", url: 'https://www.gnu.org/software/coreutils/manual/html_node/File-permissions.html' },
      { title: "chmod(1) — page de manuel Linux", url: 'https://man7.org/linux/man-pages/man1/chmod.1.html' },
      { title: "Arch Wiki — Permissions et attributs de fichiers", url: 'https://wiki.archlinux.org/title/File_permissions_and_attributes' },
    ],
  },
  'lx-users': {
    overview: [
      "Chaque processus sur une machine Linux tourne sous un utilisateur, et chaque utilisateur est une ligne dans /etc/passwd. L'identité est le socle sur lequel reposent les permissions, sudo et SSH — et les comptes mal configurés comptent parmi les constats les plus fréquents des audits réels.",
      "Cette leçon couvre les fichiers de comptes (/etc/passwd contre /etc/shadow), la création et la modification d'utilisateurs, les groupes, le mécanisme sudo et son filet de sécurité visudo, ainsi que la différence entre su et sudo — la couche identité derrière le domaine 5 du CISSP.",
    ],
    learn: [
      {
        heading: "Les fichiers de comptes",
        body: [
          "/etc/passwd contient une ligne par utilisateur : nom, UID, GID, répertoire personnel, shell. Les empreintes de mots de passe n'y vivent plus depuis des décennies — elles sont dans /etc/shadow, lisible uniquement par root, aux côtés de la politique de vieillissement (expiration, jours d'avertissement, verrouillage). L'UID 0, c'est root, quel que soit le nom sur la ligne.",
          "Créez des comptes avec `useradd -m ana` (-m construit le répertoire personnel), définissez le secret avec `passwd ana`, inspectez avec `id ana`. Modifiez avec usermod : `-aG` ajoute des groupes (n'omettez jamais -a, sinon vous remplacez tous les groupes supplémentaires), `-L` verrouille le compte sans rien supprimer.",
        ],
      },
      {
        heading: "sudo : le privilège avec une trace écrite",
        body: [
          "`sudo` lance une commande avec des privilèges élevés selon les règles de /etc/sudoers. Il demande votre mot de passe (pas celui de root) et journalise l'invocation — cette piste d'audit est la raison pour laquelle les entreprises le préfèrent aux mots de passe root partagés. Modifiez toujours sudoers avec `visudo` : il valide la syntaxe avant d'enregistrer, car une seule faute de frappe peut verrouiller l'accès de tous les administrateurs.",
          "`su -` bascule vers root (ou un autre utilisateur) et exige le mot de passe de la cible ; `sudo -i` vous donne un shell root avec vos propres identifiants. Préférez les règles fines de sudo (« peut redémarrer nginx ») à la distribution d'un accès root complet chaque fois que vous le pouvez.",
        ],
      },
      {
        heading: "Gérer les comptes en sécurité",
        body: [
          "Le travail quotidien sur les comptes utilise quelques commandes. `usermod -aG docker ana` ajoute Ana à un groupe supplémentaire ; sans `-a`, l'option `-G` remplace tous ses groupes, une erreur fréquente qui retire des accès. `passwd -l ana` verrouille le mot de passe, `chage -l ana` affiche le vieillissement du mot de passe et `userdel -r ana` supprime le compte et son répertoire personnel. `id ana` et `groups ana` montrent à quoi elle appartient, et les changements de groupes ne prennent effet qu'à sa prochaine connexion.",
          "Modifiez les règles sudo avec `visudo`, jamais directement : il vérifie la syntaxe avant d'enregistrer, de sorte qu'une faute de frappe ne peut pas verrouiller sudo pour tout le monde. Préférez déposer des fichiers dans `/etc/sudoers.d/` et accorder des commandes précises plutôt qu'un accès root complet, par exemple `%webops ALL=(root) /usr/bin/systemctl restart nginx`. Consultez `/var/log/auth.log` ou `journalctl _COMM=sudo` pour voir qui a utilisé sudo et pour quoi.",
        ],
      },
    ],
    examples: [
      {
        title: "Intégrer un utilisateur de déploiement",
        code: code(
          'sudo useradd -m -G devs deploy',
          'sudo passwd deploy',
          'id deploy                 # uid=1002(deploy) gid=1002(deploy) groups=1002(deploy),1001(devs)',
        ),
        explanation: "Créer, définir un secret, vérifier — le flux standard de provisionnement de compte.",
      },
      {
        title: "Règle sudo au moindre privilège",
        code: code(
          '# dans sudoers, via visudo :',
          'deploy ALL=(root) NOPASSWD: /usr/bin/systemctl restart webapp',
        ),
        explanation: "Cet utilisateur peut redémarrer exactement un service — pas lancer des commandes arbitraires en root.",
      },
    ],
    cheatSheet: [
      ['/etc/passwd', "Informations de compte (lisible par tous, sans empreintes)"],
      ['/etc/shadow', "Empreintes de mots de passe + vieillissement (root uniquement)"],
      ['UID 0', "Superutilisateur, quel que soit le nom d'utilisateur"],
      ['useradd -m ana', "Créer un utilisateur avec son répertoire personnel"],
      ['usermod -aG grp user', "-a ajoute des groupes (ne l'omettez jamais)"],
      ['usermod -L user', "Verrouiller le compte sans le supprimer"],
      ['visudo', "Modifier sudoers avec validation de la syntaxe"],
      ['su - vs sudo -i', "Exige le mot de passe root contre le vôtre + journalisation"],
    ],
    further_reading: [
      { title: "useradd(8) — page de manuel Linux", url: 'https://man7.org/linux/man-pages/man8/useradd.8.html' },
      { title: "passwd(5) — page de manuel Linux", url: 'https://man7.org/linux/man-pages/man5/passwd.5.html' },
      { title: "Manuel sudo — sudo.ws", url: 'https://www.sudo.ws/docs/man/sudo.man/' },
    ],
  },
  'lx-text': {
    overview: [
      "Sous Linux, tout ce qui compte est du texte : journaux, configurations, sortie des commandes. Les opérateurs qui trouvent les réponses le plus vite sont ceux qui maîtrisent les pipelines : enchaîner de petits outils spécialisés avec des tubes et des redirections jusqu'à ce que les données livrent leurs secrets.",
      "Cette leçon présente la boîte à outils des pipelines : grep pour rechercher, `>`/`>>`/`2>` pour rediriger, cut/sort/uniq/wc pour mettre en forme, et sed/awk pour les tâches que les petits outils ne peuvent pas accomplir. Ce sont exactement les compétences que les analystes SOC utilisent chaque jour sur les journaux.",
    ],
    learn: [
      {
        heading: "Tubes et redirection",
        body: [
          "Le tube `|` relie stdout à stdin : `dmesg | grep -i usb` recherche dans les messages du noyau. `>` écrase un fichier, `>>` y ajoute du contenu — les deux le créent s'il n'existe pas. Chaque processus dispose de trois flux : stdin (0), stdout (1) et stderr (2), donc `2>` capture les erreurs et `command > /dev/null 2>&1` fait taire l'ensemble.",
          "Enchaînez librement : `grep \"Failed\" /var/log/auth.log | cut -d\" \" -f11 | sort | uniq -c | sort -rn` extrait les adresses IP des attaquants des journaux SSH, les compte et les classe. Lisez le pipeline de droite à gauche pour le déboguer : chaque étape transforme le flux.",
        ],
      },
      {
        heading: "La boîte à outils du texte",
        body: [
          "`grep -i` recherche sans tenir compte de la casse, `-r` parcourt récursivement, `-c` compte les lignes correspondantes. `cut -d: -f1` extrait des champs selon un délimiteur ; `sort | uniq -c` compte les doublons (uniq exige une entrée triée) ; `wc -l` compte les lignes. `head`/`tail` affichent un aperçu du début ou de la fin ; `tail -f` suit un journal en direct.",
          "Pour le reste, il y a sed et awk. `sed -i 's/foo/bar/g' file` modifie le fichier sur place (s = substitution, g = global). `awk -F: '{print $1}' /etc/passwd` affiche le premier champ de chaque ligne — $0 désigne la ligne entière, $1/$2 sont les champs, -F définit le délimiteur.",
        ],
      },
      {
        heading: "Un pipeline en pratique : les adresses les plus actives dans un journal web",
        body: [
          "Supposons que vous ayez besoin des dix adresses IP ayant émis le plus de requêtes vers un serveur web. Chaque ligne d'un journal d'accès nginx ou Apache commence par l'adresse IP du client, donc `awk '{print $1}' access.log` l'extrait. `sort` regroupe les adresses identiques, `uniq -c` compte chaque groupe, `sort -rn` trie par nombre décroissant et `head -10` conserve les dix premières. Reliés par des tubes : `awk '{print $1}' access.log | sort | uniq -c | sort -rn | head -10`.",
          "Le même schéma répond à de nombreuses questions en changeant la première étape. `grep ' 404 ' access.log | awk '{print $7}' | sort | uniq -c | sort -rn | head` dresse la liste des pages introuvables les plus demandées. Pour des traitements plus importants ou répétés, `awk` seul peut compter à l'aide d'un tableau associatif, et `sed -n '/10:00/,/10:05/p'` extrait une plage horaire. Construisez les pipelines étape par étape et vérifiez la sortie à chacune d'elles.",
        ],
      },
    ],
    examples: [
      {
        title: "Principales sources d'attaques par force brute contre SSH",
        code: code(
          "grep \"Failed password\" /var/log/auth.log \\",
          "  | awk '{print $(NF-3)}' \\",
          "  | sort | uniq -c | sort -rn | head",
        ),
        explanation: "Filtrer → extraire le champ de l'adresse IP → compter → classer. Le schéma de base du triage des journaux en SOC.",
      },
      {
        title: "Modification d'une configuration sur place",
        code: code(
          "sed -i 's/^#*PasswordAuthentication.*/PasswordAuthentication no/' /etc/ssh/sshd_config",
          "grep -i passwordauthentication /etc/ssh/sshd_config   # vérifier",
        ),
        explanation: "sed réécrit la ligne, qu'elle ait été commentée ou non ; grep confirme le résultat.",
      },
    ],
    cheatSheet: [
      ["cmd1 | cmd2", "Envoie stdout dans stdin de la commande suivante via un tube"],
      ["> (écraser) / >> (ajouter)", "Redirige stdout vers un fichier"],
      ["2> / 2>&1", "Redirige stderr / fusionne stderr dans stdout"],
      ["grep -ri \"pat\" dir/", "Recherche récursive insensible à la casse"],
      ["cut -d: -f1", "Premier champ délimité par :"],
      ["sort | uniq -c | sort -rn", "Compte et classe les doublons"],
      ["sed -i 's/a/b/g' f", "Remplacement global sur place"],
      ["awk -F: '{print $1}'", "Affiche le premier champ ($0 = ligne entière)"],
    ],
    further_reading: [
      { title: "grep(1) — page de manuel Linux", url: "https://man7.org/linux/man-pages/man1/grep.1.html" },
      { title: "gawk(1) — page de manuel Linux", url: "https://man7.org/linux/man-pages/man1/gawk.1.html" },
      { title: "Guide de l'utilisateur de GNU Awk", url: "https://www.gnu.org/software/gawk/manual/html_node/index.html" },
    ],
  },
  'lx-packages': {
    overview: [
      "Les logiciels sous Linux proviennent de dépôts — des collections signées et versionnées qui résolvent les dépendances à votre place. Le gestionnaire de paquets fait la différence entre un système que vous pouvez corriger en une commande et un serveur « flocon de neige » que personne n'ose toucher.",
      "Cette leçon couvre les deux grandes familles (apt/dpkg sous Debian/Ubuntu, dnf/rpm sous RHEL/Fedora) : installation, interrogation, nettoyage, emplacement de définition des dépôts, et pourquoi le dépôt doit être votre première source de logiciels, et en général la seule.",
    ],
    learn: [
      {
        heading: "Les deux familles",
        body: [
          "Debian/Ubuntu : `apt` est l'interface conviviale, `dpkg` l'outil de bas niveau sous-jacent. RHEL/Fedora : `dnf` en façade, `rpm` en dessous. Les verbes se ressemblent : `apt install nginx` / `dnf install nginx`, `apt remove` / `dnf remove`.",
          "`apt update` actualise l'index des paquets (le catalogue de ce qui est disponible) ; `apt upgrade` installe effectivement les versions plus récentes. Lancer upgrade sans update revient à travailler à partir d'une liste périmée — commencez toujours par update.",
        ],
      },
      {
        heading: "Interroger, nettoyer et rester en sécurité",
        body: [
          "Interrogez le système : `dpkg -l | grep ssh` répertorie les paquets installés correspondant à ssh ; `dpkg -S /usr/bin/curl` (ou `rpm -qf`) vous indique quel paquet possède un fichier — précieux lorsqu'un binaire se comporte mal. `apt autoremove` supprime les dépendances orphelines.",
          "Préférez le dépôt de la distribution à un fichier .deb/.rpm téléchargé : les paquets du dépôt sont signés, leurs dépendances sont résolues et — point crucial — ils reçoivent automatiquement les mises à jour de sécurité. Un paquet installé manuellement est un paquet que vous devrez penser à corriger pour toujours.",
        ],
      },
      {
        heading: "Dépôts, clés de signature et épinglage de versions",
        body: [
          "Les paquets proviennent de dépôts répertoriés dans `/etc/apt/sources.list.d/` sous Debian et Ubuntu, ou dans `/etc/yum.repos.d/` sous RHEL et Fedora. Chaque dépôt signe ses métadonnées, et le gestionnaire de paquets refuse les paquets non signés ou mal signés ; c'est ce contrôle qui empêche un miroir falsifié d'installer un logiciel malveillant. N'ajoutez des dépôts tiers que d'éditeurs en qui vous avez confiance, avec leur clé de signature stockée dans `/etc/apt/keyrings/` et référencée par `signed-by`, plutôt que de faire confiance à cette clé pour tous les dépôts.",
          "Sur les serveurs, maîtrisez le moment où les paquets changent. `apt-mark hold nginx` ou `dnf versionlock` maintient un paquet à sa version actuelle jusqu'à ce que vous soyez prêt à tester une mise à niveau. Les mises à jour de sécurité automatiques (`unattended-upgrades` ou `dnf-automatic`) constituent un bon réglage par défaut pour les correctifs de sécurité, tandis que les mises à niveau plus importantes passent d'abord par un environnement de test. Les formats universels tels que Snap et Flatpak embarquent leurs propres dépendances et se mettent à jour indépendamment du gestionnaire de paquets du système.",
        ],
      },
    ],
    examples: [
      {
        title: "Installer et vérifier",
        code: code(
          "sudo apt update && sudo apt install -y nginx",
          "dpkg -l | grep nginx        # confirmer la version installée",
          "dpkg -S /usr/sbin/nginx     # quel paquet possède le binaire",
        ),
        explanation: "Actualisez l'index, installez, puis vérifiez ce que vous avez réellement obtenu.",
      },
    ],
    cheatSheet: [
      ["apt (Debian/Ubuntu) / dnf (RHEL/Fedora)", "Haut niveau : installer, supprimer, mettre à niveau"],
      ["dpkg / rpm", "Bas niveau : interroger et manipuler des paquets individuels"],
      ["apt update → apt upgrade", "Actualiser l'index, puis installer les versions plus récentes"],
      ["dpkg -l | grep x / rpm -qa | grep x", "Répertorier les paquets installés correspondant à x"],
      ["dpkg -S path / rpm -qf path", "Quel paquet possède un fichier"],
      ["apt autoremove", "Supprimer les dépendances orphelines installées automatiquement"],
      ["/etc/apt/sources.list[.d]", "Où les dépôts apt sont définis"],
      ["Préférer le dépôt", "Signé, dépendances résolues, mis à jour automatiquement"],
    ],
    further_reading: [
      { title: "Référence Debian — Gestion des paquets", url: "https://www.debian.org/doc/manuals/debian-reference/ch02.en.html" },
      { title: "Gestion des paquets — documentation d'Ubuntu Server", url: "https://ubuntu.com/server/docs/how-to/software/package-management/" },
      { title: "Documentation de DNF", url: "https://dnf.readthedocs.io/en/latest/" },
    ],
  },
  'lx-systemd': {
    overview: [
      "systemd est le PID 1 de pratiquement toutes les distributions Linux modernes : il démarre le système, supervise les services et collecte leurs journaux. Que vous déployiez une application ou cherchiez pourquoi elle refuse de démarrer, systemctl et journalctl sont les deux commandes qui comptent le plus.",
      "Cette leçon couvre le démarrage, l'arrêt, l'activation et l'inspection des services, la lecture des journaux avec journalctl, l'emplacement des fichiers d'unité, ce qui a remplacé les niveaux d'exécution (runlevels), et les timers systemd — la réponse moderne à cron.",
    ],
    learn: [
      {
        heading: "Services : maintenant ou au démarrage",
        body: [
          "`systemctl status nginx` montre tout : l'état actif, le démarrage ou non au démarrage du système, les dernières lignes du journal et le PID principal. `start`/`stop`/`restart` agissent immédiatement ; `enable`/`disable` contrôlent le comportement au démarrage. `systemctl enable --now nginx` fait les deux en une seule opération.",
          "Les fichiers d'unité personnalisés vont dans /etc/systemd/system/ ; la distribution fournit les siens dans /lib/systemd/system — surchargez-les avec des fichiers drop-in plutôt que de les modifier. Après toute modification, `systemctl daemon-reload` demande à systemd de relire les définitions.",
        ],
      },
      {
        heading: "Journaux et planification",
        body: [
          "journalctl est le lecteur de journaux unifié : `journalctl -u nginx -f` suit un service en direct, `--since \"1 hour ago\"` délimite la fenêtre temporelle, `-p err` ne conserve que les erreurs et au-delà. `systemctl --failed` répertorie tout ce qui est actuellement en état d'échec — la première commande de tout diagnostic « l'application est en panne ».",
          "Les timers systemd sont les successeurs de cron : une unité .timer déclenche une unité .service selon un planning, avec la journalisation journald et la gestion des dépendances intégrées. Les anciens niveaux d'exécution SysV sont désormais des cibles (targets) — `multi-user.target` et `graphical.target` — entre lesquelles on bascule avec `systemctl isolate`.",
        ],
      },
      {
        heading: "Écrire votre propre unité de service",
        body: [
          "Pour exécuter une application comme un service géré, créez un fichier d'unité tel que `/etc/systemd/system/myapp.service`. La section `[Unit]` contient une description et l'ordre de démarrage (`After=network-online.target`) ; `[Service]` définit `ExecStart=/opt/myapp/bin/server`, `User=myapp` et `Restart=on-failure` ; `[Install]` définit `WantedBy=multi-user.target` afin que `systemctl enable` la démarre au démarrage du système. Exécutez `systemctl daemon-reload` après avoir créé ou modifié une unité.",
          "systemd peut aussi confiner le service en quelques lignes : `NoNewPrivileges=yes`, `ProtectSystem=strict`, `ProtectHome=yes`, `PrivateTmp=yes` et `ReadWritePaths=/var/lib/myapp`. `systemd-analyze security myapp` évalue le degré d'exposition d'une unité et répertorie les options qui la renforceraient. Surchargez une unité fournie par un paquet avec `systemctl edit nginx`, qui écrit un fichier drop-in au lieu de modifier l'original de l'éditeur.",
        ],
      },
    ],
    examples: [
      {
        title: "Pourquoi l'application refuse-t-elle de démarrer ?",
        code: code(
          "systemctl --failed              # qu'est-ce qui est en panne ?",
          "systemctl status webapp         # état actif + journaux récents",
          "journalctl -u webapp --since \"15 min ago\" -p err",
        ),
        explanation: "Unités en échec → état de l'unité → journaux filtrés : la séquence de triage standard.",
      },
    ],
    cheatSheet: [
      ["systemctl status <svc>", "État actif/activé + journaux récents"],
      ["start vs enable", "Démarrer maintenant ou au démarrage du système (utilisez --now pour les deux)"],
      ["journalctl -u <svc> -f", "Suivre les journaux d'un service en direct"],
      ["journalctl --since \"1h ago\" -p err", "Erreurs de la dernière heure"],
      ["systemctl --failed", "Répertorier les unités en échec"],
      ["/etc/systemd/system/", "Vos fichiers d'unité (ne modifiez jamais /lib directement)"],
      ["systemctl daemon-reload", "Relire les fichiers d'unité après modification"],
      ["Timer systemd", ".timer déclenche .service — cron avec journalisation"],
    ],
    further_reading: [
      { title: "systemd — manuel freedesktop.org", url: "https://www.freedesktop.org/software/systemd/man/latest/systemd.html" },
      { title: "systemctl — manuel freedesktop.org", url: "https://www.freedesktop.org/software/systemd/man/latest/systemctl.html" },
      { title: "journalctl — manuel freedesktop.org", url: "https://www.freedesktop.org/software/systemd/man/latest/journalctl.html" },
    ],
  },
  'lx-network': {
    overview: [
      "Quand l’application ne peut pas joindre la base de données, les outils réseau vous disent si le problème vient du DNS, du routage, du pare-feu ou du service lui-même. Linux a abandonné depuis longtemps les anciens outils net-tools : cette leçon enseigne la boîte à outils moderne iproute2 et les compétences SSH que tout administrateur à distance utilise au quotidien.",
      "Vous apprendrez `ip` et `ss` (les remplaçants d’ifconfig et de netstat), la lecture de la table de routage, curl pour le débogage HTTP, scp pour le transfert de fichiers, les fichiers qui sous-tendent la résolution de noms et la bonne façon de tester un port.",
    ],
    learn: [
      {
        heading: "La boîte à outils moderne : ip et ss",
        body: [
          "`ip addr` affiche les interfaces et les adresses (`ip -brief addr` pour la vue compacte) ; `ip route` affiche la table de routage, et `ip route get 8.8.8.8` révèle exactement l’interface et l’adresse IP source que le noyau utiliserait. `ss -tulpn` répertorie les sockets TCP/UDP en écoute avec les noms des processus : c’est le netstat moderne, et rapide.",
          "Pour HTTP, `curl -I https://example.com` envoie une requête HEAD et n’affiche que les en-têtes : codes de statut, redirections, bannières du serveur. `ping -c 4 host` envoie quatre échos ICMP (sans option, ping tourne indéfiniment sous Linux). Souvenez-vous : ping ne peut pas tester les ports, car ICMP ne connaît pas la notion de port.",
        ],
      },
      {
        heading: "SSH, copie et résolution de noms",
        body: [
          "`ssh -i ~/.ssh/deploy.pem user@host` se connecte avec une clé précise : c’est la base de l’automatisation et des hôtes de rebond. `scp file.txt user@host:/tmp/` copie par le même canal chiffré (`-r` pour les répertoires ; rsync pour les synchronisations répétées).",
          "La résolution de noms consulte /etc/hosts avant le DNS (l’ordre est défini dans /etc/nsswitch.conf) ; /etc/resolv.conf indique quels serveurs DNS interroger. Pour tester un port TCP, utilisez `nc -vz host 443` : ouvert, refusé ou expiration du délai vous dit si le coupable est le service, le pare-feu ou la route.",
        ],
      },
      {
        heading: "Dépanner une connexion étape par étape",
        body: [
          "Quand un service est injoignable, vérifiez chaque couche à tour de rôle. `ip addr` et `ip route` confirment que l’hôte a une adresse et une route par défaut. Un `ping` vers la passerelle teste le réseau local, et `ping 1.1.1.1` teste le chemin vers l’extérieur. `dig example.com` (ou `resolvectl query`) teste la résolution de noms indépendamment de la connectivité. Si les noms échouent mais que les adresses IP fonctionnent, le problème vient du DNS.",
          "Testez ensuite le port lui-même. Sur le serveur, `ss -tlnp` montre si le service est en écoute et sur quelle adresse ; un service lié à 127.0.0.1 ne peut pas être joint depuis d’autres machines. Depuis le client, `nc -zv server 443` ou `curl -v https://server` teste la connexion TCP et affiche les erreurs TLS. Si le service est en écoute mais que le client ne peut pas se connecter, vérifiez le pare-feu de l’hôte (`ufw status`, `nft list ruleset`) et tout pare-feu réseau entre les deux. `tcpdump -i eth0 port 443` montre si les paquets arrivent, tout simplement.",
        ],
      },
    ],
    examples: [
      {
        title: "Est-ce le DNS, la route ou le service ?",
        code: code(
          "getent hosts db.internal      # le nom se résout-il ?",
          "ip route get 10.0.5.8         # quelle interface / source utiliserions-nous ?",
          "nc -vz 10.0.5.8 5432          # le port PostgreSQL est-il joignable ?",
          "ss -tulpn | grep 5432         # (sur le serveur) quelque chose est-il en écoute ?",
        ),
        explanation: "Résoudre → router → se connecter → écouter : isolez la couche avant de deviner.",
      },
    ],
    cheatSheet: [
      ["ip addr / ip route", "Interfaces et adresses / table de routage (remplace ifconfig/route)"],
      ["ss -tulpn", "Sockets en écoute avec les processus (remplace netstat)"],
      ["curl -I <url>", "En-têtes HTTP uniquement (requête HEAD)"],
      ["ping -c 4 host", "Quatre échos ICMP, puis arrêt"],
      ["ssh -i key user@host", "Se connecter avec une clé privée précise"],
      ["scp [-r] src user@host:dst", "Copier via SSH"],
      ["/etc/hosts → DNS", "Ordre de résolution (voir nsswitch.conf)"],
      ["nc -vz host port", "Tester un port TCP (ping ne peut pas le faire)"],
    ],
    further_reading: [
      { title: "ip(8) — Linux man page", url: "https://man7.org/linux/man-pages/man8/ip.8.html" },
      { title: "ss(8) — Linux man page", url: "https://man7.org/linux/man-pages/man8/ss.8.html" },
      { title: "Documentation réseau du noyau Linux", url: "https://www.kernel.org/doc/html/latest/networking/" },
    ],
  },
  'lx-bash': {
    overview: [
      "Si vous le faites deux fois, scriptez-le. Bash transforme vos connaissances de la ligne de commande, durement acquises, en automatisation répétable : sauvegardes, analyse de journaux, provisionnement, contrôles de santé. C’est aussi le premier langage de la réponse aux incidents, celui vers lequel vous vous tournerez à 3 h du matin.",
      "Cette leçon couvre l’anatomie d’un script (shebang, permissions), les variables et les arguments, les conditions et les boucles, les fonctions, les codes de sortie et les habitudes de sécurité — guillemets, `set -euo pipefail` — qui distinguent les scripts en lesquels vous avez confiance de ceux qui suppriment le mauvais répertoire.",
    ],
    learn: [
      {
        heading: "Anatomie d’un script digne de confiance",
        body: [
          "Commencez par `#!/usr/bin/env bash` (le shebang choisit l’interpréteur de façon portable), rendez-le exécutable avec `chmod +x` et lancez-le avec `./script.sh` : le répertoire courant n’est délibérément pas dans le PATH. `$?` contient le code de sortie de la dernière commande (0 = succès) ; `$@`/`$#` sont les arguments et leur nombre.",
          "La ligne de sécurité `set -euo pipefail` a sa place en tête de tout script qui compte : sortir à la moindre erreur, traiter les variables non définies comme des erreurs et faire échouer un pipeline dès qu’une de ses étapes échoue. Mettez chaque expansion entre guillemets — `\"$file\"`, jamais `$file` — sinon un nom de fichier contenant un espace devient deux arguments.",
        ],
      },
      {
        heading: "Logique : conditions, boucles, fonctions",
        body: [
          "Testez avec `[ ... ]` : `-f` pour les fichiers, `-d` pour les répertoires, `-z` pour les chaînes vides. `for f in *.log; do ...; done` parcourt les motifs glob ; le lecteur ligne par ligne sûr est `while IFS= read -r line; do ...; done < file` — jamais `for line in $(cat file)`, qui massacre les espaces.",
          "Les fonctions regroupent la logique : `backup() { ...; }`. Une fonction « retourne » un statut de sortie via `return N` (0-255) ; les vraies données passent par stdout et se capturent avec `result=$(backup)`. `return \"text\"` ne fait pas ce que vous espérez.",
        ],
      },
      {
        heading: "Entrées, guillemets et vérification de vos scripts",
        body: [
          "La plupart des scripts défaillants échouent sur les guillemets. Mettez toujours les variables entre guillemets, `\"$file\"` plutôt que `$file`, afin que les noms contenant des espaces ou des caractères génériques soient transmis comme un seul argument. Utilisez `\"$@\"` pour transmettre tous les arguments d’un script sans les modifier. Lisez les entrées avec `read -r name` et vérifiez tôt les arguments requis : `[[ $# -eq 1 ]] || { echo \"usage: $0 <dir>\" >&2; exit 2; }`.",
          "Nettoyez derrière vous avec un trap : `tmp=$(mktemp); trap 'rm -f \"$tmp\"' EXIT` supprime le fichier temporaire quelle que soit la façon dont le script se termine. Avant de lancer un script sur un serveur, vérifiez-le avec ShellCheck (`shellcheck deploy.sh`), qui détecte les variables sans guillemets, les variables inutilisées et les erreurs de logique courantes. Lancer avec `bash -x script.sh` affiche chaque commande au moment de son exécution : c’est le moyen le plus rapide de voir où un script déraille.",
        ],
      },
    ],
    examples: [
      {
        title: "Sauvegarde nocturne des journaux",
        code: code(
          "#!/usr/bin/env bash",
          "set -euo pipefail",
          "src=\"/var/log/app\"",
          "dst=\"/backup/app-$(date +%F).tar.gz\"",
          "tar -czf \"$dst\" \"$src\"",
          "echo \"Sauvegardé dans $dst\"",
        ),
        explanation: "Shebang, mode strict, variables entre guillemets, sortie datée : le modèle d’une automatisation fiable.",
      },
      {
        title: "Vérifier chaque hôte d’une liste",
        code: code(
          "#!/usr/bin/env bash",
          "while IFS= read -r host; do",
          "  if ping -c 1 -W 2 \"$host\" > /dev/null 2>&1; then",
          "    echo \"$host est en ligne\"",
          "  else",
          "    echo \"$host est INJOIGNABLE\"",
          "  fi",
          "done < hosts.txt",
        ),
        explanation: "Lecture ligne par ligne, condition sur le code de sortie et sortie claire pour chaque hôte.",
      },
    ],
    cheatSheet: [
      ["#!/usr/bin/env bash", "Shebang : choix portable de l’interpréteur"],
      ["chmod +x + ./script.sh", "Rendre exécutable ; . n’est pas dans le PATH par défaut"],
      ["$? / $@ / $#", "Dernier code de sortie / arguments / nombre d’arguments"],
      ["set -euo pipefail", "Échouer vite : erreurs, variables non définies, échecs de pipeline"],
      ["\"$var\" (toujours entre guillemets)", "Empêche le découpage en mots et l’expansion des motifs"],
      ["[ -f / -d / -z ]", "Tester un fichier / un répertoire / une chaîne vide"],
      ["while IFS= read -r line", "Lecture sûre d’un fichier ligne par ligne"],
      ["return N (0-255)", "Statut de sortie d’une fonction ; les données passent par stdout"],
    ],
    further_reading: [
      { title: "Manuel de référence de Bash — Scripts shell", url: "https://www.gnu.org/software/bash/manual/html_node/Shell-Scripts.html" },
      { title: "Guide avancé de script Bash", url: "https://tldp.org/LDP/abs/html/" },
      { title: "Manuel de référence de Bash — Introduction", url: "https://www.gnu.org/software/bash/manual/html_node/Introduction.html" },
    ],
  },
  'lx-logs': {
    overview: [
      "Quand quelque chose casse, le système a déjà écrit pourquoi : votre travail est de savoir où regarder. Les journaux sont les boîtes noires de Linux : messages de démarrage, événements d’authentification, sortie des services et avertissements du noyau, tous horodatés et en attente.",
      "Cette leçon cartographie les preuves : journald face à /var/log, le suivi des journaux en direct, dmesg pour le noyau et les outils de ressources (df, du, top, ps, ss) qui répondent à « est-ce le disque, la mémoire, le CPU ou le réseau ? » dans les soixante premières secondes d’un incident.",
    ],
    learn: [
      {
        heading: "Où se trouvent les preuves",
        body: [
          "Les services traditionnels journalisent dans /var/log/ (syslog, auth.log, répertoires par service) ; les services systemd journalisent dans le journal — interrogez-le avec journalctl. `tail -f` suit n’importe quel fichier en direct (`-F` survit à la rotation). `dmesg | tail` affiche les messages récents du noyau : événements matériels, problèmes de pilotes et le redouté OOM killer.",
          "Filtrez sans pitié : `journalctl -u nginx --since \"30 min ago\" -p err`, `grep \"Failed password\" /var/log/auth.log | tail`. Pendant un incident, vous voulez la dernière erreur avant la panne, pas tout le fichier.",
        ],
      },
      {
        heading: "Les soixante premières secondes",
        body: [
          "`uptime` donne les charges moyennes (1/5/15 min) ; une charge durablement supérieure à votre nombre de cœurs CPU signifie qu’il y a une file d’attente. `df -h` vérifie l’espace des systèmes de fichiers, `du -sh *` trouve le glouton — et si df dit plein mais que du n’est pas d’accord, vérifiez les inodes avec `df -i`.",
          "`top` (P trie par CPU, M par mémoire) ou `htop` trouve le processus affamé ; `ps aux | grep app` inspecte un service ; `ss -tulpn | grep :8080` confirme ce qui écoute réellement. `strace -p <pid>` trace les appels système quand un processus échoue mystérieusement : il montre chaque fichier qu’il touche.",
        ],
      },
      {
        heading: "Rechercher efficacement dans les journaux",
        body: [
          "Les filtres de journalctl sont le moyen le plus rapide de cerner un événement : `journalctl -u nginx --since '2026-05-12 09:00' --until '09:30'` affiche un service sur une fenêtre de temps, `-p warning` affiche les avertissements et pire, `-b -1` affiche le démarrage précédent (utile après un plantage) et `-o json-pretty` expose chaque champ. Pour les journaux texte classiques, `grep -i error /var/log/syslog | tail -50` et `zgrep` pour les fichiers rotés et compressés couvrent la plupart des besoins.",
          "Les journaux ne sont utiles que s’ils sont conservés et protégés. logrotate compresse et supprime les anciens fichiers selon un calendrier ; vérifiez `/etc/logrotate.d/` pour que les journaux ne remplissent pas le disque. journald ne conserve les journaux qu’en mémoire, sauf si `/var/log/journal` existe ou si `Storage=persistent` est défini. Pour la sécurité, transmettez les journaux à un serveur central ou à un SIEM, afin qu’un attaquant qui obtient root sur l’hôte ne puisse pas effacer discrètement les preuves.",
        ],
      },
    ],
    examples: [
      {
        title: "Exercice « No space left on device »",
        code: code(
          "df -h /                    # quel système de fichiers est plein ?",
          "du -sh /var/* | sort -rh | head   # les plus gros répertoires",
          "df -i /                    # plutôt à court d’inodes ? (des millions de fichiers minuscules)",
          "lsof | grep deleted        # espace retenu par des fichiers supprimés mais ouverts",
        ),
        explanation: "Système de fichiers → répertoires → inodes → fichiers supprimés encore ouverts : la liste de contrôle « disque plein », dans l’ordre.",
      },
    ],
    cheatSheet: [
      ["/var/log/ + journalctl", "Fichiers traditionnels face au journal systemd — vérifiez les deux"],
      ["tail -f file", "Suivre un journal en direct (-F survit à la rotation)"],
      ["dmesg | tail", "Messages du noyau : matériel, pilotes, arrêts OOM"],
      ["df -h / du -sh *", "Espace libre des systèmes de fichiers / tailles des répertoires"],
      ["df -i", "Épuisement des inodes (l’autre « disque plein »)"],
      ["top/htop, ps aux", "Qui dévore le CPU et la mémoire"],
      ["ss -tulpn", "Ce qui écoute réellement sur quel port"],
      ["strace -p <pid>", "Tracer les appels système d’un processus qui se comporte mal"],
    ],
    further_reading: [
      { title: "journalctl(1) — Linux manual page", url: "https://man7.org/linux/man-pages/man1/journalctl.1.html" },
      { title: "rsyslogd(8) — Linux manual page", url: "https://man7.org/linux/man-pages/man8/rsyslogd.8.html" },
      { title: "Systemd/Journal — ArchWiki", url: "https://wiki.archlinux.org/title/Systemd/Journal" },
    ],
  },
  'lx-secure': {
    overview: [
      "Une installation Linux par défaut n’est pas un serveur durci. Cette leçon est la liste de contrôle minimale viable avant qu’une machine touche à Internet : SSH fait correctement, un pare-feu qui refuse par défaut, une protection anti-force brute, des correctifs appliqués promptement et le principe du moindre privilège appliqué aux comptes et aux services.",
      "Ce sont les contrôles derrière les domaines 3 et 7 du CISSP — et exactement les points que les recruteurs sondent quand ils demandent : « comment sécuriseriez-vous un VPS tout neuf ? »",
    ],
    learn: [
      {
        heading: "SSH et la porte d’entrée",
        body: [
          "Passez à l’authentification par clé et désactivez les mots de passe : dans /etc/sshd_config, définissez `PasswordAuthentication no` et `PermitRootLogin no`, puis `systemctl reload sshd`. Protégez la clé privée avec `chmod 600` : SSH refuse les clés lisibles par d’autres plutôt que de risquer leur fuite.",
          "fail2ban surveille les journaux et bannit au niveau du pare-feu les adresses IP après des échecs répétés : c’est l’atténuation standard de la force brute pour SSH. Ne changez le port par défaut qu’en obscurcissement ajouté à de vrais contrôles, jamais à leur place.",
        ],
      },
      {
        heading: "Pare-feu, correctifs, moindre privilège",
        body: [
          "Refusez par défaut le trafic entrant, puis n’ouvrez que ce dont la machine a besoin : `ufw default deny incoming` + `ufw allow 22/tcp` (Ubuntu), ou les zones firewall-cmd sous RHEL. Activez les mises à jour de sécurité automatiques (unattended-upgrades / dnf-automatic) pour que les correctifs ne dépendent pas de la mémoire humaine.",
          "Appliquez le moindre privilège partout : comptes dédiés à faibles privilèges par service (ne lancez jamais les démons en root), règles sudo limitées à des commandes uniques, aucune configuration accessible en écriture à tous. La surveillance d’intégrité des fichiers AIDE/Tripwire alerte ensuite quand les fichiers système changent de façon inattendue : établissez la référence juste après une installation propre.",
        ],
      },
      {
        heading: "Surveiller les intrusions",
        body: [
          "Le durcissement réduit les risques d’effraction ; la surveillance vous dit quand elle se produit. Vérifiez `/var/log/auth.log` (ou `journalctl -u ssh`) à la recherche d’échecs de connexion répétés et de connexions réussies depuis des adresses inattendues. Fail2ban lit ces journaux et bloque temporairement les adresses qui échouent trop souvent. Les commandes `last` et `lastb` répertorient les connexions récentes réussies et échouées.",
          "Pour une visibilité plus profonde, auditd enregistre les événements pertinents pour la sécurité, comme les modifications de `/etc/passwd` ou l’utilisation de commandes privilégiées, selon des règles que vous définissez. Les outils de surveillance d’intégrité des fichiers comme AIDE enregistrent les empreintes des fichiers système et signalent les changements. Combinez-les avec le contrôle d’accès obligatoire (SELinux sur les systèmes de la famille RHEL, AppArmor sous Ubuntu), laissé en mode enforcing plutôt que désactivé, afin qu’un service compromis soit confiné à ce que sa politique autorise.",
        ],
      },
    ],
    examples: [
      {
        title: "Durcir un VPS tout neuf",
        code: code(
          "apt update && apt upgrade -y            # corriger d’abord",
          "ufw default deny incoming               # refus par défaut",
          "ufw allow 22/tcp && ufw enable          # SSH uniquement, puis activation",
          "# /etc/ssh/sshd_config: PasswordAuthentication no, PermitRootLogin no",
          "systemctl reload sshd && apt install -y fail2ban",
        ),
        explanation: "Correctifs → pare-feu → SSH par clés uniquement → protection anti-force brute : la liste de contrôle face à Internet, dans l’ordre.",
      },
    ],
    cheatSheet: [
      ["PasswordAuthentication no", "SSH : clés uniquement, dans sshd_config"],
      ["PermitRootLogin no", "SSH : pas de connexion root directe"],
      ["chmod 600 ~/.ssh/id_rsa", "Clés privées lisibles uniquement par vous"],
      ["ufw default deny incoming", "Pare-feu : tout refuser, puis autoriser le nécessaire"],
      ["fail2ban", "Bannir automatiquement les IP après des échecs de connexion répétés"],
      ["unattended-upgrades", "Correctifs de sécurité sans mémoire humaine"],
      ["Moindre privilège", "Comptes de service, sudo limité, aucune configuration accessible en écriture à tous"],
      ["AIDE / Tripwire", "Surveillance d’intégrité des fichiers contre les altérations"],
    ],
    further_reading: [
      { title: "sshd_config(5) — Linux manual page", url: "https://man7.org/linux/man-pages/man5/sshd_config.5.html" },
      { title: "CIS Benchmark for Ubuntu Linux", url: "https://www.cisecurity.org/benchmark/ubuntu_linux" },
      { title: "SSH Academy — SSH.COM", url: "https://www.ssh.com/academy/ssh" },
    ],
  },
};
