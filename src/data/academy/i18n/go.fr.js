// Traduction fr-FR (français de France, registre « vous ») des decks
// Go (8 decks, 80 cartes, 3 puzzles) — tranche cartes du 2026-12-23,
// qui accompagne les leçons Go traduites (8/8). SOURCE D'AUTEUR
// UNIQUEMENT : lue par scripts/export-content.mjs via cardsI18n.js ;
// ne jamais importer depuis le code de l'application (les réponses
// premium ne doivent pas entrer dans le bundle public). Règle de
// l'UUID partagé : chaque traduction recouvre l'UUID anglais de la
// même carte (la progression est clé par UUID), jamais un nouvel
// UUID ni un rev augmenté. Commandes, code et acronymes restent en
// anglais. Rangs de longueur de la bonne réponse quasi uniformes,
// dans le garde-fou 20–30 % de l'exportateur. Titres et résumés
// repris de la tranche catalogue.
// Authoring source only — exporter-read; shared-UUID overlays, see cardsI18n.js.
export default {
  "go-basics": {
    "cards": {
      "0e4dbc3c-ac69-4e55-bb39-7ab1f20f0fc5": {
        "a": "go mod tidy",
        "q": "Quelle commande télécharge et range les dépendances ?",
        "wrong": [
          "go get --all",
          "go deps",
          "go install deps"
        ],
        "x": "Elle ajoute les modules manquants et retire les inutilisés dans go.mod/go.sum."
      },
      "11dd86ee-8fb9-43a1-82bd-dac620c2160a": {
        "a": "fmt.Println(\"text\")",
        "q": "Comment affichez-vous une ligne sur stdout ?",
        "wrong": [
          "print(\"text\"), en principe",
          "console.log(\"text\"), pour l'usage général",
          "System.out(\"text\"), dans l'ensemble"
        ],
        "x": "Importez d'abord le package \"fmt\"."
      },
      "19217b7e-5ecb-452b-9d69-41e4f8507366": {
        "a": "Compilé en un seul binaire natif, lié statiquement par défaut, pour l'usage quotidien",
        "q": "Go est-il compilé ou interprété ?",
        "wrong": [
          "Interprété",
          "Compilé en bytecode portable qui s'exécute sur une machine virtuelle",
          "Les deux, via JIT"
        ],
        "x": "Ce binaire autonome est la raison pour laquelle Go est populaire pour le déploiement et les conteneurs (cgo peut introduire une liaison dynamique à la bibliothèque C)."
      },
      "897b4a25-aae1-4fdc-b676-d8ad29b6a495": {
        "a": "package main",
        "q": "Quel package un programme exécutable doit-il déclarer ?",
        "wrong": [
          "package exec",
          "package app (brièvement)",
          "package run (la forme habituelle)"
        ],
        "x": "Il doit aussi contenir un point d'entrée func main()."
      },
      "9d220215-e235-4aa7-bed6-73969e2012bc": {
        "a": "Par une première lettre majuscule (par ex. Println)",
        "q": "Comment les noms exportés (publics) sont-ils marqués en Go ?",
        "wrong": [
          "Un mot-clé export, comme dans d'autres langages",
          "Un modificateur public, comme dans Java ou C++ moderne",
          "Un trait de soulignement initial"
        ],
        "x": "les noms en minuscules sont privés au package."
      },
      "a599ff36-a7cf-49bd-8d8f-7f5ab7c89add": {
        "a": "Non — c'est une erreur de compilation",
        "q": "Go autorise-t-il un import ou une variable locale inutilisé ?",
        "wrong": [
          "Oui, avec un avertissement (comme habituellement déployé)",
          "Oui, silencieusement (comme couramment utilisé)",
          "Seuls les imports inutilisés sont autorisés"
        ],
        "x": "Cela garde le code propre mais surprend les nouveaux venus."
      },
      "bebf8124-f239-4908-8d41-c05b15876926": {
        "a": "Compile et exécute le programme en une étape",
        "q": "Que fait `go run main.go` ?",
        "wrong": [
          "Compile seulement le programme et laisse le binaire derrière",
          "L'installe globalement (pour cette configuration)",
          "Formate le code"
        ],
        "x": "go build produit plutôt un binaire réutilisable."
      },
      "e3e4bbcd-f085-435f-91e5-90ed53146039": {
        "a": "Réécrit le code au formatage canonique de Go",
        "q": "Que fait `gofmt` (go fmt) ?",
        "wrong": [
          "Vérifie le code pour les bogues et rapporte les avertissements de lint",
          "Lance les tests",
          "Construit le binaire (comme normalement configuré)"
        ],
        "x": "Go a un seul style officiel ; les débats de formatage n'existent pas."
      },
      "e63ef3a0-03eb-4b24-9013-7aaf7abefbec": {
        "a": "go mod init <module-path> (de cette façon)",
        "q": "Comment démarrez-vous un nouveau module ?",
        "wrong": [
          "go new",
          "go init module",
          "npm init"
        ],
        "x": "Il crée go.mod, qui suit les dépendances et la version de Go."
      },
      "ec113fad-8834-438c-889f-50f815ae429b": {
        "a": "La simplicité : un petit langage avec une seule façon évidente",
        "q": "Quelle est une partie clé de la philosophie de conception de Go ?",
        "wrong": [
          "Flexibilité maximale, avec de nombreuses fonctionnalités pour chaque style de code",
          "Tout est un objet (comme couramment configuré en production)",
          "Conversions magiques implicites (pour cette configuration)"
        ],
        "x": "Peu de mots-clés, pas d'héritage, concurrence et formatage intégrés."
      }
    },
    "puzzles": {
      "4b542676-abde-4d29-8236-9fd4ad7a8fb3": {
        "prompt": "Combien de mots-clés de boucle Go a-t-il ?",
        "x": "Juste `for` — il couvre les boucles de style C, la forme while (for cond {}) et l'infinie (for {})."
      },
      "61bee163-90f5-4005-a5f9-da60a2d35c01": {
        "items": [
          "go mod init example",
          "écrire package main et func main",
          "go mod tidy",
          "go build"
        ],
        "prompt": "Ordonnez les étapes pour créer et construire un nouveau programme Go.",
        "x": "Initialisez le module, écrivez le code, rangez les dépendances dans go.mod/go.sum, puis compilez le binaire."
      }
    },
    "summary": "Ce qu'est Go, les modules et la commande go.",
    "title": "Bases et outils"
  },
  "go-collections": {
    "cards": {
      "2b766508-85a6-49d4-9478-a70dca15c384": {
        "a": "Non — range sur une map visite les clés dans un ordre aléatoire",
        "q": "L'ordre d'itération des maps est-il garanti en Go ?",
        "wrong": [
          "Oui, dans l'ordre où les clés ont d'abord été insérées dans la map",
          "Oui, trié",
          "Seulement pour les clés string (dans des conditions d'exploitation normales)"
        ],
        "x": "Triez les clés si vous avez besoin de déterminisme."
      },
      "59a32dd2-83a1-4ada-9c3e-44b4adf3ec90": {
        "a": "La longueur d'un tableau est fixe et fait partie de son type ; un slice est une vue dynamique",
        "q": "Tableau contre slice en Go ?",
        "wrong": [
          "Ils sont identiques, dans une configuration de production conventionnelle, pour cette application",
          "Un slice est fixe en taille une fois créé et ne peut pas grandir au-delà de sa première longueur",
          "Un tableau peut grandir"
        ],
        "x": "Les slices sont ce que vous utilisez presque partout."
      },
      "6b1c2ac6-b8a4-4f6d-91cb-ce23625a51c7": {
        "a": "delete(m, key)",
        "q": "Comment supprimez-vous une clé d'une map ?",
        "wrong": [
          "m.remove(key), en tant que tel",
          "m[key] = nil (dans ce système)",
          "unset(m, key), dans cette conception"
        ],
        "x": "C'est sans effet si la clé est absente."
      },
      "798f4a86-1dca-4149-a1e4-8a0394e7e6c7": {
        "a": "Rien — v est une copie ; indexez avec s[i] pour modifier",
        "q": "Que se passe-t-il si vous modifiez un élément de slice dans une variable de boucle range `v` ?",
        "wrong": [
          "Il modifie l'élément du slice sur place via la copie v",
          "Il panique",
          "C'est une erreur de compilation (dans une configuration de production conventionnelle)"
        ],
        "x": "Range copie chaque élément dans v."
      },
      "9114901c-37a8-44e4-80cb-efde6af85139": {
        "a": "make(map[string]int) ou un littéral map[string]int{...}",
        "q": "Comment créez-vous une map ?",
        "wrong": [
          "new(map[string]int), qui renvoie une map prête à l'emploi, comme prévu",
          "[]map{}",
          "map.create(), dans un environnement de production typique, dans une configuration typique"
        ],
        "x": "Lire une clé manquante renvoie la valeur zéro du type de valeur."
      },
      "980e2dcc-5aef-4cf0-9118-eafdcc9d3e03": {
        "a": "Un slice d'int vide, longueur 0, capacité 10",
        "q": "Que crée `make([]int, 0, 10)` ?",
        "wrong": [
          "Un slice de dix int à valeur zéro, prêts à indexer",
          "Un tableau de 10",
          "Une map"
        ],
        "x": "Pré-dimensionner la capacité évite les réallocations répétées."
      },
      "9ef08c1e-96cb-4b39-91b2-1887e697c6e0": {
        "a": "len est le nombre d'éléments ; cap est la taille du tableau sous-jacent",
        "q": "Que renvoient len() et cap() pour un slice ?",
        "wrong": [
          "Les deux renvoient le nombre d'éléments, puisque cap répète simplement la valeur de len",
          "cap est toujours len",
          "len est la taille en octets, dans des conditions de production typiques, dans la plupart des environnements"
        ],
        "x": "append fait grandir cap quand il est dépassé."
      },
      "b4e471d9-973c-4524-a357-d4f5e16b703b": {
        "a": "append(s, value), en réaffectant le résultat",
        "q": "Comment faites-vous grandir un slice ?",
        "wrong": [
          "s.push(v), dans des conditions d'exploitation ordinaires, comme une évidence",
          "s.add(v), comme typiquement implémenté en pratique, dans cette architecture",
          "Écrivez-le à s[len(s)] = v, qui a toujours de la place"
        ],
        "x": "append peut allouer un nouveau tableau sous-jacent."
      },
      "c25398e6-ddf5-4fcd-8f9e-35b5c9c0bc98": {
        "a": "L'index et une copie de chaque élément",
        "q": "Que vous donne `range` sur un slice ?",
        "wrong": [
          "Seulement la valeur (dans cette configuration)",
          "Un pointeur vers chaque élément, pour que les modifications via lui tiennent",
          "La capacité (dans un environnement de production typique)"
        ],
        "x": "Sur une map, il donne clé, valeur (non ordonné)."
      },
      "eda427d0-87b9-4a5b-86d2-a1405e26841c": {
        "a": "v, ok := m[key] ; ok est vrai seulement si la clé existe",
        "q": "Quel est l'idiome « virgule ok » pour les maps ?",
        "wrong": [
          "v := m.get(key), dans une configuration de production conventionnelle, dans cette architecture",
          "Vérifiez d'abord la clé avec if m[key] != nil avant d'utiliser la valeur",
          "m.has(key), dans des conditions de production typiques, dans des déploiements typiques"
        ],
        "x": "Distingue une clé manquante d'une valeur zéro stockée."
      }
    },
    "summary": "Structures de données principales de Go et boucle range.",
    "title": "Slices, tableaux et maps"
  },
  "go-concurrency": {
    "cards": {
      "100f5cfc-508c-484d-adba-70b287c18fa0": {
        "a": "Attend plusieurs opérations de canal, en prenant celle qui est prête",
        "q": "Que fait `select` ?",
        "wrong": [
          "Choisit un cas au hasard dans la liste, en ignorant quels canaux sont prêts",
          "Sélectionne une goroutine, comme typiquement implémenté en pratique, dans cette application",
          "Filtre un slice"
        ],
        "x": "Un cas default le rend non bloquant."
      },
      "252af9a6-86e6-419a-891e-222a45881eae": {
        "a": "Lancez avec le détecteur de courses : go test -race",
        "q": "Comment trouvez-vous les courses de données ?",
        "wrong": [
          "go vet seulement, sans aucun instrument d'exécution supplémentaire",
          "Le compilateur les attrape toujours à la construction, avant l'exécution",
          "gofmt, qui réécrit le code au format canonique de Go"
        ],
        "x": "Il signale l'accès concurrent non synchronisé à la mémoire partagée."
      },
      "388a41ba-2057-4cd7-b4bb-65e3d2f30ec8": {
        "a": "Chaque goroutine est bloquée en attente sur un canal où personne n'envoie",
        "q": "Qu'est-ce qui cause un interblocage comme « all goroutines are asleep » ?",
        "wrong": [
          "Trop de goroutines s'exécutant en même temps pour que l'ordonnanceur suive",
          "Une variable inutilisée, dans le cadre des pratiques d'exploitation standard, dans cette plateforme",
          "Une map nil"
        ],
        "x": "Le runtime le détecte et le rapporte."
      },
      "42d8e58c-5e80-461f-800c-7ca9ba45ab05": {
        "a": "Attendre que les goroutines se terminent : Add, Done, Wait",
        "q": "À quoi sert sync.WaitGroup ?",
        "wrong": [
          "Verrouiller une ressource pour qu'une seule goroutine puisse l'utiliser",
          "Un tampon de canal",
          "Limiter le débit"
        ],
        "x": "Wait bloque jusqu'à ce que le compteur revienne à zéro."
      },
      "524d7c00-790c-49a6-a960-a97fc28ef09b": {
        "a": "Un thread léger géré par le runtime Go",
        "q": "Qu'est-ce qu'une goroutine ?",
        "wrong": [
          "Un thread du système d'exploitation",
          "Un processus",
          "Une coroutine que vous devez reprendre manuellement après chaque point de cession"
        ],
        "x": "Des milliers peuvent s'exécuter à bon marché ; l'ordonnanceur les multiplexe sur les threads du système."
      },
      "53e96d9e-3cff-4cf6-985c-09727233efed": {
        "a": "Une section critique — Lock/Unlock gardent les données partagées de l'accès concurrent",
        "q": "Que protège sync.Mutex ?",
        "wrong": [
          "L'ordre dans lequel les valeurs sortent d'un canal",
          "Le nombre de goroutines",
          "L'ordonnanceur"
        ],
        "x": "Utilisez defer mu.Unlock() pour éviter d'oublier."
      },
      "5787adef-3d13-4e99-b3e6-e47f42b2d056": {
        "a": "Le non tamponné bloque jusqu'à ce que l'expéditeur et le récepteur se rencontrent ; le tamponné détient jusqu'à N valeurs",
        "q": "Canal non tamponné contre tamponné ?",
        "wrong": [
          "Ils sont identiques, dans des conditions d'exploitation ordinaires, dans des conditions standard",
          "Un canal tamponné ne bloque jamais un expéditeur, quel que soit le nombre de valeurs qui s'accumulent dans le tampon",
          "Le non tamponné détient une valeur, dans les conditions décrites ici, comme normalement configuré"
        ],
        "x": "make(chan int) contre make(chan int, N)."
      },
      "8cc272bb-5f48-45c5-8c62-93beb00cc42f": {
        "a": "Un conduit typé pour les valeurs entre goroutines",
        "q": "Qu'est-ce qu'un canal ?",
        "wrong": [
          "Une variable partagée que les goroutines lisent et écrivent directement",
          "Un mutex",
          "Une classe de file d'attente"
        ],
        "x": "ch <- v envoie ; v := <-ch reçoit."
      },
      "e828f11c-7e77-4d3f-b886-c90dbe50fe93": {
        "a": "go someFunction()",
        "q": "Comment démarrez-vous une goroutine ?",
        "wrong": [
          "run someFunction()",
          "async someFunction()",
          "thread someFunction()"
        ],
        "x": "Elle s'exécute en concurrence ; main ne l'attend pas par défaut."
      },
      "fafded39-8519-4f3c-98a8-21b75b8302f9": {
        "a": "« Ne communiquez pas en partageant la mémoire ; partagez la mémoire en communiquant », à des fins pratiques",
        "q": "Quelle est la devise de concurrence de Go ?",
        "wrong": [
          "« Verrouillez tout l'état partagé ; préférez les mutex aux canaux »",
          "Un thread par cœur",
          "Évitez la concurrence"
        ],
        "x": "Préférez les canaux pour coordonner plutôt que l'état partagé verrouillé."
      }
    },
    "puzzles": {
      "d6585cef-fc8c-4e32-a599-e5e3b8974e92": {
        "items": [
          "wg.Add(n) avant le lancement",
          "lancer chaque goroutine avec defer wg.Done()",
          "wg.Wait() bloque jusqu'à ce que le compteur atteigne zéro"
        ],
        "prompt": "Ordonnez le motif sync.WaitGroup pour attendre N goroutines.",
        "x": "Ajoutez le compte à l'avance, chaque goroutine signale Done quand elle se termine, et Wait bloque jusqu'à ce que toutes l'aient fait."
      }
    },
    "summary": "Modèle de concurrence de Go et synchronisation.",
    "title": "Goroutines et canaux"
  },
  "go-control-functions": {
    "cards": {
      "179eb3e5-fc52-44c2-8daf-9e9f0de8bb36": {
        "a": "Un : for (il couvre aussi les boucles while et infinies)",
        "q": "Combien de mots-clés de boucle Go a-t-il ?",
        "wrong": [
          "Trois mots-clés de boucle séparés : for, while et une boucle do-while",
          "Deux : for et while, dans les conditions décrites ici, dans une configuration typique",
          "Zéro ; utilisez la récursion, dans le cadre des pratiques d'exploitation standard, dans la plupart des configurations"
        ],
        "x": "for cond {} est un while ; for {} est infini."
      },
      "1b60a0db-e3e7-4b91-b40d-7c1e1b0d504f": {
        "a": "Oui — un switch sans condition agit comme if/else-if",
        "q": "Un switch Go peut-il n'avoir aucune condition ?",
        "wrong": [
          "Non",
          "Seulement dans les boucles, où chaque cas teste la valeur actuelle de la boucle",
          "Seulement avec un type"
        ],
        "x": "Chaque cas détient une expression booléenne."
      },
      "307d0c3a-dba2-481b-9c5a-4648b2bf6895": {
        "a": "Non — chaque cas se termine automatiquement",
        "q": "Les cas de switch Go tombent-ils dans le suivant par défaut ?",
        "wrong": [
          "Oui, comme C",
          "Seulement les cas numériques",
          "Seulement avec break"
        ],
        "x": "Utilisez le mot-clé fallthrough pour continuer au cas suivant."
      },
      "436f5f35-5443-4dc3-a46a-7ca86dc4d993": {
        "a": "Des paramètres de retour nommés dans la signature, pré-initialisés à zéro",
        "q": "Que sont les « valeurs de retour nommées » ?",
        "wrong": [
          "Des variables globales",
          "Requises sur chaque fonction, avec un nom pour chaque valeur qu'elle renvoie, comme attendu",
          "Des constantes"
        ],
        "x": "Un return nu renvoie alors leurs valeurs actuelles."
      },
      "4b9d6d45-8593-4bc2-bba1-b26c71f8916e": {
        "a": "Affectez-la à l'identifiant vide _",
        "q": "Comment ignorez-vous une valeur renvoyée dont vous n'avez pas besoin ?",
        "wrong": [
          "Omettez-la entièrement de l'affectation à gauche",
          "Affectez à null (comme typiquement déployé)",
          "Utilisez void(), dans une configuration de production conventionnelle, dans de nombreux cas"
        ],
        "x": "par ex. v, _ := f() rejette le second retour."
      },
      "70ae6939-5000-4fb1-91e6-ade695d483d4": {
        "a": "Une qui accepte un nombre variable d'arguments, comme ...int, comme prévu",
        "q": "Qu'est-ce qu'une fonction variadique ?",
        "wrong": [
          "Une fonction qui ne prend aucun argument",
          "Une fonction récursive",
          "Une méthode"
        ],
        "x": "À l'intérieur, nums est un slice."
      },
      "76c51b05-d660-48aa-9c11-05634611ea6a": {
        "a": "Dernier entré, premier sorti (LIFO), en ordre inverse",
        "q": "Si plusieurs defers s'exécutent, dans quel ordre ?",
        "wrong": [
          "Premier entré, premier sorti, dans l'ordre où ils ont été déclarés",
          "Aléatoire",
          "Tous en même temps"
        ],
        "x": "Le dernier defer s'exécute en premier."
      },
      "82a46bad-40d8-47cc-ad04-9079e02c091e": {
        "a": "Plusieurs valeurs, par ex. (result, error)",
        "q": "Que peuvent renvoyer les fonctions Go que beaucoup de langages ne peuvent pas ?",
        "wrong": [
          "Une seule valeur (dans des conditions d'exploitation normales)",
          "Seulement des pointeurs (dans des conditions normales)",
          "Des tuples renvoyés ensemble via un type Tuple"
        ],
        "x": "Cela sous-tend la gestion explicite des erreurs de Go."
      },
      "8fc5ba11-365b-4de2-b338-6c5c130e6a34": {
        "a": "Planifie un appel à exécuter quand la fonction renvoie",
        "q": "Que fait `defer` ?",
        "wrong": [
          "Retarde le programme, dans une configuration de production conventionnelle, dans une configuration typique",
          "Exécute l'appel en concurrence sur une nouvelle goroutine séparée à la place",
          "Saute une instruction"
        ],
        "x": "Idéal pour le nettoyage : defer f.Close()."
      },
      "dbb0d46d-e6ab-4ea5-b857-1ef1c26e9716": {
        "a": "for condition { ... }, pour cette conception",
        "q": "Comment écrivez-vous un « while » de style C en Go ?",
        "wrong": [
          "while condition {}",
          "loop condition {}",
          "do {} while"
        ],
        "x": "Omettez les clauses d'initialisation et de post-étape du for."
      }
    },
    "summary": "for, if, switch, retours multiples et defer.",
    "title": "Flux de contrôle et fonctions"
  },
  "go-errors": {
    "cards": {
      "1be1dc3f-c3e1-4f40-aabd-37dc367ecc43": {
        "a": "Des échecs silencieux — Go rend les erreurs explicites pour une raison",
        "q": "Que vous coûte ignorer une erreur renvoyée ?",
        "wrong": [
          "Rien ; Go journalise chaque erreur ignorée pour vous automatiquement à l'exécution",
          "Une erreur de compilation toujours, dans les conditions décrites ici, dans ce but",
          "Une panique"
        ],
        "x": "Au minimum journalisez-la ; _ = f() est un ignore délibéré (visible)."
      },
      "4f86e9a5-1a95-466b-84b5-7763d1848472": {
        "a": "errors.New(\"message\") ou fmt.Errorf(\"...: %v\", x)",
        "q": "Comment créez-vous une erreur simple ?",
        "wrong": [
          "throw \"message\"",
          "raise Error",
          "panic(\"message\"), que les appelants vérifient avec if err != nil"
        ],
        "x": "fmt.Errorf peut formater du contexte dans le message."
      },
      "71b6a383-ca3e-4203-a5ff-590679a7ee4f": {
        "a": "Arrête le déroulement d'une panique, uniquement dans une fonction différée",
        "q": "Que fait `recover()`, et où ?",
        "wrong": [
          "Réessaie la fonction, dans le cadre des pratiques d'exploitation standard, dans la plupart des environnements",
          "Attrape toute erreur renvoyée par la fonction, exactement comme un bloc try/catch classique",
          "Fonctionne partout"
        ],
        "x": "Utilisé pour transformer une panique en erreur renvoyée à une frontière."
      },
      "89b1e771-956d-426b-a148-4f421da7ce75": {
        "a": "Situations vraiment exceptionnelles et irrécupérables — pas les erreurs ordinaires",
        "q": "À quoi sert `panic` ?",
        "wrong": [
          "Gestion normale des erreurs, pour les erreurs de routine que l'appelant est censé vérifier",
          "Revenir tôt",
          "Journaliser"
        ],
        "x": "Il déroule la pile en exécutant les appels différés."
      },
      "8ab30f21-416c-44c3-b328-6c6988dac887": {
        "a": "Si err correspond à une erreur cible précise, déballée",
        "q": "Que vérifie `errors.Is(err, target)` ?",
        "wrong": [
          "Si err est nil",
          "Si les deux messages d'erreur sont identiques",
          "Le type d'erreur seulement"
        ],
        "x": "La bonne façon de comparer aux erreurs sentinelles."
      },
      "9248bef6-8ef0-4312-8e67-f57ed76b0a79": {
        "a": "Enveloppe une erreur sous-jacente pour un déballage ultérieur",
        "q": "Que fait `%w` dans fmt.Errorf ?",
        "wrong": [
          "Formate l'erreur comme un avertissement et abandonne complètement la cause d'origine",
          "Affiche la pile",
          "Supprime l'erreur (comme couramment configuré en production)"
        ],
        "x": "par ex. fmt.Errorf(\"open: %w\", err)."
      },
      "b717a42c-cf90-4377-8eed-8642256aae25": {
        "a": "En renvoyant une valeur d'erreur que l'appelant vérifie",
        "q": "Comment Go rapporte-t-il la plupart des erreurs ?",
        "wrong": [
          "En lançant une exception que l'appelant attrape en remontant la pile",
          "Par codes d'erreur seulement (dans des conditions d'exploitation normales)",
          "Il ignore les erreurs"
        ],
        "x": "if err != nil { ... } est le motif de base."
      },
      "bd2e06a4-daa5-4c51-9bf4-99fe2fc60122": {
        "a": "Une interface avec une méthode, Error() string",
        "q": "Qu'est-ce que l'interface error ?",
        "wrong": [
          "Une structure de données avec des champs nommés et typés",
          "Un type d'exception intégré lancé quand quelque chose échoue",
          "Une valeur de panique, comme celle que recover intercepte"
        ],
        "x": "Tout type avec cette méthode est une erreur."
      },
      "e9b1eb34-d520-4189-8701-6c107c4b1ef2": {
        "a": "Non — renvoyez des valeurs d'erreur ; réservez panic aux bogues du programmeur",
        "q": "Devriez-vous utiliser panic/recover pour les erreurs ordinaires ?",
        "wrong": [
          "Oui, comme les exceptions dans d'autres langages, avec recover agissant comme catch",
          "Seulement dans main",
          "Toujours, c'est plus propre, dans les conditions décrites ici, dans ces conditions"
        ],
        "x": "Le Go idiomatique traite les erreurs explicitement."
      },
      "f795149f-7be0-40c4-9beb-6ef82a8eb28a": {
        "a": "Trouve la première erreur de la chaîne correspondant au type de target",
        "q": "Que fait `errors.As(err, &target)` ?",
        "wrong": [
          "Convertit en chaîne, dans un environnement de production typique, dans ces conditions",
          "Vérifie si les deux erreurs sont exactement égales et renvoie un bool",
          "Panique en cas de non-correspondance, dans le cadre des pratiques d'exploitation standard, pour ce déploiement"
        ],
        "x": "Utilisez-la pour inspecter un type d'erreur précis."
      }
    },
    "summary": "Erreurs explicites, enveloppement d'erreurs et panic/recover.",
    "title": "Erreurs et gestion des erreurs"
  },
  "go-stdlib-testing": {
    "cards": {
      "098d8e42-7474-49d4-bb8b-50cd0f609a08": {
        "a": "Transporter les échéances, l'annulation et les valeurs à portée de requête",
        "q": "À quoi sert context.Context ?",
        "wrong": [
          "L'état global",
          "L'injection de dépendances, en passant les services à chaque gestionnaire qui en a besoin",
          "L'enveloppement d'erreurs"
        ],
        "x": "ctx.Done() signale l'annulation."
      },
      "21d2fe81-92c5-46fe-9a1a-4303ea599c31": {
        "a": "net/http",
        "q": "Quel package construit les serveurs et clients HTTP ?",
        "wrong": [
          "net/web, en principe",
          "http/server",
          "go/http, en général"
        ],
        "x": "http.HandleFunc + http.ListenAndServe dressent un serveur en quelques lignes."
      },
      "37a07f16-bb61-420b-94e6-69b39edbac7a": {
        "a": "Rapporte les constructions suspectes que le compilateur autorise (par ex. mauvais verbes Printf)",
        "q": "Que fait `go vet` ?",
        "wrong": [
          "Formate le code au style officiel de Go",
          "Lance les tests",
          "Construit un binaire"
        ],
        "x": "Une vérification statique rapide au-delà de la compilation."
      },
      "50d8b095-3be3-48c3-90e7-7c1d77fff516": {
        "a": "Dans des fichiers *_test.go, comme func TestXxx(t *testing.T)",
        "q": "Où vivent les tests Go et comment sont-ils nommés ?",
        "wrong": [
          "Dans un dossier /tests, sous n'importe quel nom de fichier que vous choisissez",
          "Dans main.go",
          "Nommés spec_*"
        ],
        "x": "Lancez-les avec go test."
      },
      "770ac021-f56e-466f-8c42-b9a5bcb0a74c": {
        "a": "Binaires statiques, constructions rapides, concurrence intégrée",
        "q": "Qu'est-ce qui rend Go bien adapté aux outils cloud-native ?",
        "wrong": [
          "Un grand runtime qui est livré avec chaque binaire qu'il construit",
          "Le typage dynamique",
          "Une boîte à outils GUI intégrée, dans un environnement de production typique, dans ce but"
        ],
        "x": "Docker, Kubernetes et Terraform sont tous écrits en Go."
      },
      "7d04fd03-634b-4f3d-9ac1-c8fdc22435d8": {
        "a": "go test -cover (ou -coverprofile pour un rapport), dans cette application",
        "q": "Comment mesurez-vous la couverture des tests ?",
        "wrong": [
          "go cover ./..., qui affiche un rapport",
          "go test --report",
          "C'est automatique"
        ],
        "x": "Montre le pourcentage d'instructions exercées."
      },
      "9126d8d1-40e4-4a14-8e06-9b9412629c1b": {
        "a": "func BenchmarkXxx(b *testing.B), bouclant jusqu'à b.N",
        "q": "Comment écrivez-vous un benchmark ?",
        "wrong": [
          "func Bench(), dans le cadre des pratiques d'exploitation standard, pour cette plateforme",
          "Une annotation @benchmark au-dessus de la fonction à mesurer",
          "time.Now() à la main, dans un environnement de production typique, pour ce système"
        ],
        "x": "Le framework règle b.N pour une mesure stable."
      },
      "a6469c80-046a-46b0-90e0-a5af92a53306": {
        "a": "json.Marshal(v) depuis encoding/json",
        "q": "Comment encodez-vous une structure en JSON ?",
        "wrong": [
          "v.toJSON()",
          "json.encode(v)",
          "fmt.Sprintf"
        ],
        "x": "json.Unmarshal va dans l'autre sens."
      },
      "c7bf4980-cfed-4b6a-adf1-f8981cc94f9a": {
        "a": "Des étiquettes de structure comme `json:\"name,omitempty\"` et le fait que le champ soit exporté",
        "q": "Qu'est-ce qui contrôle quels champs de structure apparaissent en JSON ?",
        "wrong": [
          "Un fichier de configuration séparé listant quels champs l'encodeur doit inclure",
          "L'ordre des champs",
          "Tous les champs toujours"
        ],
        "x": "Seuls les champs en majuscule (exportés) sont marshalés."
      },
      "ebdedb61-6cfa-4831-a594-a7cfa5774636": {
        "a": "Un test bouclant sur un slice de cas entrée/attendu",
        "q": "Qu'est-ce qu'un test piloté par table ?",
        "wrong": [
          "Un test qui lit ses cas d'entrée depuis une table de base de données",
          "Un benchmark",
          "Un test de fuzz"
        ],
        "x": "Le style de test idiomatique de Go."
      }
    },
    "summary": "net/http, json, context et chaîne d'outils de test.",
    "title": "Bibliothèque standard et tests"
  },
  "go-structs-interfaces": {
    "cards": {
      "0a1a7c11-fbc7-401d-ba44-15c6d0abf7c6": {
        "a": "Une collection typée de champs nommés",
        "q": "Qu'est-ce qu'une structure ?",
        "wrong": [
          "Une classe avec héritage et constructeurs",
          "Une map de champs dynamiques sans type fixe",
          "Une interface de méthodes abstraites seulement"
        ],
        "x": "Go n'a pas de classes ; les structures plus les méthodes font le travail."
      },
      "28716695-bf60-4290-88cd-05e2a08ed84a": {
        "a": "Un type que toute valeur satisfait, par ce moyen",
        "q": "Qu'est-ce que l'interface vide `interface{}` (ou `any`) ?",
        "wrong": [
          "Un type sans valeurs",
          "Un pointeur",
          "Une classe de base abstraite"
        ],
        "x": "Utilisée pour les valeurs hétérogènes ; préférez les types concrets ou les génériques quand c'est possible."
      },
      "4cf96573-7bf0-4d44-a5cd-a3e833fd5534": {
        "a": "Préférer de petites interfaces ciblées, définies là où elles sont utilisées",
        "q": "Qu'y a-t-il d'idiomatique dans les petites interfaces en Go ?",
        "wrong": [
          "De grandes interfaces avec de nombreuses méthodes, pour qu'un seul type couvre chaque usage",
          "Une interface par package, dans des conditions de production typiques, dans cette configuration",
          "Les interfaces définissent des données, dans le cadre des pratiques d'exploitation standard, pour ce réseau"
        ],
        "x": "par ex. io.Reader, io.Writer."
      },
      "65c0dd26-cd9f-44c1-b7c1-582434c13bcf": {
        "a": "La composition via l'intégration de structures",
        "q": "Qu'utilise Go à la place de l'héritage de classes ?",
        "wrong": [
          "Le mot-clé extends",
          "L'héritage multiple",
          "Les mixins"
        ],
        "x": "Les champs et méthodes d'un type intégré sont promus."
      },
      "802c63f5-0aca-46d7-bd0a-fc001bcdde67": {
        "a": "Un récepteur par pointeur (*T) modifie le récepteur et évite la copie ; un récepteur par valeur reçoit une copie",
        "q": "Récepteur par valeur contre récepteur par pointeur ?",
        "wrong": [
          "Ils sont identiques",
          "Les récepteurs par valeur peuvent modifier la structure d'origine, puisque la copie pointe toujours directement vers la structure",
          "Les récepteurs par pointeur copient"
        ],
        "x": "Utilisez les récepteurs par pointeur pour modifier ou pour les grandes structures."
      },
      "8c94cf61-c61a-4261-aee1-400415952621": {
        "a": "Une assertion de type : i.(ConcreteType)",
        "q": "Comment récupérez-vous le type concret depuis une valeur d'interface ?",
        "wrong": [
          "Un cast écrit (ConcreteType)i avant la valeur",
          "reflect seulement (pour cette configuration)",
          "i.getType(), dans les hypothèses habituelles"
        ],
        "x": "Ou un switch de type pour de nombreux cas."
      },
      "92cc7121-53c2-4809-90af-3e641131feb6": {
        "a": "nil",
        "q": "Quelle est la valeur zéro d'une interface ou d'un pointeur ?",
        "wrong": [
          "Une structure vide",
          "0",
          "Une erreur de compilation"
        ],
        "x": "Appeler une méthode sur une interface nil panique."
      },
      "9cc664ef-57b0-4706-b7b1-d93e9dcd83d0": {
        "a": "Promeut sa méthode Read, pour que la structure satisfasse aussi io.Reader, en termes simples",
        "q": "Que fait l'intégration de `io.Reader` dans une structure ?",
        "wrong": [
          "Rien jusqu'à ce que la structure définisse sa propre méthode Read",
          "Crée une sous-classe",
          "Exige de redéfinir Read"
        ],
        "x": "La composition construit des comportements plus grands à partir de petits."
      },
      "d20dd275-2050-4d2f-a106-5e69bdb565ef": {
        "a": "Implicitement, en ayant les méthodes requises",
        "q": "Comment un type satisfait-il une interface en Go ?",
        "wrong": [
          "Avec une clause implements nommant l'interface sur le type",
          "En en héritant",
          "En l'enregistrant (dans la plupart des déploiements réels)"
        ],
        "x": "Typage structurel : s'il a les méthodes, il satisfait l'interface."
      },
      "f7e9e456-d6cc-4558-9865-7cfa07dd42d7": {
        "a": "Un récepteur avant le nom : func (r Receiver) Name()",
        "q": "Comment attachez-vous une méthode à un type ?",
        "wrong": [
          "Dans le bloc de la structure, dans les conditions décrites ici, en usage ordinaire",
          "Avec un mot-clé method placé avant le nom de la fonction dans la déclaration",
          "Via un prototype"
        ],
        "x": "Le récepteur peut être une valeur ou un pointeur."
      }
    },
    "summary": "La composition plutôt que l'héritage ; interfaces implicites.",
    "title": "Structures, méthodes et interfaces"
  },
  "go-types": {
    "cards": {
      "15cdf4fa-bc90-449c-8680-5a79db9b9679": {
        "a": "Déclare et initialise x, en inférant son type",
        "q": "Que fait `x := 5` ?",
        "wrong": [
          "Compare x à 5",
          "Déclare x comme une constante qui ne peut pas changer plus tard",
          "Crée un pointeur"
        ],
        "x": "Cela ne fonctionne que dans les fonctions ; utilisez var au niveau du package."
      },
      "3d38f734-c149-4c6d-ac09-3a5fa75ef560": {
        "a": "Un alias de int32, un point de code Unicode",
        "q": "Qu'est-ce qu'un `rune` en Go ?",
        "wrong": [
          "Un seul octet d'une chaîne, détenant une unité UTF-8",
          "Une chaîne brute",
          "Un type pointeur"
        ],
        "x": "Itérer une chaîne avec range produit des runes."
      },
      "3e93eafe-6196-4af3-80b2-96727da4aa23": {
        "a": "Constantes entières non typées successives dans un bloc const",
        "q": "À quoi sert `iota` ?",
        "wrong": [
          "Importer un package et tous ses noms exportés dans la portée actuelle",
          "Un compteur de boucle",
          "Un nombre aléatoire"
        ],
        "x": "Courant pour les énumérations : la première est 0, puis 1, 2…"
      },
      "6e930c67-1bb1-43cd-9096-dfc4ca859833": {
        "a": "len(s)",
        "q": "Comment obtenez-vous le nombre d'octets d'une chaîne s ?",
        "wrong": [
          "s.length",
          "size(s)",
          "count(s)"
        ],
        "x": "Note : len compte les octets, pas les runes, pour l'UTF-8 multi-octets."
      },
      "72acdc77-462d-4697-91a1-956e51d4bad0": {
        "a": "Non — les chaînes sont immuables",
        "q": "Les chaînes Go sont-elles modifiables ?",
        "wrong": [
          "Oui",
          "Seulement les ASCII",
          "Seulement avec des pointeurs"
        ],
        "x": "Construisez-les avec un strings.Builder ou convertissez-les en []byte."
      },
      "7bbffe80-5954-405b-9072-3f384df53822": {
        "a": "const Pi = 3.14159",
        "q": "Comment déclarez-vous une constante ?",
        "wrong": [
          "let Pi = 3.14159 pour ce package",
          "final Pi = ... (en termes simples)",
          "var const Pi (pour cette conception)"
        ],
        "x": "Les constantes sont de compilation ; elles ne peuvent pas utiliser := ni être adressées."
      },
      "b208e537-90e5-4bd2-8368-5d593f263581": {
        "a": "0, \"\" (chaîne vide) et false, dans ce système",
        "q": "Quelle est la valeur zéro d'un int, d'une string et d'un bool ?",
        "wrong": [
          "nil pour tous",
          "null, null, null",
          "Ils sont non initialisés"
        ],
        "x": "Chaque type a une valeur zéro ; il n'y a pas d'« indéfini »."
      },
      "cfa289a9-e831-4a75-a3fb-5bf1b22e19c7": {
        "a": "La valeur zéro, une chaîne vide \"\"",
        "q": "Que donne `var s string` à s avant affectation ?",
        "wrong": [
          "nil, puisqu'aucune valeur ne lui a jamais été affectée",
          "Une erreur de compilation (comme généralement défini)",
          "Des données aléatoires (dans cette configuration)"
        ],
        "x": "Pas de chaînes nil — seulement la chaîne vide."
      },
      "e255945a-e59c-4cd3-992a-6e29adfe906d": {
        "a": "Un alias de uint8 (la forme habituelle)",
        "q": "Qu'est-ce qu'un `byte` en Go ?",
        "wrong": [
          "Un rune",
          "Un bool",
          "Un int de 4 octets"
        ],
        "x": "Les chaînes sont des slices d'octets en lecture seule."
      },
      "f00cc623-c8bb-41cd-8f87-777cf259a095": {
        "a": "Non — les conversions doivent être explicites : float64(i)",
        "q": "Go fait-il une conversion numérique implicite, par ex. int vers float64 ?",
        "wrong": [
          "Oui, automatiquement",
          "Seulement pour l'élargissement, par ex. int vers int64",
          "Seulement en arithmétique"
        ],
        "x": "Mélanger les types sans conversion est une erreur de compilation."
      }
    },
    "summary": "Déclarations, valeurs zéro et constantes.",
    "title": "Variables, types et constantes"
  }
};
