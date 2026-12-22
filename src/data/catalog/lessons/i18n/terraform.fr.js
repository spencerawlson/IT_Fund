// Traduction fr-FR (français de France, registre « vous ») des leçons
// Terraform & Infrastructure as Code (2/9 : tf-iac-basics,
// tf-core-workflow en ordre de leçons, ajoutées le 2026-12-22 ;
// tf-resources … tf-prod-security restent) — source d'auteur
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
  }
};
