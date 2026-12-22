// Traduction fr-FR (français de France, registre « vous ») des decks
// Terraform tf-iac-basics … tf-prod-security (9 decks, 93 cartes,
// 3 puzzles) — tranche cartes du 2026-12-22, qui accompagne les
// leçons Terraform traduites (9/9). SOURCE D'AUTEUR UNIQUEMENT :
// lue par scripts/export-content.mjs via cardsI18n.js ; ne jamais
// importer depuis le code de l'application (les réponses premium
// ne doivent pas entrer dans le bundle public). Règle de l'UUID
// partagé : chaque traduction recouvre l'UUID anglais de la même
// carte (la progression est clé par UUID), jamais un nouvel UUID
// ni un rev augmenté. Commandes, code et acronymes restent en
// anglais. Rangs de longueur de la bonne réponse quasi uniformes,
// dans le garde-fou 20–30 % de l'exportateur. Titres et résumés
// repris de la tranche catalogue.
// Authoring source only — exporter-read; shared-UUID overlays, see cardsI18n.js.
export default {
  "tf-iac-basics": {
    "title": "Bases de l'IaC et de Terraform",
    "summary": "Ce qu'est l'infrastructure en tant que code et la place de Terraform.",
    "cards": {
      "08df06f3-5cf2-4015-a277-d65a15391023": {
        "a": "Une infrastructure gérée via des fichiers de configuration",
        "q": "Qu'est-ce que l'infrastructure en tant que code (IaC) ?",
        "wrong": [
          "Un langage de programmation pour écrire des applications",
          "Un fournisseur cloud, louant des serveurs à l'heure",
          "Un type de machine virtuelle"
        ],
        "x": "La configuration est versionnée, relue et reproductible comme le code applicatif."
      },
      "0d0ea476-5035-4f8e-831e-520b48b494ea": {
        "a": "Déclaratif — vous décrivez l'état final souhaité, ici",
        "q": "Terraform est-il déclaratif ou impératif ?",
        "wrong": [
          "Impératif — vous listez chaque étape dans l'ordre",
          "Les deux également, moitié déclaratif et moitié impératif",
          "Ni l'un ni l'autre ; il est événementiel, réagissant aux changements, dans ces conditions"
        ],
        "x": "Vous dites *quoi* vous voulez ; Terraform détermine les étapes pour y arriver."
      },
      "1650c52d-a7bd-4640-ac22-2f6f7086d697": {
        "a": "HCL (HashiCorp Configuration Language), dans ce contexte",
        "q": "Quel langage la configuration Terraform utilise-t-elle ?",
        "wrong": [
          "YAML, le format de données basé sur l'indentation",
          "Python, le langage de programmation généraliste, dans la situation décrite",
          "XML, le langage de balisage à chevrons"
        ],
        "x": "HCL est lisible par l'humain ; Terraform peut aussi lire du JSON (.tf.json)."
      },
      "e6556757-a2a2-49dd-82ea-ebd6f4edc6c3": {
        "a": ".tf (ici)",
        "q": "Quelle extension de fichier les configurations Terraform utilisent-elles ?",
        "wrong": [
          ".yaml",
          ".tfstate",
          ".hcl uniquement"
        ],
        "x": "Terraform charge chaque fichier .tf du répertoire de travail et les fusionne."
      },
      "303ac50d-df63-42f5-b4ae-df4d3852ddb5": {
        "a": "Un plugin qui permet à Terraform de gérer une plateforme précise (AWS, Azure, Kubernetes…), dans les déploiements typiques",
        "q": "Qu'est-ce qu'un fournisseur Terraform ?",
        "wrong": [
          "Le compte cloud et les identifiants dans lesquels Terraform déploie",
          "Un backend distant",
          "Un module réutilisable"
        ],
        "x": "Les fournisseurs exposent ressources et sources de données pour leur API."
      },
      "76e8ba74-f8cf-4f38-b077-73cbc02b7774": {
        "a": "Il s'authentifie auprès de l'API cible",
        "q": "Que fait un fournisseur avec vos identifiants ?",
        "wrong": [
          "Il les stocke dans l'état pour toujours, en texte clair",
          "Il les envoie par e-mail à HashiCorp pour garde",
          "Rien ; Terraform est hors ligne, n'appelant jamais d'API"
        ],
        "x": "Les identifiants viennent des variables d'environnement, de fichiers partagés ou du bloc provider — ne les codez jamais en dur."
      },
      "e78a8fe2-d938-4a97-8e9e-25f8eefdd8a9": {
        "a": "Pas besoin de comprendre la plateforme cloud",
        "q": "Lequel n'est PAS un bénéfice de l'IaC ?",
        "wrong": [
          "Des environnements reproductibles, identiques à chaque construction",
          "Des changements relisables par les pairs, relus comme le code applicatif",
          "Une infrastructure sous contrôle de version, suivie dans l'historique Git"
        ],
        "x": "L'IaC apporte versionnage, répétabilité et relecture — mais vous devez toujours connaître la plateforme."
      },
      "e3213fc5-1615-4921-8a7d-1dd492702515": {
        "a": "La même configuration converge de façon répétée vers le même état",
        "q": "Qu'est-ce que l'« idempotence » dans Terraform ?",
        "wrong": [
          "Exécuter apply une seule fois, plus jamais ensuite",
          "Tout supprimer à chaque exécution, repartant de zéro",
          "Randomiser les noms de ressources, de nouveaux à chaque fois"
        ],
        "x": "Un second apply sans changement de configuration est sans effet."
      },
      "c43ced08-7e3a-4824-b33c-ec22eba6b100": {
        "a": "Dans un fichier d'état (terraform.tfstate)",
        "q": "Où Terraform enregistre-t-il ce qu'il a créé ?",
        "wrong": [
          "Dans le fournisseur uniquement",
          "Dans les fichiers .tf",
          "Il ne suit rien du tout"
        ],
        "x": "L'état relie votre configuration aux ID de ressources réelles."
      },
      "4d336141-6707-4429-b010-609957c0dc1c": {
        "a": "Terraform provisionne l'infrastructure (état déclaratif) ; Ansible la configure (procédural)",
        "q": "Terraform vs Ansible, en une ligne ?",
        "wrong": [
          "Ansible provisionne l'infrastructure (état déclaratif) ; Terraform la configure (procédural), comme typiquement mis en œuvre",
          "Ansible provisionne, Terraform configure",
          "Les deux ne gèrent que des conteneurs"
        ],
        "x": "Ils sont complémentaires : Terraform construit le serveur, Ansible y installe le logiciel."
      },
      "c63ce83e-3ec8-4a65-b792-3ff26bbedff5": {
        "a": "Un bloc décrivant un objet d'infrastructure",
        "q": "Qu'est-ce qu'une « ressource » Terraform ?",
        "wrong": [
          "Un identifiant, un secret utilisé pour s'authentifier, en règle générale",
          "Une commande CLI, tapée dans le terminal",
          "Un fichier journal, enregistrant tout ce qui s'est passé"
        ],
        "x": "Par ex. une aws_instance, un enregistrement DNS, un bucket de stockage."
      }
    }
  },
  "tf-core-workflow": {
    "title": "Le flux de travail principal",
    "summary": "init → plan → apply, ainsi que fmt, validate et destroy.",
    "cards": {
      "339d83b4-37cc-432c-9b56-4fbc6af45068": {
        "a": "Initialise le répertoire de travail, télécharge les fournisseurs",
        "q": "Que fait `terraform init` ?",
        "wrong": [
          "Crée les ressources, construisant l'infrastructure réelle",
          "Supprime l'état, effaçant le registre de tout ce qui est suivi",
          "Formate votre code, arrangeant indentation et espacement"
        ],
        "x": "Exécutez-la d'abord, puis à nouveau chaque fois que fournisseurs, modules ou backend changent."
      },
      "62bff052-4350-42f9-b401-ec2784af082a": {
        "a": "Montre les changements que Terraform ferait",
        "q": "Que fait `terraform plan` ?",
        "wrong": [
          "Applique les changements, créant et mettant à jour les ressources",
          "Télécharge les fournisseurs, récupérant les plugins du registre",
          "Détruit tout, supprimant toutes les ressources suivies"
        ],
        "x": "Un essai à blanc : il compare la configuration souhaitée à l'état actuel."
      },
      "aabf03fb-f2da-41f6-9581-bb7ddb075426": {
        "a": "Exécute le plan pour créer, mettre à jour ou supprimer des ressources réelles",
        "q": "Que fait `terraform apply` ?",
        "wrong": [
          "Prévisualise seulement les changements",
          "Initialise seulement le répertoire",
          "Reformate les fichiers"
        ],
        "x": "Elle montre le plan et demande confirmation sauf si -auto-approve est défini."
      },
      "1c5bb109-2f78-451e-b24e-b6e0019af8a8": {
        "a": "Supprime toutes les ressources suivies dans l'état, ici",
        "q": "Que fait `terraform destroy` ?",
        "wrong": [
          "Supprime seulement le fichier d'état, gardant les ressources",
          "Supprime les fichiers .tf, effaçant la configuration",
          "Redémarre les ressources, relançant chaque instance"
        ],
        "x": "C'est un `apply` vers un état souhaité vide ; elle montre aussi un plan d'abord."
      },
      "d02821ec-99bc-4c8c-b2a5-bee370f77fdf": {
        "a": "Réécrit les fichiers de configuration au style canonique",
        "q": "Que fait `terraform fmt` ?",
        "wrong": [
          "Valide la syntaxe, vérifiant que la configuration s'analyse",
          "Formate le fichier d'état, arrangeant sa mise en page JSON",
          "Planifie les changements, prévisualisant ce qui arriverait"
        ],
        "x": "Garde les diffs propres ; exécutez-la (ou -check) en CI."
      },
      "7ebdcc22-57ab-45fe-a99a-027612e52235": {
        "a": "Vérifie que la configuration est syntaxiquement valide",
        "q": "Que fait `terraform validate` ?",
        "wrong": [
          "Vérifie que les ressources cloud existent, appelant les API en direct",
          "Applique la configuration, créant des ressources réelles",
          "Télécharge les modules, les récupérant du registre"
        ],
        "x": "Elle ne parle à aucun fournisseur et ne vérifie pas l'infrastructure réelle."
      },
      "26a153f4-d9d1-4abb-8977-c478b60a21e0": {
        "a": "Une ressource sera créée",
        "q": "Dans la sortie de `plan`, que signifie un `+` ?",
        "wrong": [
          "Mise à jour sur place, modifiant la ressource existante",
          "Destruction",
          "Aucun changement"
        ],
        "x": "`~` signifie mise à jour sur place, `-` destruction, `-/+` remplacement."
      },
      "7d604b62-c7a8-42eb-874e-3e422f1a6810": {
        "a": "Détruite et recréée (remplacée), ici",
        "q": "Dans la sortie de `plan`, que signifie `-/+` ?",
        "wrong": [
          "Mise à jour sur place, modifiée sans être remplacée",
          "Créée uniquement, sans rien détruire",
          "Détruite uniquement, rien n'est créé pour la remplacer"
        ],
        "x": "Un argument immuable modifié force le remplacement."
      },
      "b6798689-6448-4fdb-bdb7-f25ecae47e89": {
        "a": "terraform plan -destroy",
        "q": "Comment prévisualiser une destruction sans la faire ?",
        "wrong": [
          "terraform destroy --dry (dans l'ensemble)",
          "terraform validate",
          "terraform init -destroy (en termes simples)"
        ],
        "x": "Elle montre exactement ce qui serait retiré."
      },
      "68e753e6-e27b-459b-ac37-82e056bdc353": {
        "a": "Saute la confirmation interactive « yes »",
        "q": "Que fait `-auto-approve` sur apply ?",
        "wrong": [
          "Formate automatiquement le code, arrangeant l'indentation",
          "Approuve une pull request, la fusionnant dans main",
          "Annule en cas d'erreur, défaisant l'apply échoué"
        ],
        "x": "Utile en CI ; dangereux en interactif — elle applique immédiatement."
      },
      "74426fd9-eaa9-4e1f-b57b-096e956b21de": {
        "a": "Pour qu'`apply` exécute exactement ce plan relu, ici",
        "q": "Pourquoi enregistrer un fichier de plan (`terraform plan -out`) ?",
        "wrong": [
          "Pour formater le plan, arranger sa mise en page et son espacement",
          "Pour chiffrer l'état, le brouillant avec une clé",
          "Cela n'a aucun effet, le fichier de plan est ignoré, comme pratique standard"
        ],
        "x": "Garantit que ce que vous avez relu est ce qui est appliqué."
      }
    },
    "puzzles": {
      "79d3697e-a2cf-4b0a-8d2b-40ecc8c7b25c": {
        "items": [
          "terraform init",
          "terraform validate",
          "terraform plan",
          "terraform apply"
        ],
        "prompt": "Mettez le flux Terraform de base dans l'ordre pour une première exécution.",
        "x": "init télécharge les fournisseurs et configure le backend, validate vérifie la configuration, plan prévisualise le changement, apply le rend réel."
      },
      "b924b0a4-ed3c-4ad3-9611-20d451343bf3": {
        "prompt": "Combien de ressources un plan affichant « 2 to add, 1 to change, 0 to destroy » applique-t-il au total (add + change + destroy) ?",
        "x": "Un plan résume les actions : 2 créations + 1 mise à jour + 0 suppression = 3 actions de ressources."
      }
    }
  },
  "tf-resources": {
    "cards": {
      "34ace0a2-7d4d-42a9-b897-2de6995ff9f8": {
        "a": "Les arguments sont des entrées que vous définissez ; les attributs sont des valeurs exportées après création",
        "q": "Différence entre un argument et un attribut ?",
        "wrong": [
          "Les attributs sont des entrées que vous définissez ; les arguments sont des valeurs exportées après création, en règle générale",
          "Les attributs sont des entrées",
          "Les arguments sont en lecture seule"
        ],
        "x": "Par ex. vous définissez `ami` ; vous lisez l'`id` exporté."
      },
      "45be9f67-9ab4-4d44-a8b3-236a2ff0b010": {
        "a": ">= 5.1 et < 6.0 (mises à jour mineures et correctifs dans 5.x), en fonctionnement de routine",
        "q": "Qu'autorise la contrainte `~> 5.1` ?",
        "wrong": [
          ">= 5.1.0 et < 5.2.0 (correctifs seulement), tel que couramment configuré dans ce type de déploiement",
          "Exactement 5.1.0, aucune autre version, dans la configuration de production décrite dans la question",
          "Toute version 5.1 ou supérieure, y compris 6.x, dans le cas de figure présenté dans cette leçon"
        ],
        "x": "L'opérateur pessimiste ne laisse augmenter que la partie la plus à droite indiquée : ~> 5.1 autorise 5.x à partir de 5.1 ; ~> 5.1.0 n'autoriserait que 5.1.x."
      },
      "46b5b449-3d5c-4587-9590-5dcf58953cf4": {
        "a": "Pour les dépendances cachées, non exprimées par des références",
        "q": "Quand avez-vous besoin de `depends_on` ?",
        "wrong": [
          "Sur chaque ressource qui a des dépendances, en fonctionnement normal de production",
          "Jamais — il est déprécié, retiré de Terraform, comme prévu, en général",
          "Uniquement dans les variables, jamais sur de vraies ressources, ici"
        ],
        "x": "Il force un ordre que Terraform ne peut pas déduire."
      },
      "4d28581c-01c8-45a9-9c3a-4a35704a7454": {
        "a": "Le type de ressource (aws_instance) et un nom local (web)",
        "q": "Quelles sont les deux étiquettes dans `resource \"aws_instance\" \"web\" {}` ?",
        "wrong": [
          "Fournisseur et région",
          "Module et variable",
          "Deux tags appliqués à l'instance, dans la configuration décrite ici"
        ],
        "x": "Ensemble, ils forment l'adresse aws_instance.web."
      },
      "6e95a24a-152a-4c2e-a7b0-79eb8fffab25": {
        "a": "Les réglages propres de Terraform : versions et backend",
        "q": "À quoi sert le bloc `terraform` ?",
        "wrong": [
          "Déclarer des ressources, l'infrastructure à construire",
          "Définir des variables, des entrées que la configuration acceptera",
          "Écrire des sorties, des valeurs exposées après l'apply"
        ],
        "x": "Il configure l'outil, pas l'infrastructure."
      },
      "94475f78-e5ef-4ca1-8fa3-636eb0d63f01": {
        "a": "Les nouvelles versions ne peuvent pas casser silencieusement votre configuration",
        "q": "Pourquoi épingler les versions de `required_providers` ?",
        "wrong": [
          "Pour rendre init plus rapide, en téléchargeant moins à chaque fois, en usage courant",
          "Terraform refuse d'initialiser sans épingles",
          "Pour cacher les identifiants, garder les secrets hors du code, en fonctionnement normal de production"
        ],
        "x": "Épinglez avec des contraintes de version comme \"~> 5.0\"."
      },
      "acfa9c88-61e1-483b-8833-61d5a6523ce6": {
        "a": "Une dépendance déduite d'une ressource qui en référence une autre",
        "q": "Qu'est-ce qu'une dépendance implicite ?",
        "wrong": [
          "Une dépendance que vous devez toujours déclarer à la main",
          "Un plugin fournisseur, téléchargé quand init s'exécute",
          "Une référence circulaire, deux ressources ayant chacune besoin de l'autre, en tant que telle"
        ],
        "x": "Terraform construit un graphe et ordonne la création automatiquement."
      },
      "bcfd0c3f-2c7a-4bc7-94ff-2a181fa580f6": {
        "a": "<type>.<name>.<attribute>, par ex. aws_vpc.main.id (tel qu'utilisé couramment)",
        "q": "Comment référencez-vous l'attribut d'une autre ressource ?",
        "wrong": [
          "Juste le nom de la ressource, par ex. main, dans le cas de figure présenté dans cette leçon",
          "var.<name>",
          "module.<name> uniquement, dans la configuration de production décrite dans la question"
        ],
        "x": "Référencer un attribut crée aussi une dépendance implicite."
      },
      "be70f029-4800-4388-912b-15f298956082": {
        "a": "Une recherche en lecture seule d'informations extérieures",
        "q": "Qu'est-ce qu'une source de données ?",
        "wrong": [
          "Une ressource que Terraform crée, la gérant dans l'état",
          "Un fichier de variables, contenant des valeurs pour la configuration",
          "Un backend, stockant l'état à distance pour l'équipe"
        ],
        "x": "Par ex. data \"aws_ami\" \"latest\" trouve un ID d'image existant."
      },
      "fef118ca-f941-4442-aca3-84f0daea76fd": {
        "a": "data.<type>.<name>.<attribute>",
        "q": "Comment référencez-vous une source de données ?",
        "wrong": [
          "<type>.<name>",
          "var.<name>",
          "data.<name> uniquement, en général"
        ],
        "x": "Par ex. data.aws_ami.latest.id."
      }
    },
    "summary": "Blocs de ressources, références, dépendances et lecture de l'infrastructure existante.",
    "title": "Ressources et sources de données"
  },
  "tf-variables": {
    "cards": {
      "0760bf4b-6d16-4b9c-880f-8ce6058b3c10": {
        "a": "var.<name>",
        "q": "Comment référencez-vous une variable d'entrée ?",
        "wrong": [
          "variable.<name>",
          "input.<name>",
          "$<name>"
        ],
        "x": "Par ex. var.region."
      },
      "3cc9dc84-3150-4c53-932d-cb8339a8a720": {
        "a": "Une expression nommée calculée une fois et réutilisée, référencée sous local.<name>",
        "q": "Qu'est-ce qu'une valeur `local` ?",
        "wrong": [
          "Une variable d'entrée que les appelants définissent avec -var, en fonctionnement normal de production",
          "Un alias de fournisseur",
          "Une entrée du fichier d'état, dans la configuration de production décrite dans la question"
        ],
        "x": "Les valeurs locales réduisent la répétition ; ce ne sont pas des entrées."
      },
      "5ab10b06-440a-4f7f-93f3-3ce662b7e285": {
        "a": "Une valeur qu'une configuration expose après l'apply",
        "q": "Qu'est-ce qu'un `output` ?",
        "wrong": [
          "Une entrée du module, fournie par l'appelant",
          "Une ligne de journal, affichée pendant l'exécution de l'apply",
          "Un réglage de backend, où l'état est stocké à distance"
        ],
        "x": "Affichée par `terraform output` ; utilisée pour relier les modules entre eux."
      },
      "76d90681-db2c-4046-b12a-b5af4a0de4d2": {
        "a": "Marquez la variable ou la sortie `sensitive = true`",
        "q": "Comment cachez-vous une valeur sensible dans la sortie CLI ?",
        "wrong": [
          "Chiffrez le fichier .tf, en brouillant toute la configuration",
          "Utilisez un commentaire, notant qu'elle est secrète",
          "Renommez-la secret_, en préfixant le nom de la variable, en réalité"
        ],
        "x": "Elle est masquée dans la sortie du plan/apply (mais toujours stockée dans l'état)."
      },
      "7c0437ba-9e7d-4012-b399-2ec073631571": {
        "a": "Préfixez-la avec TF_VAR_, par ex. TF_VAR_region=us-east-1",
        "q": "Comment définissez-vous une variable depuis une variable d'environnement ?",
        "wrong": [
          "ENV_region, la variable d'environnement simple",
          "TERRAFORM_region, la variable d'environnement plus longue",
          "var.region dans le shell, tapé avant que la commande ne s'exécute"
        ],
        "x": "Pratique pour les secrets et la CI."
      },
      "875b8b38-f8a3-4b3a-a62f-a4da41000132": {
        "a": "Interdit null, pour qu'une valeur par défaut soit toujours utilisée",
        "q": "Que fait `nullable = false` sur une variable ?",
        "wrong": [
          "La rend requise, aucune valeur par défaut n'est autorisée, en pratique",
          "La rend sensible, cachée dans la sortie CLI, dans le cas de figure présenté dans cette leçon",
          "Autorise null explicitement, remplaçant la valeur par défaut, en général"
        ],
        "x": "Empêche null de se propager dans les ressources."
      },
      "886044d5-47e7-4226-9535-d41fd0b40439": {
        "a": "Non — l'état la stocke toujours en texte clair",
        "q": "`sensitive = true` chiffre-t-il la valeur dans l'état ?",
        "wrong": [
          "Oui, entièrement chiffrée, AES-256 dans le fichier d'état",
          "Oui, avec AES-256, un chiffrement fort partout",
          "Il la garde hors du fichier d'état"
        ],
        "x": "Utilisez un backend distant chiffré et des contrôles d'accès restreints."
      },
      "e13e865a-7fce-4b74-bb13-954d6e9f9248": {
        "a": "terraform.tfvars (et *.auto.tfvars)",
        "q": "Quel fichier est chargé automatiquement pour les valeurs de variables ?",
        "wrong": [
          "variables.tf, où les variables sont déclarées",
          "main.tf, où les ressources sont habituellement déclarées",
          "outputs.tf, où les sorties sont habituellement déclarées"
        ],
        "x": "Les autres fichiers .tfvars ont besoin de -var-file."
      },
      "ea8213e6-3633-42af-948f-313c1ef0706d": {
        "a": "Un bloc `variable \"name\" {}`, facultativement avec type, valeur par défaut et description (en pratique standard)",
        "q": "Comment déclarez-vous une variable d'entrée ?",
        "wrong": [
          "Un bloc `locals` listant chaque entrée avec sa valeur par défaut, dans le cas de figure présenté dans cette leçon",
          "Un bloc `output`",
          "Un bloc de ressource"
        ],
        "x": "Référencez-la sous var.name."
      },
      "f99578fa-6cee-41ff-a7cc-41349f241351": {
        "a": "string, number, bool, list, set, map, object et tuple",
        "q": "Quels types de variables pouvez-vous déclarer ?",
        "wrong": [
          "Seulement string et number ; les listes et maps sont non typées, dans le cas présent",
          "Seulement les maps",
          "N'importe lesquels, non typés seulement"
        ],
        "x": "Les contraintes de type attrapent les erreurs tôt."
      },
      "fff2759f-bbb8-43d4-8525-d897ef076d52": {
        "a": "Terraform la demande, ou échoue en mode non interactif",
        "q": "Que se passe-t-il si une variable n'a pas de valeur par défaut et qu'aucune valeur n'est fournie ?",
        "wrong": [
          "Elle vaut null par défaut sans avertissement",
          "L'apply est sauté, rien n'est créé ni changé, dans ce cas",
          "Elle utilise une chaîne vide, comme si vous en aviez tapé une"
        ],
        "x": "Fournissez des valeurs via -var, un fichier .tfvars ou des variables d'environnement."
      }
    },
    "summary": "Paramétrer les configurations avec des entrées, des valeurs locales et des sorties.",
    "title": "Variables, sorties et valeurs locales"
  },
  "tf-expressions": {
    "cards": {
      "0313a04f-1104-46a3-bf79-5a2818f6b3fd": {
        "a": "jsondecode(str) — transforme le texte JSON en une valeur Terraform, en fonctionnement quotidien",
        "q": "Comment lisez-vous une valeur depuis une chaîne JSON ?",
        "wrong": [
          "parsejson(str), renvoyant une map de chaînes",
          "fromjson()",
          "read_json()"
        ],
        "x": "jsonencode() va dans l'autre sens."
      },
      "25d00f6f-38be-46c4-8d67-fbc289d84d45": {
        "a": "Transforme une collection en une autre",
        "q": "Que fait une expression `for` ?",
        "wrong": [
          "Boucle sur une ressource, créant une copie par élément",
          "Déclare une variable, une entrée pour la configuration",
          "Importe l'état, amenant des ressources sous gestion"
        ],
        "x": "Utilisez { } pour construire une map au lieu d'une liste."
      },
      "3eb48bfc-416a-40f3-8864-2fb29f7b27e9": {
        "a": "Le nombre d'éléments (en règle générale)",
        "q": "Que renvoie `length()` pour une liste ?",
        "wrong": [
          "Le dernier élément, l'élément final de la liste",
          "Un booléen, vrai ou faux selon l'entrée",
          "La somme, additionnant tous les éléments ensemble"
        ],
        "x": "Fonctionne aussi sur les maps et les chaînes."
      },
      "465ba209-488a-43a8-838d-dc912789d350": {
        "a": "Intégrer une expression dans une chaîne avec ${ ... }",
        "q": "Qu'est-ce que l'interpolation de chaînes dans HCL ?",
        "wrong": [
          "Utiliser + pour joindre des chaînes, en les concaténant ensemble",
          "Le format %s, des espaces réservés remplis plus tard",
          "Des modèles backtick, des littéraux de chaînes à la JavaScript"
        ],
        "x": "Par ex. \"web-${var.env}\". Évitez-la là où une référence nue fonctionne."
      },
      "7182024d-2bf6-49d0-a61b-cad90806f2ff": {
        "a": "Le premier argument non null, non vide",
        "q": "Que renvoie `coalesce(a, b, c)` ?",
        "wrong": [
          "Le dernier argument, quoi qu'il vienne à la fin",
          "Une concaténation, joignant tous les arguments ensemble",
          "Toujours le premier argument, même s'il est null"
        ],
        "x": "Idéal pour « utilise ceci, sinon replie-toi sur cela »."
      },
      "778882f9-27ed-437d-a534-ba194520bdc7": {
        "a": "Renvoie le premier argument qui s'évalue sans erreur",
        "q": "Que fait la fonction `try()` ?",
        "wrong": [
          "Réessaie un apply échoué, en l'exécutant une fois de plus",
          "Attrape les erreurs du fournisseur, en les gérant gracieusement",
          "Valide les types, en vérifiant que les valeurs correspondent à leurs types déclarés"
        ],
        "x": "Utile pour les attributs facultatifs/peut-être manquants."
      },
      "7ecf3255-30c9-49a8-8896-3e5a93486aa6": {
        "a": "La valeur de la map pour la clé, ou la valeur par défaut si absente",
        "q": "Que fait `lookup(map, key, default)` ?",
        "wrong": [
          "Trouve une ressource, en cherchant dans le fichier d'état",
          "Lit l'état, en chargeant l'enregistrement d'infrastructure enregistré",
          "Valide un type, en vérifiant qu'une valeur correspond à son type déclaré"
        ],
        "x": "Préférez map[key] avec une clé connue ; lookup ajoute un repli."
      },
      "88620fb3-b765-465f-b889-7d4a5f1d7ebe": {
        "a": "Rend un fichier modèle avec les variables données en une chaîne, en pratique standard",
        "q": "Que fait `templatefile(path, vars)` ?",
        "wrong": [
          "Lit le fichier d'état",
          "Formate un fichier modèle au style canonique",
          "Crée une ressource"
        ],
        "x": "Utilisé pour user-data, fichiers de configuration, documents de politique."
      },
      "a80a2f15-ec05-4303-9d3b-f0b351989d4b": {
        "a": "Une liste de l'attribut id de chaque instance de cette ressource",
        "q": "Que vous donne l'expression splat `aws_instance.web[*].id` ?",
        "wrong": [
          "L'id de la première instance seulement, dans la configuration décrite ici",
          "Une seule chaîne",
          "Le nombre count"
        ],
        "x": "Raccourci pour [for i in aws_instance.web : i.id]."
      },
      "a8e5e07a-32a6-475c-bd29-c6f15560662e": {
        "a": "condition ? true_value : false_value",
        "q": "Quelle est la syntaxe conditionnelle ternaire de Terraform ?",
        "wrong": [
          "Des blocs if/else, branchant sur une condition",
          "Des instructions switch, correspondant à un cas parmi plusieurs",
          "cond(a, b, c), un appel de fonction à trois arguments"
        ],
        "x": "Par ex. var.prod ? \"m5.large\" : \"t3.micro\"."
      }
    },
    "summary": "Conditions, expressions for et fonctions intégrées.",
    "title": "Expressions et fonctions"
  },
  "tf-state-backends": {
    "cards": {
      "027370fe-f085-4340-badf-36b51e385504": {
        "a": "Quand l'infrastructure réelle change hors de Terraform, en divergeant de l'état, dans cette configuration",
        "q": "Qu'est-ce que la « dérive » ?",
        "wrong": [
          "Un fichier .tf corrompu",
          "Une mise à niveau de fournisseur qui change les schémas de ressources",
          "Un état verrouillé"
        ],
        "x": "Un plan (ou un refresh) la détecte ; l'apply la réconcilie."
      },
      "10550ca4-45da-4dae-bff0-52448c526633": {
        "a": "Où l'état est stocké et comment les opérations s'exécutent",
        "q": "Qu'est-ce qu'un backend Terraform ?",
        "wrong": [
          "Un fournisseur cloud, louant serveurs et stockage à l'heure",
          "Un registre de modules, listant les modules réutilisables, pour la plupart des charges",
          "Un système CI, exécutant des tests à chaque push"
        ],
        "x": "Par ex. le backend s3 stocke l'état dans un bucket."
      },
      "31cb9bf0-67de-45c0-b4e2-8dbdc1b327f8": {
        "a": "Lire les sorties de l'état d'une autre configuration",
        "q": "Que vous permet de faire `terraform_remote_state` ?",
        "wrong": [
          "Éditer un autre état, en changeant ses ressources directement",
          "Fusionner deux états, en les combinant en un fichier",
          "Verrouiller le backend, en bloquant tout le monde dehors"
        ],
        "x": "Une façon en lecture seule de partager des valeurs entre piles."
      },
      "640cacf0-ef20-49da-95bf-095f8e85c3cc": {
        "a": "Vous pouvez corrompre la correspondance ; utilisez les commandes d'état à la place",
        "q": "Pourquoi ne JAMAIS éditer terraform.tfstate à la main ?",
        "wrong": [
          "Il est chiffré",
          "Il est en lecture seule de toute façon",
          "Les éditions à la main sont recommandées, le fichier est fait pour être édité directement"
        ],
        "x": "Utilisez terraform state mv/rm/import et le plan pour réconcilier."
      },
      "7db82bab-d36c-44d7-b25f-bb5354ddaac2": {
        "a": "Non — il contient des secrets ; utilisez un backend distant",
        "q": "Le fichier d'état devrait-il être commité dans git ?",
        "wrong": [
          "Oui, toujours, commitez-le avec le code",
          "Seulement le .tf.json, la forme JSON de la configuration",
          "Oui, mais chiffré dans git, à l'abri des regards indiscrets"
        ],
        "x": "Ajoutez terraform.tfstate* à .gitignore."
      },
      "b92e0317-621b-4865-be16-ed2951a9c5ce": {
        "a": "Empêche deux applies de modifier le même état",
        "q": "Pourquoi le verrouillage d'état est-il important ?",
        "wrong": [
          "Il chiffre le code, en brouillant la configuration",
          "Il accélère l'apply, en exécutant les changements en parallèle",
          "Il épingle les fournisseurs, en verrouillant leurs versions en place"
        ],
        "x": "Par ex. le backend S3 verrouille maintenant avec un fichier de verrou S3 (use_lockfile, Terraform 1.10+) ; l'ancien verrouillage par table DynamoDB est déprécié."
      },
      "c36ba81a-ef01-4f0e-af42-a9603b924a1b": {
        "a": "Chaque adresse de ressource que Terraform suit dans l'état",
        "q": "Que montre `terraform state list` ?",
        "wrong": [
          "Les fichiers .tf, le code source de la configuration",
          "Le plan, l'aperçu des changements à venir",
          "Les versions des fournisseurs, quels plugins sont installés exactement"
        ],
        "x": "Un inventaire rapide des ressources gérées."
      },
      "d6e4d4fc-9c72-4fd7-a637-a427b6f13f6e": {
        "a": "Retire une ressource de l'état, en gardant la vraie",
        "q": "Que fait `terraform state rm <addr>` ?",
        "wrong": [
          "Supprime la vraie ressource, en la démolissant dans le cloud",
          "L'importe, en l'amenant sous la gestion de Terraform, sur cette base",
          "Renomme le fichier, en changeant le nom du fichier .tf"
        ],
        "x": "Terraform arrête alors de la gérer."
      },
      "d8679082-a074-4a93-9452-1465aea98c14": {
        "a": "Pour que tout le monde partage une source de vérité et que les exécutions ne s'écrasent pas entre elles",
        "q": "Pourquoi les équipes devraient-elles utiliser un état distant au lieu d'un fichier local ?",
        "wrong": [
          "Les plans s'exécutent plus vite contre un backend distant",
          "C'est requis par HCL",
          "Pour éviter d'écrire des fournisseurs"
        ],
        "x": "L'état local sur les ordinateurs portables diverge et fait fuiter des secrets."
      },
      "e983262b-3aac-40c0-afbe-41a96c4aaa37": {
        "a": "Renomme l'adresse d'une ressource dans l'état",
        "q": "Que fait `terraform state mv` ?",
        "wrong": [
          "La déplace vers une autre région, à travers le cloud",
          "Télécharge l'état, en le récupérant depuis le backend",
          "Applique les changements, en créant et mettant à jour des ressources"
        ],
        "x": "Évite un détruire/recréer inutile quand vous renommez."
      }
    },
    "summary": "État distant, verrouillage et importance de l'état.",
    "title": "État et backends"
  },
  "tf-modules": {
    "cards": {
      "56001ff0-b726-4f76-9788-33c04a334388": {
        "a": "Des fichiers .tf réutilisables avec des entrées et des sorties, en usage ordinaire",
        "q": "Qu'est-ce qu'un module Terraform ?",
        "wrong": [
          "Un plugin fournisseur, téléchargé pendant l'apply",
          "Une seule ressource, un objet dans le cloud",
          "Un fichier d'état, suivant tout ce que Terraform gère"
        ],
        "x": "Chaque configuration est elle-même le « module racine »."
      },
      "560da7ec-8a02-4f4d-9a28-fd4dcbbe5319": {
        "a": "Un bloc `module \"name\" { source = \"...\" }`",
        "q": "Comment appelez-vous un module ?",
        "wrong": [
          "Un bloc de ressource, déclarant l'infrastructure à construire",
          "Une commande import, amenant des ressources sous gestion",
          "Une source de données, une recherche d'informations en lecture seule"
        ],
        "x": "Référencez ses sorties sous module.name.<output>."
      },
      "751724c5-09bd-4e6f-b5ae-cf468edea214": {
        "a": "Une unité cohésive et réutilisable avec un contrat d'entrée/sortie clair",
        "q": "Qu'est-ce qui fait une bonne frontière de module ?",
        "wrong": [
          "Un par ressource toujours",
          "Un module géant qui contient tout l'environnement",
          "Un par fournisseur"
        ],
        "x": "Par ex. un module « vpc », pas « toute la prod »."
      },
      "8ba80daf-260b-4f11-966d-220085876730": {
        "a": "Pour que les nouvelles versions du module ne puissent pas changer votre infrastructure",
        "q": "Pourquoi épingler une `version` de module ?",
        "wrong": [
          "Pour le rendre public, en le publiant ouvertement",
          "Les modules ne peuvent pas être versionnés, ils n'ont pas de versions",
          "Pour sauter init, en évitant l'étape de téléchargement"
        ],
        "x": "Les contraintes de version fonctionnent comme celles des fournisseurs."
      },
      "a41f6c7c-3938-4cf3-ac58-01130fcdca60": {
        "a": "Déclarez un `output` dans le module",
        "q": "Comment exposez-vous une valeur d'un module à son appelant ?",
        "wrong": [
          "Un bloc variable, déclarant une entrée pour le module",
          "Une valeur locale, une expression nommée calculée une fois",
          "Un alias de fournisseur, une seconde configuration pour un fournisseur"
        ],
        "x": "Le parent lit module.<name>.<output>."
      },
      "b17ade22-c9f2-4f33-820b-cf49a7582aa2": {
        "a": "Oui — les modules se composent en un arbre",
        "q": "Un module peut-il appeler d'autres modules ?",
        "wrong": [
          "Non, seule la racine le peut, les enfants restent plats",
          "Seulement deux niveaux, la racine et une couche enfant",
          "Seulement les modules du registre, jamais les locaux"
        ],
        "x": "Gardez l'imbrication peu profonde pour la lisibilité."
      },
      "c0acd622-b7f8-4707-bc50-a089584822f1": {
        "a": "Module racine ; transmettez les fournisseurs aux enfants si nécessaire",
        "q": "Où la configuration du fournisseur devrait-elle vivre ?",
        "wrong": [
          "Dans chaque module enfant, chacun avec sa propre copie",
          "Dans le fichier d'état, aux côtés des enregistrements de ressources eux-mêmes",
          "Dans .tfvars, avec les autres valeurs de variables"
        ],
        "x": "Les modules enfants ne devraient pas définir leurs propres blocs provider pour un usage normal."
      },
      "c1ee3d62-fd6a-45a7-a230-0800722e99c6": {
        "a": "Définissez ses entrées comme arguments dans le bloc module",
        "q": "Comment transmettez-vous des données DANS un module ?",
        "wrong": [
          "Via les sorties, des valeurs que le module expose",
          "Via le backend, où l'état est stocké",
          "Les modules ne prennent pas d'entrées, ils sont entièrement autonomes"
        ],
        "x": "Le module les lit sous var.<name>."
      },
      "cabd00b4-995a-4042-aee9-bb5d98f71727": {
        "a": "Un catalogue public de fournisseurs et modules réutilisables",
        "q": "Qu'est-ce que le registre Terraform ?",
        "wrong": [
          "Un backend d'état, stockant l'état à distance pour l'équipe",
          "Un outil CI, exécutant des tests à chaque push",
          "Le cache CLI, stockant les fournisseurs téléchargés localement"
        ],
        "x": "registry.terraform.io ; les modules vérifiés sont marqués."
      },
      "ee555124-0d89-450e-99c9-26525bc39fff": {
        "a": "Un chemin local, une adresse de registre, une URL git, etc.",
        "q": "Qu'accepte l'argument `source` ?",
        "wrong": [
          "Seulement des chemins locaux dans le dépôt",
          "Seulement le registre",
          "Un nom de fournisseur"
        ],
        "x": "Par ex. \"./modules/vpc\" ou \"terraform-aws-modules/vpc/aws\"."
      }
    },
    "summary": "Blocs d'infrastructure réutilisables et composables.",
    "title": "Modules"
  },
  "tf-meta-lifecycle": {
    "cards": {
      "12910bce-07e3-4a75-b896-59c7aa3c0eaf": {
        "a": "Ignore la dérive sur des attributs précis après la création",
        "q": "Que fait `ignore_changes` ?",
        "wrong": [
          "Ignore toute la ressource après la création",
          "Désactive l'état, Terraform oublie tout",
          "Ignore le plan, en appliquant sans aperçu"
        ],
        "x": "Par ex. ignorer les tags modifiés par un autre système."
      },
      "24f5cbdd-96a9-4c45-be92-3183deec39ba": {
        "a": "Une instance par clé de map/set",
        "q": "Que fait `for_each`, et pourquoi le préférer à count ?",
        "wrong": [
          "Rien que count ne puisse faire, ils sont identiques",
          "Il boucle sur le fournisseur, en le configurant à répétition",
          "Il est déprécié, retiré des versions plus récentes"
        ],
        "x": "Avec count, retirer un élément du milieu réindexe et brasse les ressources."
      },
      "346b35e0-f411-4ed2-902a-b1da05299c7f": {
        "a": "La clé et la valeur courantes en cours d'itération",
        "q": "Dans une ressource for_each, que sont each.key et each.value ?",
        "wrong": [
          "L'index count, le numéro de la copie",
          "Des variables globales, partagées dans toute la configuration",
          "L'id de la ressource, assigné après sa création"
        ],
        "x": "Utilisez-les pour configurer chaque instance."
      },
      "370cb762-d31d-4f90-8324-f3e45e8ae795": {
        "a": "Crée le remplacement avant de détruire l'ancien",
        "q": "Que fait `lifecycle { create_before_destroy = true }` ?",
        "wrong": [
          "Empêche toute destruction, en bloquant chaque tentative de suppression",
          "Ignore tous les changements, en ne mettant jamais rien à jour",
          "Détruit d'abord, puis crée le remplacement ensuite"
        ],
        "x": "Évite l'interruption quand un changement force le remplacement."
      },
      "6f35534d-45e5-4144-ba8a-05c6c7088073": {
        "a": "Impératifs, exécutés seulement à la création/destruction, non suivis dans l'état",
        "q": "Pourquoi les provisioners sont-ils un « dernier recours » ?",
        "wrong": [
          "Ils sont le défaut recommandé, utilisez-les partout toujours",
          "Ils remplacent les modules, en faisant tout ce que font les modules",
          "Ils chiffrent l'état, en le brouillant avec une clé"
        ],
        "x": "Préférez les ressources des fournisseurs, cloud-init ou les outils de configuration à la place."
      },
      "708f40e7-bda8-4911-b446-fd1f833151db": {
        "a": "Le motif null_resource, sans le fournisseur null",
        "q": "Que remplace la ressource `terraform_data` ?",
        "wrong": [
          "Le backend d'état, stockant l'état à distance pour l'équipe",
          "Un module, un ensemble réutilisable de ressources",
          "Le bloc provider, configurant le plugin fournisseur, dans des conditions standard"
        ],
        "x": "Elle stocke une entrée et expose un argument triggers_replace."
      },
      "897e4ae6-b446-4558-a236-04a65abf5f80": {
        "a": "Exécute des provisioners ou des déclencheurs liés à des valeurs arbitraires, sans rien à créer",
        "q": "Que fait couramment un `null_resource` (ou terraform_data) ?",
        "wrong": [
          "Supprime l'état",
          "Définit un fournisseur",
          "Crée une VM minimale utilisée pour exécuter des scripts"
        ],
        "x": "Un contournement quand aucune vraie ressource ne convient."
      },
      "bc7f9971-0833-48e5-bd1a-f092a03e7aa6": {
        "a": "Fait échouer Terraform plutôt que de détruire cette ressource",
        "q": "Que fait `prevent_destroy = true` ?",
        "wrong": [
          "Saute la ressource dans chaque plan",
          "La supprime silencieusement",
          "Épingle sa version"
        ],
        "x": "Un garde-fou pour les ressources critiques comme une base de données."
      },
      "e56557ff-e554-4758-ae2f-95a2663098f9": {
        "a": "Générer des blocs imbriqués répétables depuis une collection",
        "q": "À quoi sert un bloc `dynamic` ?",
        "wrong": [
          "Le typage dynamique, des variables sans aucun type déclaré, en essence",
          "Des fournisseurs d'exécution, choisis pendant que l'apply s'exécute",
          "Un type de module, un ensemble réutilisable de ressources"
        ],
        "x": "Il boucle sur les blocs imbriqués de la façon dont for_each boucle sur les ressources."
      },
      "f72f2165-de54-4111-99ed-dc6071d943d0": {
        "a": "Crée N copies d'une ressource, indexées count.index, pour cette plateforme",
        "q": "Que fait le méta-argument `count` ?",
        "wrong": [
          "Compte combien de fois apply s'est exécuté",
          "Limite les fournisseurs",
          "Définit un délai d'attente"
        ],
        "x": "Adressez-les sous <res>[0], <res>[1]…"
      }
    },
    "summary": "count, for_each, lifecycle, blocs dynamic et provisioners.",
    "title": "Méta-arguments et cycle de vie"
  },
  "tf-prod-security": {
    "cards": {
      "0a611a78-e663-44e3-a33c-69f2dc02c6f1": {
        "a": "Plusieurs instances d'état nommées pour une configuration",
        "q": "Que sont les espaces de travail Terraform ?",
        "wrong": [
          "Des comptes séparés, un par environnement",
          "Des branches git, une par environnement",
          "Des alias de fournisseurs, plusieurs configurations par fournisseur"
        ],
        "x": "terraform.workspace expose le nom courant ; ils ne sont PAS une isolation forte."
      },
      "1b075ad3-a469-4ffe-8047-188f9941e00a": {
        "a": "fmt/validate → plan (enregistrer) → analyse politique/sécurité → apply filtré de ce plan",
        "q": "Un pipeline CI Terraform sûr exécute, dans l'ordre :",
        "wrong": [
          "apply puis plan",
          "destroy puis apply",
          "plan → apply à chaque push → fmt/validate → analyse de sécurité ensuite"
        ],
        "x": "Les humains relisent le plan ; l'apply utilise le fichier de plan relu exact."
      },
      "41f4cff8-c265-4cd3-b039-06281eeeb420": {
        "a": "Des garde-fous qui font passer ou échouer les plans contre des règles",
        "q": "Qu'est-ce que la « politique en tant que code » (Sentinel / OPA) ?",
        "wrong": [
          "Des règles de formatage, comment le code devrait être indenté",
          "Un backend d'état, stockant l'état à distance pour les équipes, tel que configuré couramment",
          "Une fonctionnalité du fournisseur, intégrée au plugin lui-même, dans une configuration conventionnelle"
        ],
        "x": "Par ex. « pas de buckets S3 publics », « seulement des régions approuvées »."
      },
      "4b7cdb1c-27bf-468d-840c-a3fadab2aeb2": {
        "a": "Amène une ressource existante, non gérée, sous la gestion de Terraform dans l'état",
        "q": "Que fait `terraform import` ?",
        "wrong": [
          "Crée une nouvelle ressource",
          "Copie un module du registre dans le projet",
          "Télécharge les fournisseurs"
        ],
        "x": "Vous écrivez toujours la configuration correspondante ; le Terraform moderne prend en charge les blocs import."
      },
      "54718774-e75b-42f2-b578-2636b1f3ee55": {
        "a": "Pour relire l'impact sur l'infrastructure avant de fusionner",
        "q": "Pourquoi exécuter `terraform plan` sur chaque pull request ?",
        "wrong": [
          "Pour formater le code, en rangeant l'indentation et l'espacement",
          "Pour télécharger les modules, en les récupérant depuis le registre",
          "Ce n'est pas nécessaire quand la CI exécute apply"
        ],
        "x": "Attrape les surprises (remplacements, suppressions) pendant la relecture de code."
      },
      "5ca6d2d1-4a09-4b77-beba-12c2a4ea5d95": {
        "a": "Il contient des secrets et la topologie complète de l'infrastructure — une cible de choix",
        "q": "Plus grand risque d'un état distant non protégé ?",
        "wrong": [
          "Il ralentit les plans",
          "Il casse fmt",
          "Rien ; l'état est public par conception"
        ],
        "x": "Chiffrez-le, verrouillez l'accès, et activez la gestion des versions sur le bucket."
      },
      "705fb522-266f-4dc4-bf61-64979662ad2d": {
        "a": "Analysent statiquement Terraform à la recherche de configurations non sécurisées",
        "q": "Que font des outils comme tfsec / Checkov / Trivy ?",
        "wrong": [
          "Formatent le code, en rangeant l'indentation et l'espacement proprement",
          "Exécutent l'apply, en créant une vraie infrastructure",
          "Gèrent le verrouillage d'état, en bloquant les applies simultanés"
        ],
        "x": "Par ex. groupes de sécurité ouverts, stockage non chiffré — attrapés avant l'apply."
      },
      "b0afdb88-746b-4fad-8518-1b8a82b22512": {
        "a": "Annulez la configuration dans le contrôle de version et réappliquez",
        "q": "Comment annulez-vous un mauvais changement Terraform ?",
        "wrong": [
          "terraform rollback, une commande qui annule les applies, dans l'ensemble",
          "Restaurez le fichier d'état depuis un instantané",
          "Il s'annule automatiquement en cas d'erreur, en se défaisant tout seul à chaque fois"
        ],
        "x": "Il n'y a pas d'annulation automatique ; l'historique git est votre retour arrière."
      },
      "cab3a5b5-7fbb-43c5-8131-56518e8d058f": {
        "a": "De secrets injectés de courte durée ou de la fédération OIDC",
        "q": "D'où les identifiants cloud devraient-ils venir en CI ?",
        "wrong": [
          "Codés en dur dans main.tf, écrits dans la configuration",
          "Dans terraform.tfstate, stockés avec les enregistrements de ressources",
          "Dans un module public, partagés avec le monde entier, tel que couramment compris"
        ],
        "x": "Coder des clés en dur dans .tf ou l'état est une brèche en attente de se produire."
      },
      "fa490f62-3607-4946-bd84-484f6f275f43": {
        "a": "Non — backend et configuration partagés, comme prévu",
        "q": "Les espaces de travail CLI sont-ils une bonne isolation pour prod contre dev ?",
        "wrong": [
          "Oui, chaque espace de travail est entièrement isolé",
          "Oui, avec le verrouillage, empêchant les changements simultanés",
          "Ils chiffrent la prod, en gardant les secrets de production en sécurité"
        ],
        "x": "Les espaces de travail conviennent aux variantes légères, pas aux frontières dures de prod."
      }
    },
    "puzzles": {
      "b852aa0d-8b4a-46a5-a525-25432e48acd0": {
        "items": [
          "terraform fmt et validate",
          "terraform plan -out=plan",
          "analyse de politique et de sécurité",
          "relecture humaine du plan",
          "terraform apply plan filtré"
        ],
        "prompt": "Ordonnez les étapes d'un pipeline CI Terraform sûr.",
        "x": "Formatez et validez, produisez un plan enregistré, analysez-le, laissez un humain le relire, puis appliquez exactement ce plan relu."
      }
    },
    "summary": "Espaces de travail, import, politique en tant que code, analyse et CI/CD.",
    "title": "Production et sécurité"
  }
};
