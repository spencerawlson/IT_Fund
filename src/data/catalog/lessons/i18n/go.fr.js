// Traduction fr-FR (français de France, registre « vous ») des leçons
// Go Programming (8/8 : go-basics … go-stdlib-testing en ordre de
// leçons, complétée le 2026-12-23) — source d'auteur uniquement, lue
// par scripts/export-content.mjs. Ne jamais importer depuis le code
// de l'application : les corps premium traduits passent par l'API de
// contenu avec droit d'accès, comme l'anglais. Structure strictement
// parallèle à ../go.js — le test de parité
// src/i18n/lessonI18n.test.js le vérifie. Les commandes, le code et
// les acronymes restent en anglais ; les commentaires et libellés
// sont traduits.

/** @type {Record<string, import('../../schema').LessonContent>} */
export default {
  "go-basics": {
    "cheatSheet": [
      [
        "package main + func main()",
        "Point d'entrée d'un programme exécutable"
      ],
      [
        "go run main.go",
        "Compiler et exécuter en une étape (aucun binaire conservé)"
      ],
      [
        "go build",
        "Produire un binaire réutilisable, lié statiquement"
      ],
      [
        "go mod init <path>",
        "Démarrer un module (crée go.mod)"
      ],
      [
        "go mod tidy",
        "Ajouter les dépendances manquantes / retirer les inutilisées"
      ],
      [
        "gofmt / go fmt",
        "Le seul formatage canonique — aucun débat"
      ],
      [
        "Import/variable inutilisé",
        "Erreur de compilation, pas un avertissement"
      ],
      [
        "Première lettre majuscule",
        "Exporté (public) ; la minuscule est privée au package"
      ]
    ],
    "examples": [
      {
        "code": "package main\n\nimport \"fmt\"\n\nfunc main() {\n    fmt.Println(\"Hello, cloud.\")\n}",
        "title": "Le plus petit programme Go"
      }
    ],
    "further_reading": [
      {
        "title": "A Tour of Go — visite guidée de Go",
        "url": "https://go.dev/tour/welcome/1"
      },
      {
        "title": "How to Write Go Code — écrire du code Go",
        "url": "https://go.dev/doc/code"
      },
      {
        "title": "Effective Go — Go efficace",
        "url": "https://go.dev/doc/effective_go"
      }
    ],
    "learn": [
      {
        "body": [
          "Un programme Go commence par `package main` et un point d'entrée `func main()`, et compile en un seul exécutable autonome. Cette propriété explique à elle seule la conquête de l'infrastructure par Go : le même binaire s'exécute sur votre portable, en CI et dans un conteneur scratch où rien d'autre n'est installé. Pendant le développement, `go run main.go` compile et exécute en une étape sans conserver le binaire ; `go build` produit l'artefact réutilisable que vous livrez réellement.",
          "L'affichage est le travail de la bibliothèque standard : `fmt.Println(\"text\")`, après l'import de `\"fmt\"`. Remarquez la majuscule — ce n'est pas stylistique. En Go, une première lettre majuscule marque un nom comme exporté (public) ; les noms en minuscules sont privés au package. Le langage n'a aucun mot-clé `public` ; la visibilité est une convention de nommage que le compilateur impose."
        ],
        "heading": "Un seul binaire, aucun runtime"
      },
      {
        "body": [
          "Le Go moderne organise le code en modules. `go mod init <module-path>` crée `go.mod`, qui enregistre le chemin du module, la version de Go et vos dépendances ; `go.sum` épingle leurs empreintes cryptographiques. `go mod tidy` maintient les deux fichiers honnêtes, en ajoutant ce qui manque et en retirant ce qui est inutilisé, tandis que `go get` récupère une dépendance précise. C'est une surface petite et prévisible — délibérément."
        ],
        "heading": "Les modules et la commande go"
      },
      {
        "body": [
          "Les choix les plus tranchés de Go sont imposés par le compilateur, pas suggérés par un guide de style. `gofmt` (lancé par `go fmt`) réécrit votre code dans le seul format canonique — les débats de formatage n'existent tout simplement pas dans les équipes Go. Un import inutilisé ou une variable locale inutilisée est une erreur de compilation, pas un avertissement que vous pouvez ignorer ; le langage préfère vous agacer maintenant que laisser le code mort s'accumuler. Peu de mots-clés, pas d'héritage, pas de conversions implicites, une concurrence intégrée : la thèse de conception est qu'un petit langage avec une seule façon évidente de faire les choses passe mieux à l'échelle, entre équipes et au fil des années, qu'un langage maximalement expressif."
        ],
        "heading": "La voie Go : la simplicité, imposée"
      }
    ],
    "overview": [
      "Go est un langage compilé construit autour d'une idée radicale : la simplicité est une fonctionnalité. Né chez Google, par frustration face à la complexité des grandes bases de code C++ et à la lenteur des constructions, il compile en un seul binaire natif lié statiquement — aucun runtime, aucun interpréteur, aucun enfer de dépendances sur la machine cible. Déposez le binaire sur un serveur ou dans un conteneur, et il s'exécute.",
      "Cette leçon couvre ce qu'est Go, le système de modules et la commande `go`, ainsi que la philosophie de conception — une seule façon évidente de faire les choses, imposée par la chaîne d'outils — qui façonne chaque ligne que vous écrirez."
    ]
  },
  "go-collections": {
    "cheatSheet": [
      [
        "[4]int vs []int",
        "Tableau de taille fixe (longueur dans le type) contre slice dynamique"
      ],
      [
        "s = append(s, v)",
        "Faire grandir un slice — toujours réaffecter le résultat"
      ],
      [
        "len vs cap",
        "Éléments détenus contre espace du tableau sous-jacent"
      ],
      [
        "make([]int, 0, 10)",
        "Slice vide pré-dimensionné à une capacité de 10"
      ],
      [
        "v, ok := m[k]",
        "Virgule-ok : distingue une clé manquante d'un zéro stocké"
      ],
      [
        "delete(m, k)",
        "Retirer une clé (sans effet si absente)"
      ],
      [
        "for i, v := range s",
        "Index + une COPIE de chaque élément"
      ],
      [
        "Ordre d'itération des maps",
        "Aléatoire — triez les clés pour le déterminisme"
      ]
    ],
    "examples": [
      {
        "code": "s := make([]int, 0, 4)\ns = append(s, 1, 2)          // réaffecter : append peut réallouer\n\ncounts := map[string]int{}\ncounts[\"go\"]++\nif v, ok := counts[\"rust\"]; ok {\n    fmt.Println(\"seen:\", v)  // ok est faux : clé absente\n}",
        "title": "Slices, maps et l'idiome virgule-ok"
      }
    ],
    "further_reading": [
      {
        "title": "A Tour of Go — plus de types : structures, slices et maps",
        "url": "https://go.dev/tour/moretypes/1"
      },
      {
        "title": "Go Slices: usage and internals — le blog Go",
        "url": "https://go.dev/blog/slices-intro"
      },
      {
        "title": "Go Maps in Action — le blog Go",
        "url": "https://go.dev/blog/maps"
      }
    ],
    "learn": [
      {
        "body": [
          "La longueur d'un tableau fait partie de son type — `[4]int` et `[5]int` sont des types différents — ce qui rend les tableaux précis mais rigides. Les slices sont ce que vous utilisez presque partout : des vues dynamiques et bon marché dans un tableau sous-jacent. En faire grandir un, c'est `append`, et le détail critique est que `append` peut allouer un nouveau tableau sous-jacent, donc vous devez réaffecter le résultat : `s = append(s, v)`. Oublier l'affectation est le bogue classique du débutant.",
          "Deux nombres décrivent un slice : `len` (les éléments qu'il détient) et `cap` (l'espace du tableau sous-jacent disponible depuis le début du slice). `make([]int, 0, 10)` crée un slice vide pré-dimensionné avec une capacité de 10 — longueur zéro, aucune réallocation gaspillée pendant que vous ajoutez. Pré-dimensionner quand vous connaissez la taille approximative est l'un des gains de performance les moins chers en Go."
        ],
        "heading": "Les tableaux sont fixes ; les slices sont l'outil de travail"
      },
      {
        "body": [
          "Les maps viennent de `make(map[string]int)` ou d'un littéral, et lire une clé manquante renvoie la valeur zéro du type de valeur plutôt qu'une erreur — pratique, mais ambigu quand zéro est une valeur stockée légitime. L'idiome virgule-ok le résout : `v, ok := m[key]` met `ok` à vrai seulement si la clé existe. Supprimer, c'est `delete(m, key)` (sans effet quand la clé est absente). Et encore une chose à intérioriser tôt : itérer sur une map visite les clés dans un ordre délibérément aléatoire, donc triez les clés chaque fois que le déterminisme compte."
        ],
        "heading": "Les maps et l'idiome virgule-ok"
      },
      {
        "body": [
          "`for i, v := range s` vous donne l'index et une copie de chaque élément — une copie, ce qui signifie qu'affecter `v` ne change rien dans le slice ; modifiez plutôt via `s[i]`. Sur une map, `range` produit des paires clé et valeur. Cette sémantique est simple une fois énoncée et infiniment déroutante jusqu'à ce qu'elle le soit, alors énonçons-la encore une fois : `v` est une copie. Indexez pour modifier."
        ],
        "heading": "Range : sachez ce que vous tenez"
      }
    ],
    "overview": [
      "Les structures de données de Go sont peu nombreuses et tranchées : les tableaux sont des valeurs de taille fixe, les slices sont les vues dynamiques que vous utilisez réellement, et les maps sont les tables de hachage intégrées. La boucle `range` les relie — avec une sémantique assez précise pour que la mal comprendre soit un rite de passage qu'il vaut mieux sauter.",
      "Cette leçon couvre les tableaux contre les slices, la croissance avec `append`, `len` contre `cap`, les maps et l'idiome virgule-ok, et ce que `range` vous remet réellement."
    ]
  },
  "go-concurrency": {
    "cheatSheet": [
      [
        "go f()",
        "Démarrer une goroutine (légère, gérée par le runtime)"
      ],
      [
        "ch <- v / v := <-ch",
        "Envoyer / recevoir sur un canal"
      ],
      [
        "make(chan int) vs make(chan int, N)",
        "Non tamponné (rendez-vous) contre tamponné (détient N)"
      ],
      [
        "Partager la mémoire en communiquant",
        "Préférez les canaux à l'état partagé verrouillé"
      ],
      [
        "select",
        "Attendre plusieurs canaux ; default le rend non bloquant"
      ],
      [
        "sync.WaitGroup",
        "Add/Done/Wait — attendre que les goroutines se terminent"
      ],
      [
        "sync.Mutex",
        "Lock/Unlock une section critique (différez le Unlock)"
      ],
      [
        "go test -race",
        "Détecteur de courses : signale l'accès partagé non synchronisé"
      ]
    ],
    "examples": [
      {
        "code": "var wg sync.WaitGroup\nresults := make(chan int, 3)\n\nfor i := 0; i < 3; i++ {\n    wg.Add(1)\n    go func(n int) {\n        defer wg.Done()\n        results <- n * n\n    }(i)\n}\nwg.Wait()          // les trois goroutines sont terminées\nclose(results)",
        "title": "Distribuer, attendre, collecter"
      }
    ],
    "further_reading": [
      {
        "title": "A Tour of Go — concurrence",
        "url": "https://go.dev/tour/concurrency/1"
      },
      {
        "title": "Effective Go — concurrence",
        "url": "https://go.dev/doc/effective_go"
      },
      {
        "title": "Share Memory By Communicating — parcours de code Go",
        "url": "https://go.dev/doc/codewalk/sharemem/"
      }
    ],
    "learn": [
      {
        "body": [
          "Une goroutine commence par un seul mot-clé — `go someFunction()` — et coûte environ quelques kilo-octets de pile, multiplexée par l'ordonnanceur du runtime sur un petit pool de threads du système d'exploitation. Des milliers peuvent s'exécuter en concurrence sans le surcoût qui rend les threads du système précieux. Une mise en garde pour les nouveaux venus : `main` n'attend pas. Lancez une goroutine et revenez de `main`, et le programme se termine avec elle — la coordination, couverte ci-dessous, est la façon d'empêcher cela."
        ],
        "heading": "Goroutines : des threads, sans le poids"
      },
      {
        "body": [
          "Un canal est un conduit typé entre goroutines : `ch <- v` envoie, `v := <-ch` reçoit. Un canal non tamponné (`make(chan int)`) bloque jusqu'à ce que l'expéditeur et le récepteur se rencontrent — un rendez-vous qui synchronise autant qu'il transfère. Un canal tamponné (`make(chan int, 10)`) détient jusqu'à N valeurs, laissant l'expéditeur continuer jusqu'à ce que le tampon se remplisse. La devise est un principe de conception, pas un slogan : préférez passer des valeurs par les canaux plutôt que garder des variables partagées avec des verrous, et des catégories entières de raisonnement sur les entrelacements disparaissent simplement.",
          "`select` est l'autre moitié du modèle : il attend plusieurs opérations de canal et continue avec celle qui est prête en premier, avec un cas `default` optionnel qui le rend non bloquant. Délais d'attente, annulation, entrée depuis plusieurs producteurs — `select` est la construction derrière tout cela."
        ],
        "heading": "Partager la mémoire en communiquant"
      },
      {
        "body": [
          "Certains problèmes veulent encore les outils classiques, et le package `sync` les fournit. `sync.WaitGroup` compte les goroutines jusqu'à zéro (`Add`, `Done`, `Wait`) — la façon standard de faire attendre `main` pour ses travailleurs. `sync.Mutex` garde une section critique avec `Lock`/`Unlock` (différez le déverrouillage ; l'oublier est le bogue classique). Ratez la coordination et vous rencontrez le détecteur d'interblocage : si chaque goroutine est bloquée avec personne pour les débloquer, le runtime arrête le programme avec « all goroutines are asleep ». Et pour les bogues plus subtils, le détecteur de courses (`go test -race`) instrumente votre programme pour signaler l'accès concurrent non synchronisé à la mémoire partagée — lancez-le en CI et remerciez-vous plus tard."
        ],
        "heading": "Primitives de coordination"
      }
    ],
    "overview": [
      "La concurrence est le super-pouvoir de Go et sa carte de visite. Les goroutines — des threads légers gérés par le runtime — rendent bon marché le lancement de milliers de tâches concurrentes, et les canaux donnent à ces tâches une façon disciplinée de se parler. La devise directrice inverse l'instinct habituel : ne communiquez pas en partageant la mémoire ; partagez la mémoire en communiquant.",
      "Cette leçon couvre les goroutines, les canaux (tamponnés et non tamponnés), `select`, et les primitives de coordination du package `sync`."
    ]
  },
  "go-control-functions": {
    "cheatSheet": [
      [
        "for",
        "La seule boucle : formes classique, while et infinie"
      ],
      [
        "switch (sans condition)",
        "Agit comme une chaîne if/else-if"
      ],
      [
        "Pas de chute par défaut",
        "Chaque cas se termine automatiquement"
      ],
      [
        "(result, error)",
        "Retours multiples — la base de la gestion des erreurs en Go"
      ],
      [
        "defer f.Close()",
        "S'exécute au retour de la fonction ; idéal pour le nettoyage"
      ],
      [
        "LIFO",
        "Plusieurs defers s'exécutent dans l'ordre inverse de déclaration"
      ],
      [
        "func sum(nums ...int)",
        "Variadique : nombre variable d'arguments"
      ],
      [
        "_",
        "Identifiant vide : rejeter visiblement une valeur"
      ]
    ],
    "examples": [
      {
        "code": "func readFirst(path string) (string, error) {\n    f, err := os.Open(path)\n    if err != nil {\n        return \"\", err\n    }\n    defer f.Close()   // s'exécute quand readFirst renvoie, tout chemin\n\n    buf := make([]byte, 64)\n    n, _ := f.Read(buf)   // _ rejette le second retour\n    return string(buf[:n]), nil\n}",
        "title": "Defer et retours multiples"
      }
    ],
    "further_reading": [
      {
        "title": "A Tour of Go — instructions de contrôle de flux",
        "url": "https://go.dev/tour/flowcontrol/1"
      },
      {
        "title": "Defer, Panic, and Recover — le blog Go",
        "url": "https://go.dev/blog/defer-panic-and-recover"
      },
      {
        "title": "Effective Go — fonctions",
        "url": "https://go.dev/doc/effective_go"
      }
    ],
    "learn": [
      {
        "body": [
          "`for` est la seule boucle, et elle porte trois chapeaux : le classique `for i := 0; i < n; i++`, la forme while `for condition { ... }` (retirez simplement les clauses d'initialisation et de post-étape), et l'infinie `for { ... }`. Un seul mot-clé à apprendre, zéro ambiguïté sur la construction qui convient. `switch` est tout aussi rationalisé : les cas ne tombent pas dans le suivant (contrairement à C), donc le `break` que vous écririez défensivement ailleurs est inutile — et la rare chute intentionnelle utilise un mot-clé explicite `fallthrough`. Un `switch` sans condition lit ses cas comme des expressions booléennes, ce qui vous donne une chaîne if/else-if plus propre."
        ],
        "heading": "Une boucle, plusieurs formes"
      },
      {
        "body": [
          "Les fonctions Go peuvent renvoyer plusieurs valeurs — `func div(a, b int) (int, error)` — et cette seule capacité façonne tout le langage : le second retour est, par convention, l'erreur, vérifiée explicitement par chaque appelant. Les paramètres peuvent être nommés dans la signature, ce qui les pré-initialise aux valeurs zéro et permet à un `return` nu de rendre leur état actuel. Les fonctions variadiques (`func sum(nums ...int)`) acceptent n'importe quel nombre d'arguments, reçus à l'intérieur comme un slice. Et quand une fonction renvoie quelque chose dont vous n'avez pas besoin, l'identifiant vide `_` le rejette visiblement : `v, _ := f()`. Rien n'est silencieusement abandonné."
        ],
        "heading": "Des fonctions qui en disent plus"
      },
      {
        "body": [
          "`defer` planifie un appel à exécuter quand la fonction englobante renvoie — `defer f.Close()` juste après l'ouverture d'un fichier, et la fermeture a lieu quel que soit le chemin de retour exécuté. C'est la réponse de Go à try/finally, sans l'imbrication. Quand plusieurs defers s'empilent, ils s'exécutent en dernier entré, premier sorti : l'appel différé le plus récent s'exécute en premier, ce qui reflète la façon dont les ressources imbriquées doivent se défaire. Bien utilisé, `defer` rend les fuites de ressources structurellement difficiles."
        ],
        "heading": "Defer : un nettoyage que vous ne pouvez pas oublier"
      }
    ],
    "overview": [
      "Go prend le minimalisme au sérieux dans le flux de contrôle : il y a exactement un mot-clé de boucle, `switch` ne tombe pas dans le cas suivant, et les fonctions peuvent renvoyer plusieurs valeurs — une petite fonctionnalité aux conséquences énormes, car elle sous-tend tout le modèle de gestion des erreurs. Moins de syntaxe à apprendre, moins de façons d'être surpris.",
      "Cette leçon couvre l'unique `for`, le `switch` expressif, les retours multiples et `defer` — la réponse élégante de Go au nettoyage."
    ]
  },
  "go-errors": {
    "cheatSheet": [
      [
        "(value, error)",
        "Erreurs renvoyées comme valeurs, par convention en dernier"
      ],
      [
        "if err != nil",
        "Le motif de base du traitement explicite"
      ],
      [
        "errors.New / fmt.Errorf",
        "Créer / formater des erreurs"
      ],
      [
        "%w",
        "Envelopper une erreur, en gardant la chaîne inspectable"
      ],
      [
        "errors.Is(err, target)",
        "Correspondre à une sentinelle à travers la chaîne d'enveloppement"
      ],
      [
        "errors.As(err, &t)",
        "Extraire la première erreur d'un type donné"
      ],
      [
        "panic",
        "États irrécupérables uniquement — jamais les erreurs ordinaires"
      ],
      [
        "recover()",
        "Arrête le déroulement, mais uniquement dans une fonction différée"
      ]
    ],
    "examples": [
      {
        "code": "if _, err := os.Open(\"app.toml\"); err != nil {\n    return fmt.Errorf(\"load config: %w\", err)\n}\n// plus tard, au site d'appel :\nif errors.Is(err, os.ErrNotExist) {\n    // traiter le cas du fichier manquant spécifiquement\n}",
        "title": "Envelopper, puis inspecter"
      }
    ],
    "further_reading": [
      {
        "title": "Error handling and Go — le blog Go",
        "url": "https://go.dev/blog/error-handling-and-go"
      },
      {
        "title": "Effective Go — erreurs",
        "url": "https://go.dev/doc/effective_go"
      },
      {
        "title": "errors — documentation du package Go",
        "url": "https://pkg.go.dev/errors"
      }
    ],
    "learn": [
      {
        "body": [
          "Le motif de base est trois lignes que vous écrirez dix mille fois : appeler, vérifier, traiter. `if err != nil { return err }`. Une erreur est tout ce qui implémente la minuscule interface `error` — une seule méthode, `Error() string` — créée avec `errors.New(\"message\")` ou formatée avec `fmt.Errorf`. Parce que les erreurs sont juste des valeurs, elles circulent par les mêmes canaux que les données : renvoyées, enveloppées, journalisées, comparées. Et parce que le traitement est explicite, en ignorer une est un choix visible — `_ = f()` annonce la décision plutôt que de la cacher. Les échecs silencieux, avertissent les cartes, sont ce que vous obtenez quand un langage vous laisse oublier."
        ],
        "heading": "Les erreurs sont des valeurs, pas des exceptions"
      },
      {
        "body": [
          "Les vrais programmes ajoutent du contexte pendant que les erreurs remontent, et le verbe `%w` de Go dans `fmt.Errorf(\"open config: %w\", err)` enveloppe l'erreur sous-jacente pour que la chaîne reste inspectable. Deux fonctions font ensuite l'interrogatoire : `errors.Is(err, target)` demande si quoi que ce soit dans la chaîne correspond à une erreur sentinelle (la bonne façon de comparer, puisque l'égalité directe se brise à travers l'enveloppement), et `errors.As(err, &target)` trouve la première erreur d'un type donné et l'affecte pour une inspection plus proche. Ensemble, elles remplacent l'habitude fragile de comparer les messages d'erreur comme des chaînes."
        ],
        "heading": "Envelopper et inspecter les chaînes d'erreurs"
      },
      {
        "body": [
          "Puis il y a `panic` — et la discipline autour est absolue. Panic est pour le vraiment exceptionnel et habituellement irrécupérable : invariants violés, bogues du programmeur, états impossibles. Il déroule la pile, en exécutant les appels différés au passage, ce qui fait de `recover()` — appelable uniquement dans une fonction différée — le mécanisme pour transformer une panique en erreur renvoyée à une frontière de package. Les échecs ordinaires et prévisibles sont renvoyés comme erreurs ; les paniques sont pour quand les hypothèses du programme sont brisées. Confondre les deux est le moyen le plus rapide d'écrire du Go non idiomatique."
        ],
        "heading": "Panic n'est pas la gestion des erreurs"
      }
    ],
    "overview": [
      "Go n'a fameusement aucune exception. À la place, les fonctions qui peuvent échouer renvoient leur erreur comme une valeur ordinaire — par convention le dernier retour — et les appelants la vérifient, explicitement, à chaque fois. C'est verbeux par conception : le langage préfère rendre la gestion des erreurs visible que laisser les échecs se cacher derrière un flux de contrôle invisible.",
      "Cette leçon couvre le motif de la valeur d'erreur, la création et l'enveloppement des erreurs, l'inspection des chaînes avec `errors.Is`/`errors.As`, et où `panic` appartient réellement."
    ]
  },
  "go-stdlib-testing": {
    "cheatSheet": [
      [
        "net/http",
        "Serveurs (HandleFunc/ListenAndServe) et clients dans la stdlib"
      ],
      [
        "json.Marshal / Unmarshal",
        "Encoder/décoder du JSON"
      ],
      [
        "`json:\"name,omitempty\"`",
        "Étiquette de structure : correspondance de champ (champs exportés uniquement)"
      ],
      [
        "context.Context",
        "Échéances, annulation, valeurs à portée de requête"
      ],
      [
        "*_test.go / TestXxx",
        "Fichiers et fonctions de test ; lancez avec go test"
      ],
      [
        "Tests pilotés par table",
        "Slice de cas + sous-tests t.Run — le style idiomatique"
      ],
      [
        "BenchmarkXxx / go test -bench",
        "Benchmarks avec comptes d'itérations calibrés"
      ],
      [
        "go vet",
        "Vérification statique du code suspect mais légal"
      ],
      [
        "go test -cover",
        "Rapport de couverture des instructions"
      ]
    ],
    "examples": [
      {
        "code": "http.HandleFunc(\"/hi\", func(w http.ResponseWriter, r *http.Request) {\n    fmt.Fprintln(w, \"hello\")\n})\nhttp.ListenAndServe(\":8080\", nil)\n\nfunc TestAdd(t *testing.T) {\n    cases := []struct{ a, b, want int }{{1, 2, 3}, {-1, 1, 0}}\n    for _, c := range cases {\n        if got := c.a + c.b; got != c.want {\n            t.Errorf(\"got %d, want %d\", got, c.want)\n        }\n    }\n}",
        "title": "Un serveur et un test piloté par table"
      }
    ],
    "further_reading": [
      {
        "title": "Standard library — documentation des packages Go",
        "url": "https://pkg.go.dev/std"
      },
      {
        "title": "Add a test — tutoriel Go",
        "url": "https://go.dev/doc/tutorial/add-a-test"
      },
      {
        "title": "net/http — documentation du package Go",
        "url": "https://pkg.go.dev/net/http"
      }
    ],
    "learn": [
      {
        "body": [
          "Un serveur HTTP capable de production tient en quelques lignes : `http.HandleFunc` enregistre un gestionnaire, `http.ListenAndServe` commence à écouter. L'encodage JSON est `json.Marshal` et `json.Unmarshal` depuis `encoding/json`, avec des étiquettes de structure contrôlant la correspondance — `` `json:\"name,omitempty\"` `` renomme un champ et le saute quand il est vide, et seuls les champs exportés (majuscule) sont marshalés du tout. Pour les valeurs à portée de requête, les échéances et l'annulation, `context.Context` traverse les frontières d'API ; `ctx.Done()` se ferme quand le travail doit s'arrêter. Ce ne sont pas des API jouets — elles font tourner une fraction significative des services backend d'Internet."
        ],
        "heading": "La bibliothèque standard fait le gros du travail"
      },
      {
        "body": [
          "Les tests vivent dans des fichiers `*_test.go` comme `func TestXxx(t *testing.T)`, lancés avec `go test`. Le style idiomatique est le test piloté par table : un slice de cas entrée/attendu itéré avec des sous-tests via `t.Run`, qui se lit comme une spécification et grandit gracieusement. Les benchmarks suivent la même forme (`func BenchmarkXxx(b *testing.B)`, bouclant jusqu'à `b.N` pendant que le framework calibre les itérations), et `go test -cover` rapporte la couverture des instructions. `go vet` ajoute un passage statique pour les constructions suspectes mais légales — mauvais verbes `Printf`, code inatteignable — attrapant ce que le compilateur permet mais qu'un humain ne permettrait pas."
        ],
        "heading": "Tester à la façon Go"
      },
      {
        "body": [
          "Mettez les pièces ensemble et le résultat dans l'industrie a du sens. Les binaires statiques se déploient partout sans runtime. Les constructions prennent des secondes, pas des minutes. La concurrence est un mot-clé, pas une bibliothèque. La bibliothèque standard couvre le réseau et l'encodage dont les services ont besoin. Docker, Kubernetes et Terraform sont tous écrits en Go — pas par coïncidence, mais parce que les forces du langage correspondent exactement à ce que le logiciel d'infrastructure exige : rapide à construire, bon marché à exécuter, facile à exploiter."
        ],
        "heading": "Pourquoi Go a gagné le cloud-native"
      }
    ],
    "overview": [
      "Go est livré avec une bibliothèque standard que d'autres écosystèmes appelleraient un framework : serveurs et clients HTTP, JSON, cryptographie, gabarits et une chaîne d'outils de test — tout dans la boîte, tout documenté, tout stable. C'est une stratégie délibérée : moins de dépendances tierces signifie moins de surprises de chaîne d'approvisionnement et du code qui compile encore dans cinq ans.",
      "Cette leçon couvre `net/http` et JSON, `context` pour l'annulation, la chaîne d'outils de test, et pourquoi cette combinaison a fait de Go le langage de l'infrastructure cloud-native."
    ]
  },
  "go-structs-interfaces": {
    "cheatSheet": [
      [
        "struct",
        "Collection typée de champs nommés (pas de classes)"
      ],
      [
        "func (r T) M() / func (r *T) M()",
        "Récepteur par valeur (copie) contre par pointeur (peut modifier)"
      ],
      [
        "Intégration (embedding)",
        "Composition : les champs/méthodes du type interne sont promus"
      ],
      [
        "Satisfaction implicite",
        "Aucun mot-clé implements — les méthodes seules qualifient un type"
      ],
      [
        "Petites interfaces",
        "Préférez les interfaces à une méthode définies là où elles sont utilisées"
      ],
      [
        "i.(T) / switch de type",
        "Récupérer le type concret depuis une interface"
      ],
      [
        "interface{} / any",
        "Satisfaite par chaque valeur — à utiliser avec parcimonie"
      ],
      [
        "nil",
        "Valeur zéro des interfaces et des pointeurs"
      ]
    ],
    "examples": [
      {
        "code": "type Speaker interface { Speak() string }\n\ntype Dog struct{ Name string }\nfunc (d Dog) Speak() string { return \"woof\" }\n// Dog satisfait Speaker implicitement — aucune déclaration nécessaire\n\nfunc announce(s Speaker) { fmt.Println(s.Speak()) }",
        "title": "Les interfaces implicites en action"
      }
    ],
    "further_reading": [
      {
        "title": "Effective Go — structures",
        "url": "https://go.dev/doc/effective_go#structs"
      },
      {
        "title": "A Tour of Go — méthodes et interfaces",
        "url": "https://go.dev/tour/methods/1"
      },
      {
        "title": "Go specification — types structure",
        "url": "https://go.dev/ref/spec#Struct_types"
      }
    ],
    "learn": [
      {
        "body": [
          "Une structure est une collection typée de champs nommés — des données, rien de plus. Le comportement s'attache par des méthodes, déclarées avec un récepteur avant le nom de la fonction : `func (r Rectangle) Area() float64`. Le choix du récepteur compte : un récepteur par valeur opère sur une copie, tandis qu'un récepteur par pointeur (`func (r *Rectangle) Grow()`) peut modifier l'original et évite de copier de grandes structures. La règle empirique est simple — si la méthode modifie, ou si la structure est grande, utilisez un récepteur par pointeur.",
          "Le travail de l'héritage est fait par l'intégration : placez une structure dans une autre et ses champs et méthodes sont promus, appelables comme s'ils étaient définis sur le type externe. C'est de la composition avec du sucre syntaxique — vous assemblez des comportements plus grands à partir de plus petits au lieu de construire des hiérarchies de classes. Les concepteurs de Go considéraient les arbres d'héritage profonds comme un passif, et le langage ne les offre tout simplement pas."
        ],
        "heading": "Structures plus méthodes"
      },
      {
        "body": [
          "Une interface liste des signatures de méthodes, et un type la satisfait implicitement — il n'y a aucun mot-clé `implements`, aucune étape d'enregistrement. S'il a les méthodes, il est qualifié. Ce typage structurel garde les dépendances minimales : définissez de petites interfaces (souvent une seule méthode, comme `io.Reader` ou `io.Writer`) au point d'utilisation, et tout type de tout package qui correspond peut se brancher. Pour récupérer un type concret depuis une valeur d'interface, utilisez une assertion de type — `v, ok := i.(MyType)` — ou un switch de type quand plusieurs cas sont possibles.",
          "L'interface vide, `interface{}` (alias moderne `any`), est satisfaite par chaque valeur. C'est la trappe de secours pour les données vraiment hétérogènes, mais le Go idiomatique atteint d'abord les types concrets ou les génériques — `any` partout est une odeur de conception. Et notez les valeurs zéro : les interfaces et les pointeurs commencent tous deux à `nil`, et appeler une méthode sur une interface nil panique. Nil est honnête sur le fait de n'être rien ; il refuse simplement de prétendre le contraire."
        ],
        "heading": "Les interfaces, satisfaites par la structure"
      },
      {
        "body": [
          "Les interfaces Go fonctionnent le mieux quand elles sont petites et définies par le code qui les utilise. Le `io.Reader` de la bibliothèque standard a une seule méthode, `Read(p []byte) (n int, err error)`, pourtant les fichiers, les connexions réseau, les tampons et les corps HTTP le satisfont tous, donc une fonction peut lire depuis n'importe lequel d'entre eux. Définissez une interface dans le package consommateur avec seulement les méthodes dont il a besoin ; cela garde les dépendances lâches et rend les tests avec un faux faciles.",
          "Souvenez-vous de la règle des ensembles de méthodes : une méthode avec un récepteur par pointeur appartient à `*T`, pas à `T`, donc une valeur de type `T` ne satisfait pas une interface qui en a besoin. Aussi, une interface détenant un pointeur nil typé n'est pas elle-même nil : renvoyer `var p *MyErr = nil` comme `error` donne une erreur non nil. Renvoyez un `nil` littéral quand il n'y a pas d'erreur."
        ],
        "heading": "Concevoir avec de petites interfaces"
      }
    ],
    "overview": [
      "Go n'a ni classes ni héritage — une omission délibérée, pas une fonctionnalité manquante. Les structures regroupent des champs nommés, les méthodes s'attachent via des récepteurs, et la réutilisation vient de la composition : intégrer un type dans un autre. Le polymorphisme arrive par les interfaces, satisfaites implicitement — si votre type a les méthodes, il est qualifié, aucune déclaration requise.",
      "Cette leçon couvre les structures et les méthodes, les récepteurs par valeur contre par pointeur, les interfaces implicites, l'intégration (embedding) et l'interface vide."
    ]
  },
  "go-types": {
    "cheatSheet": [
      [
        "x := 5",
        "Déclaration courte (fonctions uniquement), type inféré"
      ],
      [
        "var x int",
        "Déclaration explicite ; commence à la valeur zéro"
      ],
      [
        "Valeurs zéro",
        "0, \"\", false — jamais « indéfini »"
      ],
      [
        "float64(i)",
        "Les conversions sont toujours explicites — aucun mélange implicite"
      ],
      [
        "byte = uint8",
        "Un seul octet"
      ],
      [
        "rune = int32",
        "Un point de code Unicode"
      ],
      [
        "const Pi = 3.14",
        "Constante de compilation (pas de :=, non adressable)"
      ],
      [
        "iota",
        "Constantes successives dans un bloc const (0, 1, 2…)"
      ],
      [
        "len(s)",
        "Nombre d'octets d'une chaîne, pas nombre de runes"
      ]
    ],
    "examples": [
      {
        "code": "type Shape interface{ Area() float64 }\n\ntype Rect struct{ W, H float64 }\nfunc (r Rect) Area() float64 { return r.W * r.H }\n\nfunc total(shapes []Shape) float64 {\n    sum := 0.0\n    for _, s := range shapes { sum += s.Area() }\n    return sum\n}\n// total([]Shape{Rect{2, 3}, Rect{1, 1}}) == 7",
        "explanation": "Rect satisfait Shape implicitement en ayant une méthode Area ; Go n'a aucun mot-clé « implements ».",
        "title": "Structures, méthodes et interfaces"
      }
    ],
    "further_reading": [
      {
        "title": "A Tour of Go — les bases",
        "url": "https://go.dev/tour/basics/1"
      },
      {
        "title": "The Go Programming Language Specification — spécification du langage Go",
        "url": "https://go.dev/ref/spec"
      },
      {
        "title": "builtin — documentation du package Go",
        "url": "https://pkg.go.dev/builtin"
      }
    ],
    "learn": [
      {
        "body": [
          "Dans les fonctions, `x := 5` déclare et initialise d'un seul geste, en inférant le type — la déclaration courte de variable que vous utiliserez le plus. Au niveau du package, ou quand vous voulez un type explicite ou une valeur zéro, la forme `var` prend le relais : `var x int` ou `var x int = 5`. Les deux sont typées statiquement ; Go vous laisse simplement sauter ce que le compilateur peut voir.",
          "Ce que Go ne fera pas, c'est deviner entre types. Affecter un `int` là où un `float64` est attendu est une erreur de compilation — les conversions sont toujours explicites, comme dans `float64(i)`. Cela ressemble à une cérémonie jusqu'au jour où cela attrape un bogue de précision qu'un langage à conversion silencieuse aurait livré."
        ],
        "heading": "La déclaration en deux saveurs"
      },
      {
        "body": [
          "Chaque type Go a une valeur zéro, et les variables non initialisées la détiennent : `0` pour les nombres, `\"\"` pour les chaînes, `false` pour les booléens. Il n'y a pas d'« indéfini » — `var s string` est la chaîne vide, pas nil, pas des données aléatoires. Les types utiles sont conçus autour de cela : un `bytes.Buffer` ou un `sync.Mutex` est prêt à l'emploi dès que vous le déclarez, aucun constructeur requis. Les valeurs zéro sont l'une des fonctionnalités de productivité les plus discrètes de Go."
        ],
        "heading": "Chaque type commence quelque part : les valeurs zéro"
      },
      {
        "body": [
          "Les chaînes sont des séquences immuables d'octets — construisez-les avec `strings.Builder` ou convertissez-les en `[]byte` quand vous devez les modifier. Le type `byte` est un alias de `uint8` ; un `rune` est un alias de `int32` détenant un point de code Unicode, ce que `range` produit quand vous itérez sur une chaîne. Un bord tranchant : `len(s)` compte les octets, pas les runes, donc le texte UTF-8 multi-octets exige `utf8.RuneCountInString`. Les constantes se déclarent avec `const` (compilation uniquement, pas de `:=`, impossible de prendre leur adresse), et `iota` génère des constantes entières successives dans un bloc `const` — la façon idiomatique d'écrire des énumérations."
        ],
        "heading": "Texte, octets et constantes"
      }
    ],
    "overview": [
      "Le système de types de Go est délibérément ennuyeux — et c'est un compliment. Les déclarations viennent en deux saveurs, chaque type a une valeur zéro pour que rien ne soit jamais « non initialisé », et le compilateur refuse de convertir silencieusement entre types numériques. Ennuyeux, ici, signifie prévisible : le code fait ce qu'il dit, sur chaque machine, à chaque fois.",
      "Cette leçon couvre les déclarations, les valeurs zéro, l'absence de conversion implicite, les types texte et les constantes."
    ]
  }
};
