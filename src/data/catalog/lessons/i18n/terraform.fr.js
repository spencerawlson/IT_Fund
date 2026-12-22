// Traduction fr-FR (français de France, registre « vous ») des leçons
// Terraform & Infrastructure as Code (9/9 : tf-iac-basics …
// tf-prod-security en ordre de leçons, complétées le 2026-12-22) — source d'auteur
// uniquement, lue par scripts/export-content.mjs. Ne jamais
// importer depuis le code de l'application : les corps premium
// traduits passent par l'API de contenu avec droit d'accès, comme
// l'anglais. Structure strictement parallèle à ../terraform.js —
// le test de parité src/i18n/lessonI18n.test.js le vérifie. Les
// commandes, le code et les acronymes restent en anglais ; les
// commentaires et libellés sont traduits.

/** @type {Record<string, import('../../schema').LessonContent>} */
export default {
  "tf-iac-basics": {
    "cheatSheet": [
      [
        "IaC",
        "Infrastructure gérée via des fichiers de configuration versionnés et lisibles par machine."
      ],
      [
        "Déclaratif",
        "Décrire l'état final souhaité ; l'outil calcule les étapes."
      ],
      [
        "HCL",
        "HashiCorp Configuration Language ; les configurations Terraform utilisent des fichiers .tf."
      ],
      [
        "Fournisseur (provider)",
        "Plugin qui permet à Terraform de gérer une plateforme précise (AWS, Azure, Kubernetes)."
      ],
      [
        "Ressource",
        "Un bloc décrivant un objet d'infrastructure géré par Terraform."
      ],
      [
        "Idempotence",
        "Réappliquer la même configuration converge vers le même état sans changements supplémentaires."
      ],
      [
        "Fichier d'état",
        "terraform.tfstate — relie les blocs de configuration aux ID de ressources réelles."
      ],
      [
        "Terraform vs Ansible",
        "Terraform provisionne l'infrastructure de façon déclarative ; Ansible la configure de façon procédurale."
      ]
    ],
    "examples": [
      {
        "code": "# main.tf\nresource \"aws_s3_bucket\" \"logs\" {\n  bucket = \"acme-logs-prod\"\n  tags   = { owner = \"platform\" }\n}\n\n$ terraform init\n$ terraform plan\n  + aws_s3_bucket.logs will be created\nPlan: 1 to add, 0 to change, 0 to destroy.\n$ terraform apply",
        "explanation": "Vous déclarez l'état final souhaité ; Terraform le compare au fichier d'état et à l'infrastructure réelle et montre le plan avant de changer quoi que ce soit.",
        "title": "Déclarer, planifier, appliquer"
      }
    ],
    "further_reading": [
      {
        "title": "Introduction à Terraform",
        "url": "https://developer.hashicorp.com/terraform/intro"
      },
      {
        "title": "Langage Terraform",
        "url": "https://developer.hashicorp.com/terraform/language"
      },
      {
        "title": "Tutoriel de démarrage Terraform AWS",
        "url": "https://developer.hashicorp.com/terraform/tutorials/aws-get-started"
      }
    ],
    "learn": [
      {
        "body": [
          "Toute infrastructure a deux futurs possibles : documentée dans la mémoire de quelqu'un, ou documentée dans un dépôt. L'infrastructure en tant que code — IaC — est la discipline consistant à gérer serveurs, réseaux, stockage et services via des fichiers de configuration lisibles par machine, versionnés et relus par les pairs comme le code applicatif. Quand un environnement casse à 2 h du matin, la solution n'est pas une session console héroïque ; c'est une pull request.",
          "Le gain est la répétabilité. Une configuration qui construit la préproduction peut construire la production, car la description est la même et la machine la suit fidèlement. Les environnements cessent de dériver les uns des autres. Les changements sont relus avant de se produire, annulés quand ils se comportent mal, et audités longtemps après. La connaissance de la plateforme compte toujours — l'IaC ne vous dispense pas de comprendre le cloud — mais elle transforme cette connaissance en un artefact que toute l'équipe peut lire."
        ],
        "heading": "Des clics au code"
      },
      {
        "body": [
          "Terraform est déclaratif. Vous écrivez l'état final souhaité — ce VPC, ces sous-réseaux, cette base de données — et Terraform calcule les étapes pour y arriver. Vous dites *quoi* ; l'outil détermine *comment*. C'est l'opposé d'un script impératif, qui liste chaque commande dans l'ordre et casse dès que la réalité diverge des hypothèses du script.",
          "Le gain est l'idempotence : appliquer deux fois la même configuration converge vers le même résultat, la seconde exécution ne changeant rien. Un script qui crée un bucket échouera si le bucket existe déjà ; une configuration Terraform qui décrit un bucket s'assure simplement qu'il est là. Cette propriété rend Terraform sûr à exécuter en continu — en CI, selon un horaire, par beaucoup de gens — sans crainte d'effets de bord appliqués deux fois.",
          "Terraform parle HCL, le HashiCorp Configuration Language : lisible par l'humain, structuré en blocs, facile à lire et à écrire. Chaque fichier se terminant par .tf dans un répertoire est chargé et fusionné en une seule configuration, vous pouvez donc répartir un grand environnement entre main.tf, networking.tf et variables.tf uniquement pour votre propre tranquillité. La machine s'en moque ; elle voit un seul graphe."
        ],
        "heading": "Déclaratif : décrire la destination, pas le trajet"
      },
      {
        "body": [
          "Terraform lui-même ne connaît rien d'AWS, d'Azure ou du DNS. Toute la connaissance des plateformes vit dans les fournisseurs (providers) — des plugins qui traduisent les opérations génériques de Terraform en vrais appels API. Un bloc provider configure les identifiants et la région ; les ressources en dessous sont les objets réels que vous gérez, chacun décrit dans un bloc resource avec un type et un nom local. Une aws_instance nommée « web » devient l'adresse aws_instance.web, et peut dès lors être référencée partout.",
          "Terraform se souvient de ce qu'il a construit dans un fichier d'état, terraform.tfstate. L'état est la correspondance entre votre configuration et le monde réel : ce bloc de ressource correspond à cet ID d'instance dans ce compte. C'est pourquoi un second apply est sans effet, pourquoi Terraform peut vous montrer un plan avant d'agir, et pourquoi il doit être protégé — l'état contient des secrets et la topologie complète de votre infrastructure."
        ],
        "heading": "Fournisseurs, ressources et fichier d'état"
      }
    ],
    "overview": [
      "Terraform transforme l'infrastructure : de quelque chose que vous cliquez, elle devient quelque chose que vous écrivez. Au lieu de provisionner serveurs, réseaux et bases de données à la main via une console, vous décrivez l'infrastructure voulue dans des fichiers de configuration — et Terraform la construit, la maintient et la modifie pour vous.",
      "Cette leçon couvre ce que signifie l'infrastructure en tant que code, pourquoi le modèle déclaratif de Terraform l'emporte sur les scripts impératifs, le langage HCL qu'il parle, et les fournisseurs, ressources et fichiers d'état qui font tourner toute la machine."
    ]
  },
  "tf-core-workflow": {
    "cheatSheet": [
      [
        "terraform init",
        "Prépare le répertoire de travail : fournisseurs, modules, backend."
      ],
      [
        "terraform plan",
        "Essai à blanc : montre les changements sans les faire."
      ],
      [
        "terraform apply",
        "Exécute le plan sur l'infrastructure réelle (demande d'abord)."
      ],
      [
        "terraform destroy",
        "Supprime toutes les ressources suivies ; plan -destroy le prévisualise."
      ],
      [
        "terraform fmt",
        "Réécrit la configuration au style canonique ; imposer avec -check en CI."
      ],
      [
        "terraform validate",
        "Contrôle de syntaxe et de cohérence ; ne touche aucun fournisseur ni infrastructure."
      ],
      [
        "+ / ~ / - / -/+",
        "Créer / mettre à jour sur place / détruire / remplacer (détruire + recréer)."
      ],
      [
        "-auto-approve",
        "Saute l'invite de confirmation — pour les pipelines CI relus uniquement."
      ],
      [
        "plan -out",
        "Enregistre le plan pour qu'apply exécute exactement ce qui a été relu."
      ]
    ],
    "examples": [
      {
        "code": "terraform fmt -check\nterraform validate\nterraform plan -out=tfplan\nterraform show -no-color tfplan > plan.txt   # joindre à la PR pour relecture\nterraform apply tfplan                      # applique exactement ce qui a été relu",
        "explanation": "Enregistrer le plan garantit que l'apply correspond à ce que les réviseurs ont approuvé, même si le code ou le cloud ont changé entre-temps.",
        "title": "Fichier de plan en CI"
      }
    ],
    "further_reading": [
      {
        "title": "terraform init — CLI",
        "url": "https://developer.hashicorp.com/terraform/cli/commands/init"
      },
      {
        "title": "terraform plan — CLI",
        "url": "https://developer.hashicorp.com/terraform/cli/commands/plan"
      },
      {
        "title": "terraform apply — CLI",
        "url": "https://developer.hashicorp.com/terraform/cli/commands/apply"
      }
    ],
    "learn": [
      {
        "body": [
          "Chaque session Terraform s'ouvre par terraform init. Elle prépare le répertoire de travail : téléchargement des plugins fournisseurs que votre configuration déclare, installation des modules et configuration du backend où vivra l'état. Exécutez-la une fois au départ, puis à nouveau chaque fois que les fournisseurs, les modules ou le backend changent — un init périmé est la source de la moitié des erreurs déroutantes.",
          "Vient ensuite terraform plan, l'essai à blanc. Le plan compare votre configuration souhaitée à l'état actuel et affiche la différence : ce qui serait créé, mis à jour ou détruit. Rien ne touche le cloud. C'est le moment où un humain relit le changement — dans une pull request, dans la sortie CI, dans un terminal — et c'est l'habitude la plus importante du monde Terraform : n'appliquez jamais ce que vous n'avez pas lu.",
          "Enfin, terraform apply exécute le plan sur l'infrastructure réelle. Elle montre le plan une fois de plus et demande confirmation, car appliquer est le point de non-retour. En automatisation, vous pouvez passer -auto-approve pour sauter l'invite, ce qui est exactement aussi dangereux que ça en a l'air — très bien dans un pipeline qui a déjà relu le plan, imprudent partout ailleurs."
        ],
        "heading": "init, plan, apply : les trois temps"
      },
      {
        "body": [
          "La sortie du plan est un petit langage en soi, et la maîtriser rapporte. Un + à côté d'une ressource signifie qu'elle sera créée. Un ~ signifie mise à jour sur place — la ressource survit, un ou plusieurs arguments changent. Un - signifie détruite. Et -/+ signifie remplacée : détruite et recréée, parce que vous avez changé un argument que la plateforme traite comme immuable, comme l'AMI d'un type d'instance chez certains fournisseurs.",
          "Le remplacement mérite le respect. C'est la façon qu'a le plan de vous dire qu'il y aura un trou — l'ancien objet meurt avant que le nouveau ne vive. Quand ce trou signifie une interruption, utilisez create_before_destroy dans le bloc lifecycle, ou reconsidérez le changement. Le plan est Terraform qui négocie avec vous ; lisez-le comme un contrat.",
          "Pour plus de sécurité, enregistrez le plan avec terraform plan -out=planfile puis exécutez terraform apply planfile. L'apply exécute exactement le plan que vous avez relu — pas de dérive entre prévisualisation et exécution, pas de surprises d'un état qui a bougé pendant votre lecture."
        ],
        "heading": "Lire le plan"
      },
      {
        "body": [
          "Deux commandes gardent une base de code honnête. terraform fmt réécrit vos fichiers dans le style canonique — indentation cohérente, signes égal alignés — afin que les diffs montrent de vrais changements plutôt que du bruit de formatage. Exécutez-la avant chaque commit, ou imposez terraform fmt -check en CI pour que le code non formaté ne fusionne jamais.",
          "terraform validate vérifie que la configuration est syntaxiquement valide et cohérente en interne : les références se résolvent, les arguments requis sont présents, les types correspondent. Elle ne parle à aucun fournisseur et ne touche aucune infrastructure, ce qui la rend rapide et parfaite pour la CI. Validate répond à « est-ce bien formé ? » ; seul plan peut répondre à « est-ce sage ? ».",
          "Et quand l'environnement a rempli son rôle, terraform destroy démolit tout — un apply visant un état souhaité vide. Elle planifie d'abord, demande d'abord, et retire chaque ressource suivie. Prévisualisez une destruction comme vous prévisualisez tout le reste : terraform plan -destroy montre exactement ce qui disparaîtrait."
        ],
        "heading": "Hygiène : fmt, validate, destroy"
      }
    ],
    "overview": [
      "Le rythme quotidien de Terraform tient en trois commandes : init, plan, apply. Elles forment une boucle — préparer, prévisualiser, exécuter — qui rend les changements d'infrastructure relisables avant qu'ils ne touchent quoi que ce soit de réel.",
      "Cette leçon parcourt le flux de bout en bout : ce que fait chaque commande, comment lire la sortie du plan, pourquoi fmt et validate ont leur place en CI, et comment détruire et prévisualiser en sécurité."
    ]
  },
  "tf-resources": {
    "cheatSheet": [
      [
        "Adresse de ressource",
        "type.name, par ex. aws_instance.web — identifiant unique dans la configuration."
      ],
      [
        "Référence",
        "type.name.attribute transmet des valeurs et crée une dépendance implicite."
      ],
      [
        "Dépendance implicite",
        "Ordre que Terraform déduit des références ; aucune déclaration nécessaire."
      ],
      [
        "depends_on",
        "Ordre explicite pour les dépendances qu'aucune référence ne peut exprimer."
      ],
      [
        "Source de données",
        "Recherche en lecture seule de l'infrastructure existante : data.<type>.<name>.<attr>."
      ],
      [
        "Argument vs attribut",
        "Les arguments sont des entrées que vous définissez ; les attributs sont des valeurs exportées après création."
      ],
      [
        "Bloc terraform",
        "Configure Terraform lui-même : versions, fournisseurs, backend."
      ],
      [
        "required_providers",
        "Épinglez les versions des fournisseurs (par ex. \"~> 5.0\") pour que les versions ne puissent pas vous surprendre."
      ],
      [
        "~> 5.1",
        "Contrainte pessimiste : >= 5.1, < 6.0 (utilisez ~> 5.1.0 pour les correctifs seulement)."
      ]
    ],
    "examples": [
      {
        "code": "resource \"aws_vpc\" \"main\" { cidr_block = \"10.0.0.0/16\" }\n\nresource \"aws_subnet\" \"app\" {\n  vpc_id     = aws_vpc.main.id      # dépendance implicite\n  cidr_block = \"10.0.1.0/24\"\n}\n\ndata \"aws_ami\" \"al2023\" {\n  most_recent = true\n  owners      = [\"amazon\"]\n  filter {\n    name   = \"name\"\n    values = [\"al2023-ami-*-x86_64\"]\n  }\n}",
        "explanation": "Référencer aws_vpc.main.id dit à Terraform de créer le VPC d'abord. Les sources de données lisent les objets existants sans les gérer.",
        "title": "Les références créent des dépendances"
      }
    ],
    "further_reading": [
      {
        "title": "Ressources Terraform",
        "url": "https://developer.hashicorp.com/terraform/language/resources"
      },
      {
        "title": "Fournisseurs Terraform",
        "url": "https://developer.hashicorp.com/terraform/language/providers"
      },
      {
        "title": "Sources de données Terraform",
        "url": "https://developer.hashicorp.com/terraform/language/data-sources"
      }
    ],
    "learn": [
      {
        "body": [
          "Un bloc de ressource porte deux étiquettes : resource \"aws_instance\" \"web\" nomme d'abord le type, puis un nom local que vous choisissez. Ensemble, ils forment une adresse — aws_instance.web — qui identifie l'objet de façon unique partout ailleurs dans la configuration. Les types viennent du fournisseur ; les noms sont à vous, alors rendez-les descriptifs : « web » vaut mieux que « i1 ».",
          "Les ressources se parlent par références. Écrire aws_vpc.main.id dans un bloc de sous-réseau fait deux choses à la fois : cela transmet l'ID du VPC au sous-réseau, et cela dit à Terraform que le sous-réseau dépend du VPC. Ce second effet — la dépendance implicite — est le génie discret de la conception. Terraform construit un graphe de chaque référence et crée les ressources dans le seul ordre qui fonctionne, sans que vous écriviez jamais « d'abord ceci, ensuite cela ».",
          "Les entrées et les sorties d'un bloc portent des noms différents pour une raison. Les arguments sont ce que vous définissez — l'ami, l'instance_type, les tags. Les attributs sont ce que Terraform apprend après la création — l'id, le public_ip, l'arn. Vous écrivez les arguments ; vous lisez les attributs. Confondre les deux est l'erreur de débutant la plus courante, et les messages d'erreur vous l'apprendront vite."
        ],
        "heading": "Blocs, adresses et références"
      },
      {
        "body": [
          "Les dépendances implicites couvrent presque tout, car presque toute relation d'ordre peut s'exprimer comme une référence. Mais certaines dépendances sont réelles sans être référentielles : une ressource qui doit exister d'abord pour des raisons opérationnelles, sans qu'aucun attribut ne circule entre elles. Pour ces cas, depends_on déclare l'ordre explicitement.",
          "Traitez depends_on comme un scalpel, pas comme une habitude. Le semer partout cache la vraie forme de votre graphe et rend les configurations plus difficiles à lire — un réviseur devrait pouvoir voir pourquoi les choses sont ordonnées en suivant les références. N'y recourez que lorsque Terraform ne peut sincèrement pas déduire ce que vous savez."
        ],
        "heading": "Quand le graphe a besoin d'aide : depends_on"
      },
      {
        "body": [
          "Tout dans votre monde n'est pas géré par votre configuration, et tout ne devrait pas l'être. Une source de données est une recherche en lecture seule : data \"aws_ami\" \"latest\" demande au fournisseur de trouver une AMI existante et expose son ID sous data.aws_ami.latest.id. Terraform ne la crée, ne la met à jour ni ne la détruit jamais — il ne fait que lire.",
          "Les sources de données sont la façon dont les configurations restent découplées. Au lieu de coder en dur un ID d'AMI qui pourrit, vous recherchez « la dernière image Amazon Linux 2023 » au moment du plan. Au lieu de dupliquer un ID de VPC entre équipes, la configuration d'une équipe l'expose et une autre le lit. Le motif garde chaque configuration propriétaire d'exactement ce qu'elle doit posséder, et emprunte le reste.",
          "Deux blocs d'entretien complètent le tableau. Le bloc terraform configure Terraform lui-même — le required_version, les required_providers avec leurs épingles de version, et le backend. Épinglez vos versions de fournisseurs avec des contraintes comme ~> 5.0, car un fournisseur non épinglé est une promesse que la version de demain se comportera exactement comme celle d'aujourd'hui, et aucune version ne tient cette promesse pour toujours."
        ],
        "heading": "Sources de données : lire ce que vous ne gérez pas"
      }
    ],
    "overview": [
      "Les ressources sont les noms de Terraform : les serveurs, buckets et enregistrements que vous gérez. Les sources de données sont leurs contreparties en lecture seule — des fenêtres sur l'infrastructure qui existe en dehors de votre configuration.",
      "Cette leçon couvre la façon dont les blocs de ressources sont adressés et référencés, comment Terraform déduit l'ordre de ces références, quand déclarer les dépendances explicitement, et comment les sources de données vous permettent de consommer des informations que vous ne possédez pas."
    ]
  },
  "tf-variables": {
    "cheatSheet": [
      [
        "Bloc variable",
        "Déclare une entrée ; référencée sous var.<name>."
      ],
      [
        "Précédence des valeurs",
        "-var > -var-file > terraform.tfvars/*.auto.tfvars > TF_VAR_* > valeur par défaut > invite."
      ],
      [
        "terraform.tfvars",
        "Valeurs de variables chargées automatiquement ; les autres .tfvars ont besoin de -var-file."
      ],
      [
        "TF_VAR_name",
        "Source en variable d'environnement pour les variables d'entrée ; bien pour les secrets CI."
      ],
      [
        "local.<name>",
        "Expression nommée calculée une fois, réutilisée en interne ; pas une entrée."
      ],
      [
        "output",
        "Valeur exposée après l'apply ; l'API de la configuration vers les appelants."
      ],
      [
        "sensitive = true",
        "Masque dans la sortie CLI seulement — l'état conserve toujours le texte clair."
      ],
      [
        "nullable = false",
        "Interdit null pour que la valeur par défaut soit toujours utilisée."
      ]
    ],
    "examples": [
      {
        "code": "variable \"environment\" {\n  type = string\n  validation {\n    condition     = contains([\"dev\", \"staging\", \"prod\"], var.environment)\n    error_message = \"environment doit être dev, staging ou prod.\"\n  }\n}\nvariable \"db_password\" {\n  type      = string\n  sensitive = true      # caché dans la sortie du plan (toujours stocké dans l'état)\n}\noutput \"bucket_arn\" { value = aws_s3_bucket.logs.arn }",
        "explanation": "La validation échoue vite sur une mauvaise entrée. sensitive cache les valeurs dans la sortie mais pas dans l'état, alors protégez le fichier d'état.",
        "title": "Variable typée avec validation"
      }
    ],
    "further_reading": [
      {
        "title": "Variables d'entrée Terraform",
        "url": "https://developer.hashicorp.com/terraform/language/values/variables"
      },
      {
        "title": "Valeurs de sortie Terraform",
        "url": "https://developer.hashicorp.com/terraform/language/values/outputs"
      },
      {
        "title": "Valeurs locales Terraform",
        "url": "https://developer.hashicorp.com/terraform/language/values/locals"
      }
    ],
    "learn": [
      {
        "body": [
          "Une variable d'entrée se déclare avec un bloc variable — un nom, et facultativement un type, une valeur par défaut et une description. Dans la configuration, vous la lisez sous var.region. La déclaration est un contrat : cette configuration a besoin d'une région, et voici ce qui se passe si vous n'en fournissez pas.",
          "Les valeurs arrivent selon une précédence bien définie. Un drapeau -var explicite gagne ; puis les fichiers -var-file ; puis terraform.tfvars et *.auto.tfvars, qui se chargent automatiquement ; puis les variables d'environnement préfixées TF_VAR_ ; et enfin, si la variable n'a pas de valeur par défaut et que rien n'a fourni de valeur, Terraform demande interactivement — ou échoue carrément en CI, où il n'y a personne à qui demander. La stratification est délibérée : des valeurs par défaut commitées pour l'ordinaire, des variables d'environnement pour les secrets, des drapeaux pour l'exceptionnel.",
          "Les types sont votre système d'alerte précoce. Déclarer type = string ou une forme d'objet plus riche signifie que les erreurs surgissent au moment de validate, avec un message clair, plutôt qu'au moment de l'apply contre un vrai compte cloud. Les types disponibles — string, number, bool, list, set, map, object, tuple — couvrent tout, d'un nom de région à une spécification complète de sous-réseau."
        ],
        "heading": "Entrées : les variables et d'où viennent les valeurs"
      },
      {
        "body": [
          "Les valeurs locales sont des expressions nommées calculées une fois et réutilisées : local.common_tags, référencée sous local.common_tags partout où c'est nécessaire. Ce ne sont pas des entrées — personne ne les transmet — c'est la façon d'arrêter de vous répéter dans une configuration. Un préfixe de nommage calculé, une map de tags fusionnée, une liste dérivée : si vous le tapez deux fois, faites-en une valeur locale.",
          "Les sorties vont dans la direction opposée : des valeurs qu'une configuration expose après l'apply. Un bloc output publie quelque chose — le nom DNS d'un répartiteur de charge, le point de terminaison d'une base de données — visible via terraform output et, point crucial, consommable par les modules parents. Les sorties sont l'API de votre infrastructure : elles définissent ce dont les appelants ont le droit de dépendre, et tout le reste reste interne.",
          "Marquer une variable ou une sortie sensitive = true la masque dans la sortie du plan et de l'apply, ce qui garde les secrets hors des journaux CI et du défilement du terminal. Mais comprenez précisément ce que cela ne fait pas : cela ne chiffre pas la valeur dans l'état. L'état la conserve toujours en texte clair. Sensitive est un contrôle d'affichage, pas un contrôle de sécurité — la vraie protection est un backend distant chiffré avec un accès restreint."
        ],
        "heading": "Valeurs locales et sorties : le câblage interne"
      },
      {
        "body": [
          "Marquer une variable ou une sortie `sensitive = true` la cache dans la sortie du plan et de l'apply, mais Terraform écrit toujours la valeur dans le fichier d'état en texte clair. Traitez l'état comme sensible : stockez-le dans un backend distant chiffré avec un accès restreint, et ne commitez jamais `terraform.tfstate` ni les fichiers `.tfvars` contenant des secrets dans le contrôle de version.",
          "Mieux encore, gardez les secrets hors des variables. Lisez-les au moment de l'apply depuis un gestionnaire de secrets avec une source de données (par exemple `aws_secretsmanager_secret_version`), ou laissez le service les générer et les gérer ; de nombreuses ressources AWS peuvent créer et faire tourner un mot de passe de base de données dans Secrets Manager pour vous. Terraform 1.10 a ajouté les valeurs et ressources éphémères, utilisées pendant une exécution mais jamais stockées dans le plan ni l'état, et 1.11 a ajouté les arguments en écriture seule dans le même but."
        ],
        "heading": "Gérer les secrets et les valeurs sensibles"
      }
    ],
    "overview": [
      "Les valeurs codées en dur rendent les configurations fragiles ; chaque environnement finit en fork. Les variables, les valeurs locales et les sorties sont la façon dont les configurations Terraform deviennent réutilisables — le même code, paramétré pour le développement, la préproduction et la production.",
      "Cette leçon couvre les variables d'entrée et d'où viennent leurs valeurs, les valeurs locales pour la réutilisation interne, les sorties pour exposer les résultats, et la chose que tout le monde comprend de travers au sujet des valeurs sensibles."
    ]
  },
  "tf-expressions": {
    "cheatSheet": [
      [
        "condition ? a : b",
        "Conditionnelle ternaire ; gardez les branches simples."
      ],
      [
        "Expressions for",
        "[for x in list : f(x)] transforme les listes ; { } construit des maps."
      ],
      [
        "Splat [*]",
        "aws_instance.web[*].id — un attribut de chaque instance."
      ],
      [
        "length()",
        "Nombre d'éléments pour les listes, maps, chaînes."
      ],
      [
        "lookup(map, key, default)",
        "Lecture de map avec une valeur par défaut de repli."
      ],
      [
        "coalesce(a, b, c)",
        "Premier argument non null, non vide."
      ],
      [
        "jsondecode / jsonencode",
        "Convertir entre texte JSON et valeurs Terraform."
      ],
      [
        "templatefile(path, vars)",
        "Rendre un fichier modèle avec des variables injectées."
      ],
      [
        "try()",
        "Premier argument qui s'évalue sans erreur."
      ],
      [
        "${ ... }",
        "Interpolation de chaînes ; préférez les références nues là où elles fonctionnent."
      ]
    ],
    "examples": [
      {
        "code": "variable \"buckets\" {\n  default = { logs = \"GLACIER\", media = \"STANDARD_IA\" }\n}\nresource \"aws_s3_bucket\" \"b\" {\n  for_each = var.buckets\n  bucket   = \"acme-${each.key}\"\n}\noutput \"names\" { value = [for k, b in aws_s3_bucket.b : b.bucket] }",
        "explanation": "for_each indexe les instances par nom (aws_s3_bucket.b[\"logs\"]), donc retirer une entrée ne décale ni ne recrée les autres, contrairement à count.",
        "title": "for_each sur une map"
      }
    ],
    "further_reading": [
      {
        "title": "Expressions Terraform",
        "url": "https://developer.hashicorp.com/terraform/language/expressions"
      },
      {
        "title": "Fonctions Terraform",
        "url": "https://developer.hashicorp.com/terraform/language/functions"
      },
      {
        "title": "Méta-argument for_each de Terraform",
        "url": "https://developer.hashicorp.com/terraform/language/meta-arguments/for_each"
      }
    ],
    "learn": [
      {
        "body": [
          "La conditionnelle ternaire — condition ? a : b — est le if de Terraform, et elle a sa place exactement là où une ressource entière serait excessive. var.prod ? \"m5.large\" : \"t3.micro\" choisit un type d'instance selon l'environnement en une ligne. Gardez les branches simples ; si la conditionnelle s'étale, la logique mérite probablement une valeur locale ou une entrée de module à la place.",
          "Les expressions for transforment les collections : [for s in var.names : upper(s)] prend une liste et renvoie une liste avec chaque élément en majuscules. Échangez les crochets contre des accolades et vous construisez une map à la place. Ce sont les chevaux de trait pour transformer une forme de données en une autre — une liste de CIDR de sous-réseaux en une map indexée par zone de disponibilité, un ensemble de ports en règles de groupe de sécurité.",
          "L'expression splat est le cas courant rendu concis. aws_instance.web[*].id collecte l'id de chaque instance de la ressource, exactement comme si vous aviez écrit l'expression for en toutes lettres. Quand vous voyez [*], lisez-le comme « chacun de ceux-ci, donne-moi cet attribut » — c'est l'idiome pour diffuser les sorties d'une ressource vers de nombreux consommateurs."
        ],
        "heading": "Brancher et transformer"
      },
      {
        "body": [
          "Terraform livre une bibliothèque standard de fonctions, et une douzaine d'entre elles font la plupart du travail. length() compte les éléments. lookup(map, key, default) lit avec un repli. coalesce(a, b, c) renvoie le premier argument qui n'est ni null ni vide — le motif « utilise ceci, sinon cela ». jsondecode() et jsonencode() franchissent la frontière entre le texte JSON et les valeurs Terraform. templatefile(path, vars) rend un modèle de fichier — scripts user-data, documents de politique — avec des variables injectées.",
          "Deux méritent une attention spéciale pour la programmation défensive. try() évalue ses arguments dans l'ordre et renvoie le premier qui n'échoue pas, ce qui dompte les attributs facultatifs qui peuvent ne pas exister. can() est sa sœur booléenne pour la validation. Ensemble, elles permettent aux configurations de tolérer les bords rugueux des vraies données des fournisseurs sans s'effondrer.",
          "L'interpolation de chaînes — intégrer ${ ... } dans des guillemets — colle le tout ensemble : \"web-${var.env}\". Une question d'étiquette : là où une référence nue fonctionne, utilisez-la. name = var.prefix est plus propre que name = \"${var.prefix}\", et le Terraform moderne vous le dira. L'interpolation sert à composer, pas à décorer."
        ],
        "heading": "Fonctions à mémoriser"
      },
      {
        "body": [
          "Certaines ressources contiennent des blocs imbriqués répétés, comme les règles ingress d'un groupe de sécurité. Un bloc `dynamic` les génère depuis une collection : `dynamic \"ingress\" { for_each = var.ports  content { from_port = ingress.value  to_port = ingress.value  protocol = \"tcp\"  cidr_blocks = [\"10.0.0.0/8\"] } }`. Utilisez-le avec parcimonie : quelques blocs explicites sont plus faciles à lire qu'une boucle astucieuse.",
          "Quand une expression se complique, testez-la avant de l'utiliser dans une ressource. `terraform console` ouvre une invite interactive où vous pouvez évaluer des fonctions et des variables contre votre configuration, par exemple `cidrsubnet(\"10.0.0.0/16\", 8, 2)` renvoie `10.0.2.0/24`. Des fonctions comme `try()` et `can()` gèrent les valeurs facultatives, et `lookup(map, key, default)` lit une map avec un repli."
        ],
        "heading": "Blocs dynamic et tester les expressions"
      }
    ],
    "overview": [
      "Les configurations Terraform ne sont pas des documents statiques — elles calculent. Les expressions vous permettent de brancher selon l'environnement, de transformer des collections et de construire des chaînes à partir de variables, le tout dans HCL.",
      "Cette leçon couvre la boîte à outils des expressions : les conditionnelles, les expressions for, le raccourci splat, les fonctions intégrées que vous utiliserez vraiment, et l'interpolation bien faite."
    ]
  },
  "tf-state-backends": {
    "cheatSheet": [
      [
        "État",
        "terraform.tfstate — la correspondance entre la configuration et l'infrastructure réelle."
      ],
      [
        "Backend",
        "Où l'état est stocké et comment les opérations se coordonnent (s3, remote, etc.)."
      ],
      [
        "Verrouillage d'état",
        "Empêche les applies simultanés de corrompre l'état partagé."
      ],
      [
        "terraform state list",
        "Chaque adresse de ressource suivie — l'inventaire géré."
      ],
      [
        "terraform state mv",
        "Renommer une adresse dans l'état sans détruire la ressource."
      ],
      [
        "terraform state rm",
        "Arrêter de gérer une ressource ; le vrai objet survit."
      ],
      [
        "terraform import",
        "Amener une ressource existante sous la gestion de Terraform."
      ],
      [
        "Dérive",
        "L'infrastructure réelle a changé hors de Terraform ; le plan détecte, l'apply réconcilie."
      ],
      [
        "terraform_remote_state",
        "Source de données en lecture seule pour partager des sorties entre piles."
      ],
      [
        "Ne jamais éditer l'état à la main",
        "Utilisez les commandes d'état ; ne commitez jamais l'état dans git."
      ]
    ],
    "examples": [
      {
        "code": "terraform {\n  backend \"s3\" {\n    bucket       = \"acme-tfstate\"\n    key          = \"network/prod.tfstate\"\n    region       = \"eu-west-1\"\n    encrypt      = true\n    use_lockfile = true    # Terraform 1.10+ ; aucune table DynamoDB nécessaire\n  }\n}",
        "explanation": "Un état distant partagé et chiffré permet à une équipe de travailler en sécurité ; le verrou empêche deux applies de s'exécuter en même temps. Activez la gestion des versions du bucket pour récupérer des erreurs.",
        "title": "État distant avec verrouillage natif S3"
      }
    ],
    "further_reading": [
      {
        "title": "État Terraform",
        "url": "https://developer.hashicorp.com/terraform/language/state"
      },
      {
        "title": "Backends Terraform",
        "url": "https://developer.hashicorp.com/terraform/language/backend"
      },
      {
        "title": "État distant Terraform",
        "url": "https://developer.hashicorp.com/terraform/language/state/remote"
      }
    ],
    "learn": [
      {
        "body": [
          "Un fichier d'état sur l'ordinateur portable d'un ingénieur est un passif déguisé. Il diverge dès que deux personnes appliquent, il fait fuiter des secrets à quiconque a le disque, et il ne peut pas être la source unique de vérité d'une équipe. L'état distant — dans S3, Terraform Cloud, ou tout backend pris en charge — place une copie faisant autorité là où chaque exécution peut l'atteindre, avec un chiffrement et un contrôle d'accès que l'ordinateur portable n'a jamais eus.",
          "Mais l'état partagé introduit un nouveau mode de défaillance : deux applies qui se font la course, chacun lisant le même état, chacun réécrivant sa propre version, l'un écrasant silencieusement l'autre. Le verrouillage d'état l'empêche. Avant une opération qui écrit l'état, Terraform prend un verrou ; quiconque tente la même opération attend ou échoue vite. Le backend S3, par exemple, se coordonne via DynamoDB ou le verrouillage natif S3. Un verrou coincé après une exécution plantée est le seul moment où vous penserez à déverrouiller à la main — et même là, confirmez d'abord qu'aucun apply n'est réellement en cours.",
          "Le bloc backend déclare les deux moitiés de cela : où vit l'état et comment les opérations se coordonnent. C'est le rare morceau de configuration Terraform qui ne peut pas lui-même être paramétré — le backend doit être connu avant que quoi que ce soit d'autre ne s'exécute, il ne prend donc que des valeurs littérales."
        ],
        "heading": "Pourquoi un état distant, et pourquoi verrouillé"
      },
      {
        "body": [
          "Une poignée de commandes rendent l'état lisible. terraform state list affiche chaque adresse de ressource suivie — un inventaire rapide de ce que Terraform croit posséder. Quand la réalité et la croyance divergent, cette divergence a un nom : la dérive. Quelqu'un a changé un groupe de sécurité dans la console ; un plan ou un refresh détecte la dérive, et le prochain apply la réconcilie. La dérive n'est pas une corruption — c'est une information, et Terraform est conçu pour l'absorber.",
          "Parfois la correspondance elle-même a besoin d'une chirurgie, et pour cela il y a des scalpels, pas des marteaux. terraform state mv renomme l'adresse d'une ressource dans l'état — après avoir refactoré un module, disons — pour que Terraform ne détruise et ne recrée pas un objet parfaitement bon juste parce que son adresse a changé. terraform state rm retire une adresse de l'état sans toucher la vraie ressource, pour le jour où vous décidez que Terraform devrait arrêter de gérer quelque chose. Et terraform import amène une ressource existante, construite à la main, sous gestion : vous écrivez la configuration correspondante, importez l'ID dans l'état, et dès lors Terraform la possède.",
          "La règle unique : n'éditez jamais terraform.tfstate à la main. Le fichier est une base de données avec des invariants que votre éditeur ne peut pas voir ; une virgule égarée ou un ajustement bien intentionné peut corrompre la correspondance de façons qui surgissent des heures plus tard comme des remplacements mystérieux. Utilisez les commandes d'état — elles existent précisément pour que vous n'ayez jamais besoin de l'éditeur.",
          "Deux corollaires suivent. Ne commitez jamais l'état dans git : il contient des secrets, des ID changeants et la topologie complète de votre infrastructure — une cible de choix déguisée en contrôle de version. Et partagez les valeurs entre configurations avec terraform_remote_state, la source de données en lecture seule qui permet à une pile de consommer les sorties d'une autre sans qu'aucune ne possède l'autre."
        ],
        "heading": "Lire, réparer et respecter l'état"
      },
      {
        "body": [
          "Refactorer le code change les adresses des ressources, et Terraform détruirait sinon l'ancienne adresse et en créerait une nouvelle. Un bloc `moved` lui dit que la ressource a été renommée : `moved { from = aws_instance.web  to = aws_instance.app }`. Le plan montre alors un déplacement, pas un remplacement. Les blocs moved sont relisables dans les pull requests, ce qui les rend plus sûrs que d'exécuter `terraform state mv` à la main.",
          "Pour amener une infrastructure existante sous Terraform, utilisez un bloc `import` avec l'adresse de la ressource et son ID, puis exécutez `terraform plan -generate-config-out=generated.tf` pour produire une configuration de départ. Relisez et nettoyez le code généré avant d'appliquer. Pour arrêter de gérer une ressource sans la supprimer, utilisez un bloc `removed` (Terraform 1.7+) ou `terraform state rm`. Prenez une sauvegarde de l'état, et assurez-vous que la gestion des versions est activée pour le bucket du backend, avant tout changement manuel d'état."
        ],
        "heading": "Déplacer et importer des ressources en sécurité"
      }
    ],
    "overview": [
      "L'état est la mémoire de Terraform : la correspondance entre votre configuration et l'infrastructure réelle qu'elle gère. Tout ce que Terraform fait — planifier, appliquer, détruire — est une conversation avec l'état.",
      "Cette leçon explique pourquoi les équipes gardent l'état à distance et verrouillé, comment fonctionnent les backends, les commandes pour inspecter et réparer l'état, et la règle à ne jamais briser."
    ]
  },
  "tf-modules": {
    "cheatSheet": [
      [
        "Module",
        "Conteneur réutilisable de fichiers .tf ; chaque configuration est le module racine."
      ],
      [
        "Bloc module",
        "Appelle un module : module \"name\" { source = \"...\" } ; les sorties se lisent sous module.name.<output>."
      ],
      [
        "source",
        "Chemin local, adresse de registre, ou URL git."
      ],
      [
        "Épinglage de version",
        "Épinglez les versions des modules pour que les versions ne puissent pas changer l'infrastructure de façon inattendue."
      ],
      [
        "output",
        "Comment un module expose des valeurs à son appelant."
      ],
      [
        "Bonne frontière",
        "Unité cohésive, contrat d'entrée/sortie clair — « un vpc », pas « toute la prod »."
      ],
      [
        "Composition",
        "Les modules peuvent appeler des modules ; gardez l'arbre peu profond."
      ],
      [
        "Registre",
        "registry.terraform.io — catalogue public de fournisseurs et de modules."
      ],
      [
        "Configuration du fournisseur",
        "Vit dans le module racine ; les enfants reçoivent les fournisseurs explicitement."
      ]
    ],
    "examples": [
      {
        "code": "module \"vpc\" {\n  source  = \"terraform-aws-modules/vpc/aws\"\n  version = \"~> 5.8\"          # >= 5.8, < 6.0\n  name    = \"prod\"\n  cidr    = \"10.0.0.0/16\"\n  azs             = [\"eu-west-1a\", \"eu-west-1b\"]\n  private_subnets = [\"10.0.1.0/24\", \"10.0.2.0/24\"]\n}\noutput \"vpc_id\" { value = module.vpc.vpc_id }",
        "explanation": "Épingler la version du module signifie que les mises à niveau sont délibérées ; les sorties du module se lisent sous module.<name>.<output>.",
        "title": "Appeler un module versionné"
      }
    ],
    "further_reading": [
      {
        "title": "Modules Terraform",
        "url": "https://developer.hashicorp.com/terraform/language/modules"
      },
      {
        "title": "Registre Terraform",
        "url": "https://developer.hashicorp.com/terraform/registry"
      },
      {
        "title": "Développer des modules",
        "url": "https://developer.hashicorp.com/terraform/language/modules/develop"
      }
    ],
    "learn": [
      {
        "body": [
          "Vous appelez un module avec un bloc module : module \"vpc\" { source = \"./modules/vpc\" } plus les arguments d'entrée que le module déclare. À l'intérieur, le module les lit sous var.quelquechose ; à l'extérieur, vous lisez ses résultats sous module.vpc.<output>. La symétrie est toute l'idée — les modules prennent des entrées et renvoient des sorties, exactement comme des fonctions, et le module racine n'est que l'appel le plus extérieur.",
          "L'argument source est remarquablement flexible : un chemin local pour le code que vous possédez, une adresse de registre comme \"terraform-aws-modules/vpc/aws\" pour le code communautaire, une URL git pour tout le reste. Quelle que soit la source, épinglez la version. Un module non épinglé est une invitation permanente pour la version de quelqu'un d'autre à reconcevoir votre infrastructure du jour au lendemain — les contraintes de version sont l'assurance la moins chère de l'écosystème.",
          "Les modules se composent. Un module peut appeler d'autres modules, formant un arbre enraciné dans votre configuration. La discipline est de garder l'arbre peu profond et chaque nœud honnête : un module vpc qui construit un réseau, un module app qui déploie un service. L'imbrication profonde transforme l'arbre en labyrinthe ; la composition plate garde chaque couche lisible."
        ],
        "heading": "Appeler et composer"
      },
      {
        "body": [
          "Une bonne frontière de module est une unité cohésive avec un contrat clair — « un VPC », pas « toute la production ». Le test est de savoir si vous pouvez décrire ce qu'il fait en une phrase et lister ses entrées sur une main. Une ressource par module est habituellement trop fin ; un module pour tout n'est que le module racine déguisé.",
          "La configuration du fournisseur a sa place dans le module racine. Les modules enfants devraient déclarer ce dont ils ont besoin et recevoir les fournisseurs explicitement quand ils le doivent — mais les identifiants, les régions et les alias vivent au sommet, où un réviseur peut voir tout le rayon d'impact en un seul endroit. Un module enfant qui configure tranquillement son propre fournisseur est un module enfant qui vous surprendra exactement dans le mauvais environnement.",
          "Le registre public Terraform à registry.terraform.io est là où vivent les modules de la communauté, avec la paternité vérifiée marquée. Traitez les modules du registre comme toute dépendance tierce : lisez la source, épinglez la version, et préférez ceux qui sont ennuyeux et largement utilisés. Un module avec dix mille téléchargements et un README clair a été débogué par des étrangers pour vous."
        ],
        "heading": "Concevoir des modules qui valent la réutilisation"
      },
      {
        "body": [
          "Un module utilisé par de nombreuses équipes a besoin de tests. `terraform validate` attrape les erreurs de syntaxe et de type ; `terraform test` (Terraform 1.6+) exécute des fichiers `.tftest.hcl` qui planifient ou appliquent le module avec des entrées de test et vérifient des assertions sur le résultat, comme le chiffrement activé sur le bucket. Les blocs `validation` de variables et les contrôles `precondition` et `postcondition` dans les ressources donnent aux utilisateurs des erreurs claires au moment du plan.",
          "Publiez les modules avec une version pour chaque changement, en suivant la gestion sémantique des versions : correctif pour les réparations, mineur pour les ajouts rétrocompatibles, majeur pour les changements cassants. Incluez un README avec les entrées, les sorties et un exemple, et un `versions.tf` qui déclare les versions requises de Terraform et des fournisseurs. Les appelants épinglent alors une plage comme `~> 2.3` et mettent à niveau délibérément."
        ],
        "heading": "Tester et publier des modules"
      }
    ],
    "overview": [
      "Un module est l'unité de réutilisation de Terraform : un dossier de fichiers de configuration avec un contrat clair d'entrées et de sorties. Chaque configuration que vous avez jamais écrite est déjà un module — le module racine. Les modules nommés vous permettent simplement d'utiliser le motif délibérément.",
      "Cette leçon couvre l'appel de modules, le choix des sources, la gestion des versions, la conception de bonnes frontières, et où la configuration du fournisseur a sa place."
    ]
  },
  "tf-meta-lifecycle": {
    "cheatSheet": [
      [
        "count",
        "N copies indexées count.index ; fragile quand la liste change de forme."
      ],
      [
        "for_each",
        "Une instance par clé de map/set ; identités stables — préférez-le à count."
      ],
      [
        "each.key / each.value",
        "Clé et valeur courantes dans une ressource for_each."
      ],
      [
        "create_before_destroy",
        "Ordre de remplacement : nouvelle ressource d'abord, pas de trou d'interruption."
      ],
      [
        "prevent_destroy",
        "Terraform échoue plutôt que de détruire ; garde-fou pour les ressources critiques."
      ],
      [
        "ignore_changes",
        "Arrêter de réconcilier les attributs listés après la création."
      ],
      [
        "Bloc dynamic",
        "Générer des blocs imbriqués répétés depuis une collection."
      ],
      [
        "Provisioners",
        "Dernier recours : impératifs, non suivis dans l'état ; préférez cloud-init ou les outils de configuration."
      ],
      [
        "terraform_data",
        "Remplacement moderne de null_resource ; foyer propre pour les contournements basés sur des déclencheurs."
      ]
    ],
    "examples": [
      {
        "code": "resource \"aws_db_instance\" \"main\" {\n  # ...\n  lifecycle {\n    prevent_destroy       = true          # le plan échoue s'il devait être détruit\n    ignore_changes        = [tags[\"LastBackup\"]]\n  }\n}\nresource \"aws_instance\" \"web\" {\n  # ...\n  lifecycle { create_before_destroy = true }\n}",
        "explanation": "prevent_destroy protège les ressources avec état d'un remplacement accidentel ; create_before_destroy évite l'interruption quand une ressource doit être recréée.",
        "title": "Règles de cycle de vie"
      }
    ],
    "further_reading": [
      {
        "title": "Méta-argument lifecycle de Terraform",
        "url": "https://developer.hashicorp.com/terraform/language/meta-arguments/lifecycle"
      },
      {
        "title": "Méta-argument depends_on de Terraform",
        "url": "https://developer.hashicorp.com/terraform/language/meta-arguments/depends_on"
      },
      {
        "title": "Méta-argument count de Terraform",
        "url": "https://developer.hashicorp.com/terraform/language/meta-arguments/count"
      }
    ],
    "learn": [
      {
        "body": [
          "Le méta-argument count crée N copies d'une ressource, chacune adressable sous <resource>[0], <resource>[1], et ainsi de suite, avec count.index disponible à l'intérieur. C'est simple et parfaitement adéquat quand les copies sont vraiment interchangeables — trois workers identiques, disons. Mais count a un cœur fragile : retirez l'élément du milieu de la liste et tout ce qui suit se réindexe, ce que Terraform lit comme un brassage détruire-et-recréer sur des ressources qui n'ont en fait jamais changé.",
          "for_each existe pour corriger exactement cela. Il crée une instance par clé dans une map ou un set, adressée par des clés stables plutôt que des positions : <resource>[\"api\"], <resource>[\"worker\"]. À l'intérieur, each.key et each.value exposent l'entrée courante. Retirez « worker » de la map et seul le worker est détruit ; le reste garde son identité. Préférez for_each chaque fois que les instances ont des noms — ce qui, en production, est presque toujours."
        ],
        "heading": "Plusieurs à partir d'un : count et for_each"
      },
      {
        "body": [
          "Le bloc lifecycle gouverne les moments que Terraform gérerait sinon brutalement. create_before_destroy = true inverse l'ordre de remplacement : la nouvelle ressource est créée avant que l'ancienne ne meure, fermant le trou qui signifierait sinon une interruption. C'est la différence entre une mise à niveau progressive et une panne déguisée en plan.",
          "prevent_destroy = true est l'instinct opposé rendu déclaratif : Terraform échouera plutôt que de détruire cette ressource, point final. Mettez-le sur les choses qui ne peuvent pas revenir — bases de données de production, buckets d'état, les clés du royaume. Il ne rend pas la ressource immortelle ; il fait de sa destruction un acte conscient et délibéré plutôt qu'un accident.",
          "ignore_changes dit à Terraform d'arrêter de réconcilier des attributs précis après la création — des tags qu'un autre système modifie, disons, ou un mot de passe qu'une rotation externe gère. Utilisez-le chirurgicalement : les attributs ignorés sont invisibles à la détection de dérive, ce qui est le but, mais aussi le risque. Ignorez l'attribut, jamais la ressource."
        ],
        "heading": "Lifecycle : des garde-fous pour les moments dangereux"
      },
      {
        "body": [
          "Un bloc dynamic génère des blocs imbriqués répétables depuis une collection — une douzaine de règles ingress depuis une liste de ports, par exemple — de la façon dont for_each génère des ressources. Il garde les configurations DRY précisément là où le copier-coller se reproduirait sinon : dans les strophes répétées qui ne diffèrent que par les valeurs.",
          "Les provisioners méritent leur réputation de dernier recours, et la raison est architecturale : ce sont des commandes impératives qui ne s'exécutent qu'au moment de la création ou de la destruction, et Terraform ne suit pas leurs effets dans l'état. Un provisioner qui installe un logiciel ne laisse aucune trace de l'avoir fait ; le prochain plan ne peut pas le voir, le prochain ingénieur ne peut pas l'auditer. Préférez les ressources des fournisseurs, les données user-data de cloud-init, ou un vrai outil de configuration — tout ce dont les résultats vivent dans le monde que Terraform comprend. Quand rien d'autre ne convient, la ressource terraform_data (successeur de l'ancien null_resource) donne au moins au contournement un foyer propre, sans fournisseur."
        ],
        "heading": "Blocs dynamic et l'avertissement sur les provisioners"
      }
    ],
    "overview": [
      "La plupart des ressources sont déclarées une fois et existent une fois. Les méta-arguments sont la façon de briser cette règle avec intention : créer de nombreuses copies, contrôler le comportement de remplacement, et générer des blocs répétitifs — le tout sans copier-coller.",
      "Cette leçon couvre count et for_each, les garde-fous du bloc lifecycle, les blocs dynamic, et pourquoi les provisioners sont l'outil de dernier recours."
    ]
  },
  "tf-prod-security": {
    "cheatSheet": [
      [
        "Espaces de travail",
        "Plusieurs états nommés pour une configuration ; commodité, pas isolation."
      ],
      [
        "Isolation des environnements",
        "Configurations, état et comptes séparés par environnement pour de vraies frontières."
      ],
      [
        "terraform import",
        "Amener les ressources existantes non gérées sous la gestion de Terraform."
      ],
      [
        "Politique en tant que code",
        "Sentinel/OPA : garde-fous automatisés sur les plans (pas de buckets publics, régions approuvées)."
      ],
      [
        "tfsec / Checkov / Trivy",
        "Analyseurs statiques attrapant la configuration non sécurisée avant l'apply."
      ],
      [
        "Identifiants CI",
        "Secrets injectés de courte durée ou OIDC ; jamais de clés commitées."
      ],
      [
        "Ordre du pipeline",
        "fmt/validate → plan (enregistrer) → analyse politique+sécurité → apply filtré de ce plan."
      ],
      [
        "Retour arrière",
        "Annulez la configuration dans git et appliquez ; il n'y a pas de commande terraform rollback."
      ],
      [
        "Protection de l'état",
        "Chiffrez, restreignez l'accès, versionnez le bucket — l'état contient secrets et topologie."
      ]
    ],
    "examples": [
      {
        "code": "$ terraform plan -out=tfplan && terraform show -json tfplan > plan.json\n$ checkov -f plan.json\nCheck: CKV_AWS_18 \"Ensure the S3 bucket has access logging enabled\"\n  FAILED for resource: aws_s3_bucket.logs\n$ trivy config .",
        "explanation": "Les analyseurs de politique attrapent les réglages non sécurisés avant l'apply. Exécutez-les dans le pipeline et utilisez des rôles OIDC pour la CI au lieu de clés cloud stockées.",
        "title": "Analyser et filtrer un plan"
      }
    ],
    "further_reading": [
      {
        "title": "Variables Terraform Cloud",
        "url": "https://developer.hashicorp.com/terraform/cloud-docs/workspaces/settings/variables"
      },
      {
        "title": "Backend S3",
        "url": "https://developer.hashicorp.com/terraform/language/backend/s3"
      },
      {
        "title": "Tâches d'exécution HCP Terraform",
        "url": "https://developer.hashicorp.com/terraform/cloud-docs/workspaces/settings/run-tasks"
      }
    ],
    "learn": [
      {
        "body": [
          "Les espaces de travail donnent à une configuration plusieurs états nommés — terraform workspace new staging, et le même code gère maintenant un second environnement, avec terraform.workspace exposant le nom courant pour la logique conditionnelle. Ils sont pratiques pour les variantes légères : le bac à sable d'un développeur, un banc d'essai de courte durée.",
          "Mais les espaces de travail ne sont pas une isolation. Ils partagent la configuration, le backend et les identifiants ; une erreur dans un espace de travail est à une faute de frappe de l'état d'un autre. Pour une vraie séparation d'environnements — développement contre préproduction contre production — préférez des configurations séparées avec un état séparé, des backends séparés, et idéalement des comptes séparés. Les espaces de travail sont une commodité pour les variantes ; les frontières sont pour la production.",
          "Quelle que soit la disposition, le passé doit être pris en compte. L'infrastructure construite à la main avant l'arrivée de Terraform ne disparaît pas ; terraform import l'amène sous gestion. Vous écrivez la configuration pour correspondre à la réalité, importez l'ID de la ressource dans l'état, et dès ce moment Terraform la possède. Le Terraform moderne prend même en charge les blocs import, donc l'import lui-même vit dans le code et est relu comme tout le reste."
        ],
        "heading": "Environnements : espaces de travail et leurs limites"
      },
      {
        "body": [
          "Les humains relisent les plans ; les machines devraient aussi. La politique en tant que code — Sentinel, OPA, ou l'équivalent natif de votre cloud — évalue chaque plan contre des règles avant que l'apply ne soit autorisé : pas de buckets de stockage publics, seulement des régions approuvées, tags obligatoires. Une politique violée fait échouer l'exécution de la façon dont un test échoué fait échouer une build, et le retour arrive quand il coûte le moins cher — avant que quoi que ce soit ne soit créé.",
          "Les analyseurs statiques comme tfsec, Checkov et Trivy jouent un rôle complémentaire : ils lisent vos fichiers de configuration et signalent les motifs non sécurisés — groupes de sécurité ouverts, stockage non chiffré, journalisation manquante — avec la précision d'un linter. Exécutez-les sur chaque pull request, aux côtés de fmt et validate. Entre les portes de politique et les analyseurs, les erreurs évidentes n'atteignent jamais un réviseur humain, ce qui laisse les réviseurs libres de penser aux erreurs non évidentes."
        ],
        "heading": "Garde-fous avant l'apply : politique et analyse"
      },
      {
        "body": [
          "Un pipeline Terraform sûr a une forme fixe. D'abord, fmt et validate — est-ce bien formé ? Puis plan, enregistré dans un fichier — qu'est-ce qui changerait exactement ? Puis les analyses de politique et de sécurité contre ce plan — est-ce autorisé ? Puis un humain relit la sortie du plan dans la pull request. Et enfin, apply exécute le plan enregistré exact — pas un plan frais, celui qui a été relu — pour que ce qui a été approuvé soit ce qui se produit.",
          "Les identifiants dans ce pipeline viennent de secrets injectés de courte durée ou de la fédération OIDC, jamais du dépôt. Coder une clé en dur dans un fichier .tf n'est pas un raccourci ; c'est une brèche avec un hash de commit. Et quand quelque chose tourne mal, souvenez-vous qu'il n'y a pas de commande terraform rollback : vous annulez la configuration dans le contrôle de version et appliquez l'état précédent du code. L'historique git est le bouton annuler — une raison de plus pour que chaque changement passe par lui.",
          "Protégez l'état comme les joyaux de la couronne, car c'est ce qu'il est : secrets, topologie, la carte complète de votre infrastructure. Chiffrez-le au repos, verrouillez qui peut le lire, et activez la gestion des versions sur le bucket de stockage pour qu'un état corrompu puisse être rembobiné. Exécutez terraform plan sur chaque pull request même quand rien ne semble lié à Terraform — le plan est bon marché, et la surprise qu'il attrape ne l'est jamais."
        ],
        "heading": "Le pipeline auquel vous pouvez faire confiance"
      }
    ],
    "overview": [
      "Écrire du Terraform est la moitié facile. L'exécuter en production — en sécurité, à répétition, avec d'autres humains — est la discipline dont parle cette leçon : isolation, importation du passé, garde-fous automatisés, et pipelines qui font du chemin sûr le chemin facile.",
      "Cette leçon couvre les espaces de travail et leurs limites, amener l'infrastructure existante sous gestion, la politique en tant que code, l'analyse de sécurité, et l'anatomie d'un pipeline CI/CD Terraform auquel vous pouvez faire confiance."
    ]
  }
};
