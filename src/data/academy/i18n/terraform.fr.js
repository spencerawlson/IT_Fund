// Traduction fr-FR (français de France, registre « vous ») des decks
// Terraform tf-iac-basics, tf-core-workflow (2 decks, 22 cartes,
// 2 puzzles) — tranche cartes du 2026-12-22, qui accompagne les
// leçons Terraform traduites (2/9). SOURCE D'AUTEUR UNIQUEMENT :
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
  }
};
