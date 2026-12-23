// Traduction fr-FR (français de France, registre « vous ») des leçons
// C++ Programming (9/9 : cpp-basics … cpp-safety en ordre de leçons,
// complétée le 2026-12-22) — source d'auteur uniquement, lue par
// scripts/export-content.mjs. Ne jamais importer depuis le code de
// l'application : les corps premium traduits passent par l'API de
// contenu avec droit d'accès, comme l'anglais. Structure strictement
// parallèle à ../cpp.js — le test de parité
// src/i18n/lessonI18n.test.js le vérifie. Les commandes, le code et
// les acronymes restent en anglais ; les commentaires et libellés
// sont traduits.

/** @type {Record<string, import('../../schema').LessonContent>} */
export default {
  "cpp-basics": {
    "cheatSheet": [
      [
        "Langage compilé",
        "Traduit en code machine avant l'exécution ; rapide, mais il faut d'abord construire."
      ],
      [
        "Prétraitement → compilation → édition de liens",
        "Les trois étapes de construction : développer les includes, faire les fichiers objets, combiner en un exécutable."
      ],
      [
        "main()",
        "Le point d'entrée ; l'exécution commence ici et `return 0` signifie le succès."
      ],
      [
        "#include <iostream>",
        "Apporte les déclarations d'E/S console (`std::cout`, `std::cin`)."
      ],
      [
        "std::cout << \"text\"",
        "Affiche sur la console ; `<<` est l'opérateur d'insertion de flux."
      ],
      [
        "std::",
        "Qualificateur d'espace de noms pour la bibliothèque standard ; préférez-le à `using namespace std;`."
      ],
      [
        ";",
        "Chaque instruction se termine par un point-virgule — les manquants sont une erreur de compilation classique."
      ],
      [
        "g++ main.cpp -o app",
        "Compile en un exécutable nommé `app` ; ajoutez `-std=c++20` pour le standard du langage."
      ]
    ],
    "examples": [
      {
        "code": "// hello.cpp\n#include <iostream>\n#include <string>\n\nint main() {\n    std::string name;\n    std::cout << \"Name? \";\n    std::cin >> name;\n    std::cout << \"Hello, \" << name << \"!\\n\";\n    return 0;\n}\n\n$ g++ -std=c++20 -Wall -Wextra hello.cpp -o hello && ./hello",
        "explanation": "Activez les avertissements (-Wall -Wextra) dès le premier jour ; le compilateur attrape de nombreuses erreurs avant qu'elles ne deviennent des bogues.",
        "title": "Compiler et exécuter un premier programme"
      }
    ],
    "further_reading": [
      {
        "title": "cppreference — Concepts de base",
        "url": "https://en.cppreference.com/w/cpp/language/basic_concepts.html"
      },
      {
        "title": "isocpp.org — Commencer",
        "url": "https://isocpp.org/get-started"
      },
      {
        "title": "cppreference — Instructions",
        "url": "https://en.cppreference.com/w/cpp/language/statements.html"
      }
    ],
    "learn": [
      {
        "body": [
          "Les programmes C++ ne s'exécutent pas ligne par ligne. Un compilateur — `g++`, `clang++` ou MSVC — traduit l'ensemble de votre source en code machine à l'avance et produit un exécutable natif. Le gain est la vitesse brute ; le prix est que vous devez construire avant de pouvoir exécuter, et qu'un seul point-virgule manquant arrête tout le processus.",
          "Cette construction se fait en trois étapes. D'abord le préprocesseur développe les directives `#include` et les macros, assemblant essentiellement votre source. Ensuite le compilateur traduit chaque fichier source en un fichier objet de code machine. Enfin l'éditeur de liens combine les fichiers objets (plus les bibliothèques éventuelles) en un seul exécutable. Quand une construction échoue, savoir quelle étape s'est plainte vous dit où chercher."
        ],
        "heading": "Compilé, pas interprété"
      },
      {
        "body": [
          "Chaque programme C++ commence à `main()`. L'exécution y entre, et `return 0;` signale le succès au système d'exploitation — toute valeur non nulle signifie que quelque chose a mal tourné. Le premier programme classique affiche une ligne : `#include <iostream>` apporte les déclarations d'entrée/sortie, et `std::cout << \"Hello, world!\";` envoie du texte à la console, où `<<` est l'opérateur d'insertion de flux.",
          "Le préfixe `std::` est un qualificateur d'espace de noms — il dit « ce nom vient de la bibliothèque standard ». Vous verrez `using namespace std;` dans les tutoriels ; il tire chaque nom standard dans la portée pour que vous puissiez écrire `cout` au lieu de `std::cout`. Pratique, mais dans les vrais projets il invite les collisions de noms, alors préférez la forme explicite `std::`.",
          "Pour construire un seul fichier en un exécutable nommé `app`, la commande est `g++ main.cpp -o app`. Ajoutez `-std=c++20` pour choisir le standard du langage — C++ évolue, et les fonctionnalités modernes (pointeurs intelligents, `auto`, lambdas) exigent de dire au compilateur dans quelle ère du langage vous écrivez."
        ],
        "heading": "Hello, world — anatomie d'un programme"
      },
      {
        "body": [
          "Appeler le compilateur à la main fonctionne pour un fichier. Les vrais projets utilisent un système de construction, et CMake est le standard de facto pour C++. Un `CMakeLists.txt` minimal déclare `cmake_minimum_required(VERSION 3.20)`, `project(hello CXX)`, `set(CMAKE_CXX_STANDARD 20)` et `add_executable(hello main.cpp)`. Ensuite `cmake -S . -B build` configure le projet et `cmake --build build` le compile, en utilisant le compilateur et le générateur que la plateforme fournit.",
          "Construisez en deux configurations. Une construction Debug (`-DCMAKE_BUILD_TYPE=Debug`) conserve les symboles et désactive l'optimisation pour qu'un débogueur puisse parcourir le code pas à pas. Une construction Release active l'optimisation pour la vitesse. Ajoutez des avertissements à chaque construction, par exemple `target_compile_options(hello PRIVATE -Wall -Wextra -Wpedantic)` avec GCC et Clang, et traitez les nouveaux avertissements comme des bogues."
        ],
        "heading": "Construire de vrais projets avec CMake"
      }
    ],
    "overview": [
      "C++ est un langage compilé : votre code source est traduit en code machine natif avant même de s'exécuter, ce qui explique pourquoi il alimente les moteurs de jeu, les systèmes d'exploitation et le trading haute fréquence — partout où la vitesse est non négociable.",
      "Cette leçon couvre ce que signifie la compilation, les trois étapes de construction (prétraitement, compilation, édition de liens), le point d'entrée `main()`, la sortie console de base avec `std::cout`, et la compilation de votre premier programme avec `g++`."
    ]
  },
  "cpp-control-functions": {
    "cheatSheet": [
      [
        "do-while",
        "Exécute son corps au moins une fois ; la condition est vérifiée après."
      ],
      [
        "break / continue",
        "`break` sort de la boucle ; `continue` saute à l'itération suivante."
      ],
      [
        "void",
        "Type de retour signifiant « ne renvoie aucune valeur »."
      ],
      [
        "Passage par valeur",
        "La fonction reçoit une copie ; l'appelant n'est pas affecté."
      ],
      [
        "int& x",
        "Passage par référence — la fonction peut modifier la variable de l'appelant."
      ],
      [
        "const T&",
        "Passez les gros objets en lecture seule par référence constante pour éviter les copies."
      ],
      [
        "Surcharge",
        "Même nom, listes de paramètres différentes ; le compilateur choisit la correspondance."
      ],
      [
        "Argument par défaut",
        "`int f(int x, int y = 0)` — l'appelant peut omettre `y`."
      ],
      [
        "switch",
        "Apparie les valeurs entières/d'énumération exactement ; chaque `case` a besoin de `break;`."
      ]
    ],
    "examples": [
      {
        "code": "void byValue(std::string s)        { s += \"!\"; }   // copie ; appelant inchangé\nvoid byRef(std::string& s)         { s += \"!\"; }   // modifie la chaîne de l'appelant\nstd::size_t len(const std::string& s) { return s.size(); } // pas de copie, lecture seule\n\nstd::string msg = \"hi\";\nbyValue(msg);  // msg == \"hi\"\nbyRef(msg);    // msg == \"hi!\"",
        "explanation": "Passez les gros objets par référence constante pour éviter les copies, et n'utilisez une référence non constante que quand la fonction est censée changer l'argument.",
        "title": "Passage par valeur, par référence et par référence constante"
      }
    ],
    "further_reading": [
      {
        "title": "cppreference — Instructions",
        "url": "https://en.cppreference.com/w/cpp/language/statements.html"
      },
      {
        "title": "cppreference — Fonctions",
        "url": "https://en.cppreference.com/w/cpp/language/functions.html"
      },
      {
        "title": "cppreference — Expressions lambda",
        "url": "https://en.cppreference.com/w/cpp/language/lambda.html"
      }
    ],
    "learn": [
      {
        "body": [
          "La boucle `do { ... } while (cond);` est l'exception : sa condition est vérifiée après le corps, donc elle s'exécute toujours au moins une fois. Toute autre boucle — `while`, `for`, `for` basé sur une plage — peut s'exécuter zéro fois. Dans toute boucle, `break` sort immédiatement de la boucle la plus interne, tandis que `continue` saute à l'itération suivante.",
          "`switch` apparie une valeur entière ou d'énumération avec des étiquettes `case` par égalité exacte — pas de chaînes, pas de plages. Et chaque `case` a besoin de son propre `break;`, parce que sans lui l'exécution tombe dans le cas suivant. Oublier `break` est l'un des plus vieux bogues du langage."
        ],
        "heading": "Décisions et boucles"
      },
      {
        "body": [
          "Une fonction déclarée `void` ne renvoie rien — vous l'appelez pour ses effets de bord. Les paramètres sont passés par valeur par défaut, ce qui signifie que la fonction reçoit une copie ; les changements ne parviennent jamais à l'appelant. Pour permettre à une fonction de modifier la variable de l'appelant, prenez le paramètre par référence (`void f(int& x)`) ou par pointeur.",
          "Pour les gros objets que vous ne voulez pas modifier, l'idiome est `const T&` : passer par référence constante. Il évite une copie coûteuse tout en promettant que la fonction ne touchera pas à l'objet. C'est la façon par défaut de passer de gros paramètres en lecture seule en C++ moderne.",
          "Deux fonctions peuvent partager un nom si leurs listes de paramètres diffèrent — c'est la surcharge, et le compilateur choisit la meilleure correspondance selon les arguments que vous passez. Vous pouvez aussi donner des valeurs par défaut aux paramètres (`int f(int x, int y = 0)`), pour que les appelants puissent les omettre. Et rappelez-vous : une fonction doit être déclarée — par sa définition ou une déclaration anticipée (prototype) — avant sa première utilisation, ce qui explique pourquoi les en-têtes existent."
        ],
        "heading": "Fonctions : l'unité de réutilisation"
      },
      {
        "body": [
          "Les fonctions peuvent partager un nom si leurs listes de paramètres diffèrent : `int area(int side)` et `double area(double w, double h)` sont des surcharges, et le compilateur en choisit une selon les types d'arguments. Les arguments par défaut fournissent des valeurs que l'appelant peut omettre : `void log(const std::string& msg, int level = 1);`. Gardez les valeurs par défaut dans la déclaration dans l'en-tête, pas répétées dans la définition.",
          "Renvoyez les résultats par valeur : les compilateurs modernes élident la copie, et les déplacements la rendent peu coûteuse même quand ils ne le peuvent pas. Pour renvoyer plusieurs valeurs, renvoyez une struct ou utilisez les liaisons structurées avec `std::pair` ou `std::tuple` : `auto [min, max] = std::minmax(a, b);`. Pour une valeur qui peut manquer, renvoyez `std::optional<T>` plutôt qu'un nombre magique tel que -1, pour que l'appelant doive vérifier."
        ],
        "heading": "Surcharge, arguments par défaut et renvoi de résultats"
      }
    ],
    "overview": [
      "Les programmes sont des décisions et de la répétition. C++ vous donne les structures de contrôle classiques — `if`, `switch`, `for`, `while` — et des fonctions pour empaqueter la logique en unités réutilisables et testables.",
      "Cette leçon couvre les variantes de boucles (y compris le do-while qui s'exécute toujours une fois), `break` contre `continue`, les définitions de fonctions, le passage par valeur contre par référence, la surcharge et les arguments par défaut."
    ]
  },
  "cpp-modern-templates": {
    "cheatSheet": [
      [
        "Template",
        "Plan de compilation générant du code par type utilisé ; vit dans les en-têtes."
      ],
      [
        "Lambda",
        "Fonction anonyme en ligne : `[](int x){ return x*2; }`."
      ],
      [
        "[&] / [=]",
        "Capture les variables externes par référence / par valeur ; `[&]` peut pendre."
      ],
      [
        "constexpr",
        "Demande l'évaluation à la compilation quand c'est possible."
      ],
      [
        "Espace de noms",
        "Regroupe les noms pour éviter les collisions ; accès via `ns::name`."
      ],
      [
        "En-tête (.hpp) / source (.cpp)",
        "Déclaration de l'interface contre définition de l'implémentation."
      ],
      [
        "nullptr",
        "Vrai type de pointeur nul ; résolution de surcharge sans ambiguïté contre `NULL`/0."
      ],
      [
        "std::optional<T>",
        "Une valeur qui peut être absente — sûre en types, pas de sentinelles."
      ]
    ],
    "examples": [
      {
        "code": "#include <concepts>\ntemplate <std::integral T>\nT gcd(T a, T b) {\n    while (b != 0) { T t = a % b; a = b; b = t; }\n    return a;\n}\ngcd(12, 18);      // 6\n// gcd(1.5, 2.0); // erreur : double ne satisfait pas std::integral",
        "explanation": "Les concepts énoncent les exigences d'avance, donc une mauvaise utilisation produit une erreur courte et lisible au lieu de pages de messages d'instanciation de template.",
        "title": "Un template contraint (concepts C++20)"
      }
    ],
    "further_reading": [
      {
        "title": "cppreference — Templates",
        "url": "https://en.cppreference.com/w/cpp/language/templates.html"
      },
      {
        "title": "cppreference — Contraintes et concepts",
        "url": "https://en.cppreference.com/w/cpp/language/constraints.html"
      },
      {
        "title": "cppreference — std::move",
        "url": "https://en.cppreference.com/w/cpp/utility/move.html"
      }
    ],
    "learn": [
      {
        "body": [
          "Un template est un plan : `template<typename T> T max(T a, T b)` génère une fonction séparée pour chaque type réellement utilisé — à la compilation, pas à l'exécution. C'est pourquoi les templates vivent surtout dans les en-têtes : le compilateur a besoin de la définition complète visible partout où l'instanciation se produit.",
          "Une lambda est un objet fonction anonyme en ligne : `[](int x){ return x*2; }`. La liste de capture entre crochets décide quel état environnant elle peut voir — `[&]` capture tout par référence, `[=]` par valeur. Capturer par référence est puissant et dangereux à parts égales : si la lambda survit à la variable capturée, vous avez une référence pendante."
        ],
        "heading": "Templates et lambdas"
      },
      {
        "body": [
          "`constexpr` demande au compilateur d'évaluer quelque chose à la compilation quand c'est possible, transformant le calcul d'exécution en constantes de compilation. Les espaces de noms regroupent les noms liés pour éviter les collisions — `std` est simplement le plus célèbre, accédé comme `ns::name`.",
          "La séparation en-tête/source est le modèle de compilation de C++ rendu concret : le `.h`/`.hpp` déclare l'interface pour que les appelants puissent compiler contre elle, tandis que le `.cpp` définit l'implémentation. (Les templates sont l'exception — ils restent habituellement uniquement dans les en-têtes.) Deux petites modernisations frappent au-dessus de leur poids : `nullptr` est un vrai type de pointeur nul, donc la résolution de surcharge est sans ambiguïté là où `NULL`-comme-zéro pouvait silencieusement choisir la mauvaise fonction ; et `std::optional<T>` représente « une valeur qui peut ne pas être présente » — une alternative sûre en types aux sentinelles et aux pointeurs nuls."
        ],
        "heading": "La boîte à outils moderne"
      },
      {
        "body": [
          "Les plages de C++20 vous permettent de composer des opérations sans écrire de boucles ni gérer des paires d'itérateurs : `for (int x : v | std::views::filter([](int n) { return n % 2 == 0; }) | std::views::transform([](int n) { return n * n; }))` visite les carrés des nombres pairs paresseusement, sans créer de conteneurs intermédiaires. Les algorithmes dans `std::ranges` prennent tout le conteneur : `std::ranges::sort(v);`.",
          "Le travail peut passer de l'exécution à la compilation. Une fonction `constexpr` peut être évaluée par le compilateur quand ses arguments sont des constantes, et `consteval` (C++20) l'exige. `if constexpr` choisit une branche à la compilation dans les templates, écartant l'autre. Combinés avec les concepts, ceux-ci remplacent la plupart des astuces de templates sur lesquelles comptait l'ancien code C++."
        ],
        "heading": "Plages et programmation à la compilation"
      }
    ],
    "overview": [
      "Le C++ moderne — en gros C++11 et après — est presque un langage différent du C++ des années 1990 : génériques sûrs en types, lambdas, calcul à la compilation et une bibliothèque standard qui semble enfin complète.",
      "Cette leçon couvre les templates et quand ils s'instancient, les lambdas et captures, `constexpr`, les espaces de noms, la séparation en-tête/source, `nullptr` et `std::optional`."
    ]
  },
  "cpp-oop": {
    "cheatSheet": [
      [
        "class contre struct",
        "Presque identiques ; `class` par défaut privé, `struct` par défaut public."
      ],
      [
        "Constructeur",
        "Initialise un objet à la création ; même nom que la classe, aucun type de retour."
      ],
      [
        "Destructeur (`~ClassName`)",
        "Nettoyage en fin de durée de vie ; s'exécute automatiquement."
      ],
      [
        "Liste d'initialisation",
        "`ClassName() : member(value) {}` — requis pour les membres const/référence."
      ],
      [
        "private / protected / public",
        "Classe seulement, plus classes dérivées, ouvert à tous."
      ],
      [
        "virtual",
        "Rend une fonction redéfinissable ; active la distribution d'exécution."
      ],
      [
        "Polymorphisme",
        "Un appel virtuel via un pointeur de base exécute la redéfinition dérivée."
      ],
      [
        "Destructeur virtuel",
        "Requis sur les bases polymorphes pour que les destructeurs dérivés s'exécutent."
      ],
      [
        "Virtuelle pure (`= 0`)",
        "Aucun corps de base ; rend la classe abstraite."
      ],
      [
        "this",
        "Pointeur vers l'objet courant dans une fonction membre."
      ]
    ],
    "examples": [
      {
        "code": "struct Shape {\n    virtual ~Shape() = default;           // nécessaire pour delete via pointeur de base\n    virtual double area() const = 0;\n};\nstruct Circle : Shape {\n    double r;\n    explicit Circle(double r) : r(r) {}\n    double area() const override { return 3.14159 * r * r; }\n};\nstd::unique_ptr<Shape> s = std::make_unique<Circle>(2.0);\ns->area();   // appelle Circle::area via distribution dynamique",
        "explanation": "override permet au compilateur de vérifier la signature, et le destructeur virtuel garantit que le destructeur de Circle s'exécute quand il est supprimé via un pointeur Shape.",
        "title": "Fonctions virtuelles et destructeur virtuel"
      }
    ],
    "further_reading": [
      {
        "title": "cppreference — Classes",
        "url": "https://en.cppreference.com/w/cpp/language/classes.html"
      },
      {
        "title": "cppreference — Fonctions virtuelles",
        "url": "https://en.cppreference.com/w/cpp/language/virtual.html"
      },
      {
        "title": "cppreference — Classes dérivées",
        "url": "https://en.cppreference.com/w/cpp/language/derived_class.html"
      }
    ],
    "learn": [
      {
        "body": [
          "En C++, `class` et `struct` sont presque identiques — la seule différence est l'accès par défaut : les membres de `class` sont privés sauf indication contraire, ceux de `struct` sont publics. Ce défaut explique pourquoi `class` signale « abstraction encapsulée » et `struct` signale « données simples ».",
          "Un constructeur est la fonction membre spéciale qui initialise un objet à la création — même nom que la classe, aucun type de retour. Son pendant, le destructeur (`~ClassName()`), s'exécute automatiquement quand l'objet meurt et gère le nettoyage : libérer des ressources, fermer des descripteurs. Préférez initialiser les membres dans la liste d'initialisation du constructeur — `ClassName() : member(value) {}` — plutôt qu'affecter dans le corps : c'est plus efficace, et c'est requis pour les membres `const` et références.",
          "Les spécificateurs d'accès sont la machinerie d'encapsulation : `private` signifie classe seulement, `protected` s'étend aux classes dérivées, `public` est ouvert à tout le monde. La discipline est de garder les internes privés et d'exposer une interface publique délibérée — les clients dépendent de l'interface, pas de l'implémentation."
        ],
        "heading": "Classes, construction, destruction"
      },
      {
        "body": [
          "Déclarer une fonction membre `virtual` la rend redéfinissable : l'appeler via un pointeur ou une référence de classe de base distribue à l'exécution vers la redéfinition de la classe dérivée, via la table virtuelle. C'est le polymorphisme d'exécution — une interface, de nombreux comportements, choisis par le type réel de l'objet.",
          "Deux règles suivent. D'abord, une classe de base polymorphe a besoin d'un destructeur virtuel, pour que supprimer un objet dérivé via un pointeur de base exécute le destructeur dérivé ; sans lui, vous obtenez un comportement indéfini et probablement une fuite. Ensuite, une fonction virtuelle pure (`virtual void f() = 0;`) n'a aucune implémentation de base et rend la classe abstraite — elle ne peut pas être instanciée, et les classes dérivées doivent redéfinir la fonction. Dans toute fonction membre, `this` est un pointeur vers l'objet courant."
        ],
        "heading": "Héritage et polymorphisme"
      },
      {
        "body": [
          "Si une classe gère une ressource directement, telle que de la mémoire brute ou un descripteur de fichier, elle a besoin d'un destructeur, puis presque sûrement d'un constructeur de copie et d'un opérateur d'affectation par copie aussi (la règle de trois), plus un constructeur de déplacement et une affectation par déplacement pour l'efficacité (la règle de cinq). Se tromper sur l'un d'eux cause des doubles libérations ou des fuites.",
          "La meilleure conception est la règle de zéro : conservez les ressources dans des membres qui se gèrent déjà eux-mêmes, tels que `std::vector`, `std::string` et `std::unique_ptr`, et n'écrivez aucun des cinq. Les versions générées par le compilateur font alors la bonne chose. Marquez les constructeurs à un argument `explicit` pour arrêter les conversions accidentelles, et marquez les fonctions redéfinies `override` et les classes non destinées à l'héritage `final`."
        ],
        "heading": "La règle de zéro, trois et cinq"
      }
    ],
    "overview": [
      "C++ a inventé une grande partie de ce que le monde appelle maintenant la programmation orientée objet — puis a gardé les trappes de secours. Les classes regroupent les données avec les fonctions qui opèrent sur elles, et le système d'accès décide qui peut toucher quoi.",
      "Cette leçon couvre `class` contre `struct`, les constructeurs et destructeurs, l'encapsulation, les fonctions `virtual` et le polymorphisme d'exécution, les classes abstraites et les listes d'initialisation de constructeur."
    ]
  },
  "cpp-pointers": {
    "cheatSheet": [
      [
        "Pointeur",
        "Une variable contenant une adresse mémoire ; déréférencez avec `*`."
      ],
      [
        "&x",
        "Opérateur d'adresse — donne l'adresse de `x`."
      ],
      [
        "*p",
        "Déréférencement — accède à l'objet sur lequel le pointeur pointe."
      ],
      [
        "nullptr",
        "Le pointeur nul ; le déréférencer est un comportement indéfini."
      ],
      [
        "Référence",
        "Un alias : doit se lier à la création, ne peut être ni nul ni réassis."
      ],
      [
        "Pile",
        "Stockage automatique pour les variables locales ; libéré quand la portée se termine."
      ],
      [
        "new / delete",
        "Allocation sur le tas que vous devez libérer vous-même ; chaque `new` a besoin d'un `delete`."
      ],
      [
        "Fuite de mémoire",
        "Mémoire du tas jamais libérée — perdue jusqu'à la sortie du programme."
      ],
      [
        "Pointeur pendant",
        "Pointe sur de la mémoire libérée ou hors de portée ; l'utiliser est un UB."
      ],
      [
        "new[] / delete[]",
        "Les formes tableau doivent s'apparier — mal les apparier est un comportement indéfini."
      ]
    ],
    "examples": [
      {
        "code": "int* make() {\n    int x = 42;\n    return &x;            // BOGUE : x meurt quand make() renvoie\n}\n\nstd::unique_ptr<int> makeSafe() {\n    return std::make_unique<int>(42);  // tas, possédé, libéré automatiquement\n}",
        "explanation": "Renvoyer l'adresse d'une variable locale laisse un pointeur pendant ; le lire est un comportement indéfini. Renvoyez par valeur ou un pointeur intelligent à la place.",
        "title": "Pointeur pendant"
      }
    ],
    "further_reading": [
      {
        "title": "cppreference — Pointeurs",
        "url": "https://en.cppreference.com/w/cpp/language/pointer.html"
      },
      {
        "title": "cppreference — std::unique_ptr",
        "url": "https://en.cppreference.com/w/cpp/memory/unique_ptr.html"
      },
      {
        "title": "cppreference — std::shared_ptr",
        "url": "https://en.cppreference.com/w/cpp/memory/shared_ptr.html"
      }
    ],
    "learn": [
      {
        "body": [
          "Un pointeur est une variable qui stocke une adresse mémoire. `&x` vous donne l'adresse de `x` — `int* p = &x;` fait pointer `p` sur `x` — et `*p` déréférence le pointeur, atteignant l'objet sur lequel il pointe. Du côté gauche d'une affectation, `*p = 5;` écrit à travers le pointeur.",
          "Un pointeur qui ne pointe sur rien devrait être `nullptr`, la constante moderne de pointeur nul. Déréférencer `nullptr` — ou un pointeur sauvage, non initialisé — est un comportement indéfini. Une référence, en revanche, est un alias qui doit se lier à la création, ne peut jamais être nulle et ne peut jamais être réassise : plus sûre, mais moins flexible."
        ],
        "heading": "Adresses, pointeurs et références"
      },
      {
        "body": [
          "Les variables locales vivent sur la pile et sont libérées automatiquement quand leur portée se termine. La mémoire du tas — obtenue avec `new` — est à vous de gérer : `new` renvoie un pointeur, et vous devez le `delete`, ou la mémoire est perdue jusqu'à la sortie du programme. Cette perte a un nom : une fuite de mémoire.",
          "Pire qu'une fuite, il y a le pointeur pendant : celui qui pointe sur de la mémoire déjà libérée ou hors de portée. L'utiliser est un comportement indéfini et une primitive d'exploitation favorite. Et les tableaux alloués avec `new[]` doivent être libérés avec `delete[]` — mal apparier les formes est un comportement indéfini. La réponse moderne à tout cela est les pointeurs intelligents (voir la leçon RAII), mais vous devez d'abord comprendre la mécanique brute, parce que chaque abstraction fuit éventuellement."
        ],
        "heading": "Pile, tas et les façons dont la mémoire meurt"
      },
      {
        "body": [
          "Utilisez une référence quand l'objet doit exister et que vous avez seulement besoin de l'utiliser : `void print(const Order& o)`. Utilisez un pointeur brut quand « rien » est une valeur valide et que la fonction ne possède pas l'objet : `Node* find(int key)` renvoie `nullptr` quand la clé manque. N'utilisez jamais un pointeur brut pour posséder de la mémoire dans du code moderne ; c'est le travail de `std::unique_ptr` ou `std::shared_ptr`.",
          "Pour une vue d'une plage contiguë, `std::span<int>` (C++20) transporte un pointeur et une longueur ensemble, pour que la fonction connaisse la taille et ne puisse pas en recevoir une mal appariée. De même `std::string_view` voit des caractères sans copier. Les vues ne doivent pas survivre aux données sur lesquelles elles pointent, ce qui est le même risque pendant qu'un pointeur brut."
        ],
        "heading": "Choisir entre références, pointeurs et pointeurs intelligents"
      }
    ],
    "overview": [
      "Les pointeurs sont le super-pouvoir de C++ et son piège le plus notoire : un accès direct aux adresses mémoire, sans filet de sécurité. Les comprendre, c'est comprendre comment C++ fonctionne réellement.",
      "Cette leçon couvre ce que sont les pointeurs, les opérateurs d'adresse et de déréférencement, `nullptr`, la pile contre le tas, `new`/`delete`, et les modes d'échec classiques : fuites, pointeurs pendants et suppressions de tableaux mal appariées."
    ]
  },
  "cpp-raii": {
    "cheatSheet": [
      [
        "RAII",
        "Liez la durée de vie de la ressource à la portée de l'objet ; le destructeur la libère automatiquement."
      ],
      [
        "unique_ptr",
        "Propriété exclusive ; déplaçable mais pas copiable ; libère automatiquement."
      ],
      [
        "shared_ptr",
        "Propriété partagée par comptage de références ; libère à zéro propriétaire."
      ],
      [
        "weak_ptr",
        "Observateur non propriétaire d'un shared_ptr ; brise les cycles de références."
      ],
      [
        "make_unique",
        "Création sûre face aux exceptions ; à préférer au `new` brut."
      ],
      [
        "Sémantique de déplacement",
        "Transfère les ressources sans copier ; `std::move` choisit le chemin de déplacement."
      ],
      [
        "Règle de cinq",
        "Définissez ou considérez les cinq membres spéciaux ensemble quand vous gérez une ressource."
      ],
      [
        "Règle de zéro",
        "Laissez les types membres gérer les ressources ; ne définissez aucun membre spécial vous-même."
      ],
      [
        "Exceptions + RAII",
        "Le déroulement de la pile exécute les destructeurs, donc les ressources se libèrent même en cas de lancement."
      ]
    ],
    "examples": [
      {
        "code": "void append(const std::string& line) {\n    std::lock_guard<std::mutex> lock(m);   // déverrouillé quand lock sort de portée\n    std::ofstream out(\"log.txt\", std::ios::app); // fermé par le destructeur\n    out << line << '\\n';\n    if (line.empty()) throw std::invalid_argument(\"empty\"); // déverrouille et ferme quand même\n}",
        "explanation": "Les ressources liées aux durées de vie des objets sont libérées sur chaque chemin de sortie, y compris les exceptions, sans code de nettoyage à oublier.",
        "title": "Descripteur de fichier et verrou RAII"
      }
    ],
    "further_reading": [
      {
        "title": "cppreference — RAII",
        "url": "https://en.cppreference.com/w/cpp/language/raii.html"
      },
      {
        "title": "cppreference — Destructeurs",
        "url": "https://en.cppreference.com/w/cpp/language/destructor.html"
      },
      {
        "title": "cppreference — Règle de trois/cinq/zéro",
        "url": "https://en.cppreference.com/w/cpp/language/rule_of_three.html"
      }
    ],
    "learn": [
      {
        "body": [
          "L'idée est désarmante de simplicité : acquérez la ressource dans le constructeur, libérez-la dans le destructeur. Parce que les destructeurs s'exécutent automatiquement quand un objet quitte la portée — y compris pendant le déroulement de la pile quand une exception se propage — les ressources sont libérées sur chaque chemin, sans nettoyage manuel à oublier. C'est pourquoi RAII bat si complètement le `new`/`delete` manuel : le comportement correct est le comportement par défaut.",
          "`std::unique_ptr` exprime la propriété exclusive d'un objet du tas ; il ne peut pas être copié, seulement déplacé, et il libère l'objet quand il meurt. `std::shared_ptr` exprime la propriété partagée par comptage de références — copier incrémente le compte, détruire le décrémente, et l'objet est libéré quand le dernier propriétaire disparaît. Deux `shared_ptr` pointant l'un sur l'autre ne libéreraient jamais, ce qui explique pourquoi `std::weak_ptr` existe : il observe un `shared_ptr` sans posséder, brisant le cycle.",
          "Préférez toujours `std::make_unique<T>(...)` au `new` brut : il est sûr face aux exceptions (pas de fuite si la construction lance) et vous n'écrivez jamais le type deux fois. Après `auto p2 = std::move(p1);`, `p1` est laissé vide — propriété transférée, pas dupliquée."
        ],
        "heading": "La propriété, exprimée en types"
      },
      {
        "body": [
          "La sémantique de déplacement transfère les ressources au lieu de les copier : `std::move` convertit en rvalue pour que le constructeur de déplacement (pas le constructeur de copie) soit choisi. Déplacer un vector remet son pointeur de tampon plutôt que de dupliquer chaque élément — la différence entre O(1) et O(n).",
          "La règle de cinq dit : si vous définissez l'un du destructeur, du constructeur de copie, de l'affectation par copie, du constructeur de déplacement ou de l'affectation par déplacement, considérez les cinq — gérer une ressource signifie habituellement les traiter comme un ensemble. Mais la meilleure règle est la règle de zéro : concevez les classes pour n'en avoir besoin d'aucun, en laissant des membres comme les pointeurs intelligents et les vectors gérer les ressources pour vous. La fonction membre spéciale la plus sûre est celle que vous n'écrivez jamais."
        ],
        "heading": "Sémantique de déplacement et les règles"
      },
      {
        "body": [
          "RAII est ce qui rend le code sûr face aux exceptions. Si une fonction acquiert deux ressources à la main et que la deuxième acquisition lance, la première fuit à moins que chaque chemin ne la nettoie. Avec chaque ressource possédée par un objet, le déroulement de la pile exécute les destructeurs automatiquement. Visez la garantie forte là où cela compte : une opération réussit complètement ou laisse l'objet inchangé, souvent en faisant le travail sur une copie et en l'échangeant.",
          "Les pointeurs intelligents peuvent gérer des ressources autres que la mémoire via des suppresseurs personnalisés : `std::unique_ptr<FILE, decltype(&fclose)> f(fopen(\"log.txt\", \"r\"), &fclose);` ferme le fichier quand `f` sort de portée. Créez les objets partagés avec `std::make_shared` et les uniques avec `std::make_unique`, et brisez les cycles de références `shared_ptr` avec `std::weak_ptr`."
        ],
        "heading": "Sûreté face aux exceptions et suppresseurs personnalisés"
      }
    ],
    "overview": [
      "RAII — Resource Acquisition Is Initialization — est l'idiome le plus important en C++ : liez la durée de vie d'une ressource à la portée d'un objet, et le destructeur la libère automatiquement, même quand les exceptions volent.",
      "Cette leçon couvre le principe RAII, `unique_ptr` et `shared_ptr` (et pourquoi `weak_ptr` existe), `make_unique`, la sémantique de déplacement, la règle de cinq et la règle de zéro."
    ]
  },
  "cpp-safety": {
    "cheatSheet": [
      [
        "Comportement indéfini (UB)",
        "Aucun sens défini — le compilateur peut faire n'importe quoi ; ne comptez jamais dessus."
      ],
      [
        "Débordement de tampon",
        "Écrire après un tableau ; corrompt la mémoire et est un exploit classique. C++ ne vérifie pas les limites de `[]`."
      ],
      [
        "std::vector / std::array",
        "Alternatives sûres aux tableaux bruts ; préférez les boucles for basées sur une plage."
      ],
      [
        ".at(i) contre [i]",
        "`.at()` lance `std::out_of_range` ; `[i]` est un UB non vérifié sur un mauvais indice."
      ],
      [
        "-Wall -Wextra (-Werror)",
        "Activez les avertissements ; traitez-les comme des erreurs en CI."
      ],
      [
        "AddressSanitizer",
        "`-fsanitize=address` : trouve utilisation après libération, débordements, fuites à l'exécution."
      ],
      [
        "Valgrind",
        "Détecte les fuites et l'utilisation mémoire invalide sans recompiler."
      ],
      [
        "Utilisation après libération",
        "Accéder à la mémoire libérée — UB et exploitable ; préférez les pointeurs intelligents."
      ],
      [
        "const T&",
        "Défaut pour les gros paramètres en lecture seule — évite une copie."
      ]
    ],
    "examples": [
      {
        "code": "$ g++ -std=c++20 -g -fsanitize=address,undefined bug.cpp -o bug && ./bug\n==1234==ERROR: AddressSanitizer: heap-buffer-overflow on address 0x602000000014\nWRITE of size 4 at 0x602000000014 thread T0\n    #0 0x401234 in main bug.cpp:7",
        "explanation": "AddressSanitizer et UBSan transforment la corruption mémoire silencieuse en un fichier et une ligne exacts. Exécutez les tests avec eux en CI ; préférez std::vector::at, std::span et les pointeurs intelligents dans le code.",
        "title": "Attraper les bogues mémoire avec les assainisseurs"
      }
    ],
    "further_reading": [
      {
        "title": "C++ Core Guidelines — GitHub",
        "url": "https://github.com/isocpp/CppCoreGuidelines"
      },
      {
        "title": "cppreference — Comportement indéfini",
        "url": "https://en.cppreference.com/w/cpp/language/ub.html"
      },
      {
        "title": "AddressSanitizer — Documentation Clang",
        "url": "https://clang.llvm.org/docs/AddressSanitizer.html"
      }
    ],
    "learn": [
      {
        "body": [
          "Comportement indéfini (UB) signifie que le standard C++ n'assigne aucun sens à votre code — le compilateur peut faire n'importe quoi, y compris sembler fonctionner aujourd'hui et exploser après un changement sans rapport. L'accès à un tableau hors limites, le dépassement d'entier signé et l'utilisation après libération sont tous des UB, pas « une exception » ni « un plantage sur lequel vous pouvez compter ». Traiter l'UB comme un simple bogue le sous-estime : il annule chaque hypothèse sur laquelle repose votre programme.",
          "L'UB le plus conséquent est le débordement de tampon : écrire après un tableau corrompt la mémoire adjacente, et C++ ne fait aucune vérification de limites sur les tableaux bruts ou `operator[]`. Les attaquants en ont fait des décennies d'exploits. Les défenses sont simples — utilisez `std::vector` ou `std::array` au lieu de tableaux bruts, parcourez avec des boucles for basées sur une plage, et prenez `.at(i)` au lieu de `[i]` quand l'indice est incertain : `.at()` lance `std::out_of_range` plutôt que d'invoquer l'UB.",
          "Une utilisation après libération — accéder à la mémoire via un pointeur après sa libération — est un UB avec le même potentiel d'exploitation. Mettez les pointeurs à nul après libération, ou mieux encore des pointeurs intelligents qui rendent la question sans objet, sont la voie de sortie. Et l'habitude au plus fort levier en C++ moderne : n'écrivez jamais de `new`/`delete` brut quand RAII et les pointeurs intelligents feront l'affaire."
        ],
        "heading": "Comportement indéfini : le contrat que vous ne pouvez pas briser"
      },
      {
        "body": [
          "Le compilateur est votre première ligne de défense : construisez avec `-Wall -Wextra` pour activer les avertissements qui attrapent les bogues probables, et considérez `-Werror` en CI pour que les avertissements ne puissent pas être ignorés jusqu'en production. Les avertissements sont les bogues les moins chers que vous corrigerez jamais.",
          "Ce que les avertissements manquent, les assainisseurs l'attrapent à l'exécution. AddressSanitizer (`-fsanitize=address`) détecte l'utilisation après libération, les débordements de tampon et les fuites pendant les tests avec un ralentissement modeste — exécutez votre suite de tests sous lui régulièrement. Valgrind trouve la même classe d'erreurs mémoire sans recompilation, au coût d'une exécution beaucoup plus lente. Entre avertissements stricts, assainisseurs, RAII et accès vérifié aux limites, le C++ moderne est bien plus sûr que sa réputation — mais chaque couche est optionnelle, et le langage ne vous forcera jamais à les utiliser."
        ],
        "heading": "Le filet de sécurité de l'outillage"
      },
      {
        "body": [
          "De nombreux bogues de sécurité mémoire disparaissent avec quelques habitudes. Préférez les conteneurs et les vues (`std::vector`, `std::array`, `std::span`, `std::string_view`) aux tableaux bruts et à l'arithmétique de pointeurs ; utilisez `.at()` là où un indice hors limites est possible ; ne possédez la mémoire que via des pointeurs intelligents ; et initialisez chaque variable. Les C++ Core Guidelines collectent ces règles, et clang-tidy en vérifie beaucoup automatiquement.",
          "Traitez la sortie du compilateur et des outils comme partie de la construction. Activez les avertissements et faites-en des erreurs en CI, exécutez les tests sous AddressSanitizer et UndefinedBehaviorSanitizer, fuzzez le code qui analyse des entrées non fiables et ajoutez l'analyse statique. Les options de durcissement telles que `-D_FORTIFY_SOURCE=3`, les protecteurs de pile et le mode durci de la bibliothèque standard attrapent certaines erreurs restantes à l'exécution."
        ],
        "heading": "Écrire du C++ plus sûr au quotidien"
      }
    ],
    "overview": [
      "C++ ne vous donne aucun garde-fou : l'accès hors limites, l'utilisation après libération et le dépassement signé ne sont pas des erreurs que le langage attrape — ce sont des comportements indéfinis, ce qui signifie que le compilateur a le droit de faire littéralement n'importe quoi.",
      "Cette leçon couvre ce que signifie le comportement indéfini, pourquoi les débordements de tampon sont une catastrophe de sécurité, les alternatives sûres (`vector`, `.at()`) et l'outillage qui attrape ce que le compilateur ne peut pas : avertissements, assainisseurs et Valgrind."
    ]
  },
  "cpp-stl": {
    "cheatSheet": [
      [
        "std::vector",
        "Tableau contigu dynamique — le conteneur par défaut ; favorable au cache."
      ],
      [
        "push_back / emplace_back",
        "Ajoute à un vector ; `size()` compte, `empty()` vérifie."
      ],
      [
        "std::map / std::set",
        "Clés uniques triées (map : clé→valeur ; set : éléments)."
      ],
      [
        "std::unordered_map/set",
        "Basés sur le hachage ; O(1) en moyenne, aucun ordre."
      ],
      [
        "std::string",
        "Chaîne redimensionnable gérée — pas de terminaison nulle manuelle."
      ],
      [
        "Itérateur",
        "Pointe dans un conteneur ; `begin()`/`end()` délimitent la plage."
      ],
      [
        "for (const auto& x : c)",
        "For basé sur une plage ; `&` évite les copies, `const` est en lecture seule."
      ],
      [
        "std::sort / std::find",
        "Trie une plage ; `find` renvoie `end()` quand absent — vérifiez toujours."
      ],
      [
        "std::pair / std::tuple",
        "Regroupe deux (ou N) valeurs ensemble."
      ]
    ],
    "examples": [
      {
        "code": "std::vector<int> v{5, 3, 8, 1, 9, 2};\nstd::ranges::sort(v);                                // 1 2 3 5 8 9\nauto it = std::ranges::find(v, 8);                   // itérateur vers 8\nint evens = std::ranges::count_if(v, [](int x){ return x % 2 == 0; }); // 2\nv.erase(std::remove_if(v.begin(), v.end(), [](int x){ return x > 5; }), v.end());\n// v == 1 2 3 5",
        "explanation": "Les algorithmes standard sont testés et énoncent l'intention clairement. L'idiome erase-remove (ou std::erase_if de C++20) est la façon de supprimer les éléments correspondants d'un vector.",
        "title": "Des algorithmes plutôt que des boucles"
      }
    ],
    "further_reading": [
      {
        "title": "cppreference — Bibliothèque des conteneurs",
        "url": "https://en.cppreference.com/w/cpp/container.html"
      },
      {
        "title": "cppreference — Bibliothèque des algorithmes",
        "url": "https://en.cppreference.com/w/cpp/algorithm.html"
      },
      {
        "title": "cppreference — Bibliothèque des itérateurs",
        "url": "https://en.cppreference.com/w/cpp/iterator.html"
      }
    ],
    "learn": [
      {
        "body": [
          "`std::vector` est un tableau dynamique et contigu — il grandit au besoin, et parce que ses éléments sont côte à côte en mémoire, il est favorable au cache et rapide à parcourir. C'est le conteneur par défaut : ne prenez autre chose que quand vous avez besoin de son comportement spécifique. Ajoutez des éléments avec `push_back` (ou `emplace_back`), vérifiez `size()` et `empty()`.",
          "`std::map` stocke des paires clé→valeur triées et uniques ; `std::set` stocke des éléments uniques triés. Leurs cousins basés sur le hachage, `std::unordered_map` et `std::unordered_set`, échangent l'ordre contre une recherche O(1) en moyenne. Et `std::string` est une chaîne gérée et redimensionnable qui possède sa mémoire — pas de terminaison nulle manuelle, pas de dimensionnement de tampon, aucune de l'anxiété des chaînes C.",
          "`std::pair` contient deux valeurs ensemble (une entrée de map expose `.first` et `.second`) ; `std::tuple` généralise l'idée à tout nombre de valeurs."
        ],
        "heading": "Conteneurs : vector d'abord, le reste à la demande"
      },
      {
        "body": [
          "Un itérateur est un objet qui pointe dans un conteneur et peut être avancé pour le parcourir — une généralisation de l'idée de pointeur. `begin()` et `end()` délimitent la plage, et `end()` est la sentinelle après la fin : `std::find` renvoie `end()` quand la valeur est absente, alors comparez toujours avec lui avant d'utiliser le résultat.",
          "La façon moderne de parcourir est la boucle for basée sur une plage : `for (const auto& x : container)`. Le `&` évite de copier chaque élément ; `const` promet la lecture seule. Pour tout le reste, il y a `<algorithm>` : `std::sort(v.begin(), v.end())` trie par ordre croissant par défaut (passez un comparateur pour un ordre personnalisé), et des dizaines de frères — `find`, `count`, `transform`, `any_of` — transforment les boucles brutes en intention nommée."
        ],
        "heading": "Itérateurs et algorithmes"
      },
      {
        "body": [
          "Commencez avec `std::vector` : ses éléments sont en mémoire contiguë, ce qui rend le parcours rapide et favorable au cache. Utilisez `std::unordered_map` pour des recherches par clé en temps constant en moyenne, `std::map` quand vous avez besoin des clés en ordre trié, `std::deque` pour une insertion peu coûteuse aux deux extrémités, et `std::array` pour une taille fixe connue à la compilation. `std::list` est rarement le meilleur choix malgré son insertion peu coûteuse au milieu.",
          "Modifier un conteneur peut invalider les itérateurs, pointeurs et références vers lui. Un `push_back` qui fait grandir un vector réalloue son stockage, donc tout pointeur vers un élément devient pendant. Effacer dans une boucle doit utiliser l'itérateur que `erase` renvoie : `it = v.erase(it);`. Appeler `reserve()` quand vous connaissez la taille finale évite les réallocations répétées."
        ],
        "heading": "Choisir un conteneur et surveiller l'invalidation des itérateurs"
      }
    ],
    "overview": [
      "La bibliothèque de templates standard est la partie de C++ que vous utiliserez chaque jour : des conteneurs qui gèrent leur propre mémoire, des itérateurs qui les parcourent et des algorithmes qui opèrent sur des plages.",
      "Cette leçon couvre `std::vector` (votre conteneur par défaut), `std::map` et `std::set`, `std::string`, les itérateurs, les boucles for basées sur une plage et l'en-tête `<algorithm>` — `sort`, `find` et leurs amis."
    ]
  },
  "cpp-types": {
    "cheatSheet": [
      [
        "int / double / char / bool",
        "Nombres entiers, décimaux, octet/caractère unique, true/false."
      ],
      [
        "const",
        "Rend une variable en lecture seule ; le compilateur rejette la réaffectation."
      ],
      [
        "auto",
        "Déduit le type depuis l'initialiseur — toujours typé statiquement."
      ],
      [
        "7 / 2 == 3",
        "La division entière tronque ; utilisez `7.0 / 2` pour 3.5."
      ],
      [
        "Dépassement signé",
        "Comportement indéfini — ne comptez jamais dessus."
      ],
      [
        "= contre ==",
        "Affectation contre comparaison ; `=` dans un `if` est un bogue classique."
      ],
      [
        "'a' contre \"a\"",
        "Apostrophes : un char. Guillemets : chaîne terminée par un nul."
      ],
      [
        "static_cast<T>(x)",
        "Conversion explicite à la compilation ; à préférer aux conversions de style C."
      ]
    ],
    "examples": [
      {
        "code": "#include <cstdint>\n#include <limits>\nstd::int32_t big = std::numeric_limits<std::int32_t>::max(); // 2147483647\n// big + 1  -> comportement indéfini pour les types signés\nstd::uint8_t b = 255; b += 1;   // boucle à 0 (la boucle non signée est définie)\ndouble d = 3.99;\nint i = static_cast<int>(d);    // 3 : tronque vers zéro, explicitement",
        "explanation": "Le dépassement signé est un comportement indéfini ; l'arithmétique non signée boucle. Utilisez des types à largeur fixe quand la taille compte et static_cast pour rendre les conversions visibles.",
        "title": "Dépassement d'entier et conversion sûre"
      }
    ],
    "further_reading": [
      {
        "title": "cppreference — Types fondamentaux",
        "url": "https://en.cppreference.com/w/cpp/language/types.html"
      },
      {
        "title": "cppreference — Opérateurs arithmétiques",
        "url": "https://en.cppreference.com/w/cpp/language/operator_arithmetic.html"
      },
      {
        "title": "cppreference — std::string",
        "url": "https://en.cppreference.com/w/cpp/string/basic_string.html"
      }
    ],
    "learn": [
      {
        "body": [
          "Les chevaux de trait sont `int` pour les nombres entiers (couramment 4 octets — `sizeof(int)` vous dit la taille réelle sur votre plateforme), `double` pour les décimaux, `char` pour un seul octet ou caractère, et `bool` pour `true`/`false`. Un littéral caractère utilise des apostrophes (`'a'`) ; un littéral chaîne utilise des guillemets (`\"a\"`), ce qui est en fait un tableau de caractères terminé par un caractère nul — une tout autre bête.",
          "Marquez tout ce qui ne devrait pas changer comme `const` : `const int x = 5;` rend `x` en lecture seule, et le compilateur rejettera toute réaffectation accidentelle. `const` est une assurance peu coûteuse — il transforme les erreurs d'exécution en erreurs de compilation, ce qui est toujours le meilleur échange.",
          "`auto` déduit un type depuis l'initialiseur : `auto x = 3.0;` fait de `x` un `double`. La variable reste typée statiquement — `auto` vous épargne simplement de l'écrire. Cela ne rend pas C++ typé dynamiquement ; rien ne le fait."
        ],
        "heading": "Les types fondamentaux"
      },
      {
        "body": [
          "Deux pièges attrapent chaque débutant. D'abord, `7 / 2` vaut `3`, pas `3.5` — quand les deux opérandes sont des entiers, C++ fait une division entière et tronque. Écrivez `7.0 / 2` quand vous voulez le résultat décimal. Ensuite, `=` affecte tandis que `==` compare ; écrire `if (x = 5)` affecte 5 et est toujours vrai, un bogue classique sur lequel les compilateurs avertissent désormais.",
          "Le dépassement d'entier signé est un comportement indéfini en C++ — pas « il boucle », pas « il lance une exception », mais littéralement n'importe quoi. (Le dépassement non signé boucle, par définition.) N'écrivez jamais de code qui dépend de ce que fait un dépassement signé.",
          "Pour les conversions, préférez `static_cast<double>(x)` à l'ancien style C `(double)x`. La conversion nommée est explicite, cherchable par grep et vérifiée à la compilation — une petite habitude qui garde les conversions honnêtes."
        ],
        "heading": "Opérateurs, division et les pièges"
      },
      {
        "body": [
          "C++ a plusieurs façons d'initialiser une variable, et l'initialisation par accolades est le défaut le plus sûr : `int count{0};` ou `double rate{0.05};`. Les accolades refusent les conversions rétrécissantes, donc `int n{3.7};` est une erreur de compilation plutôt qu'une troncature silencieuse à 3. Une variable locale non initialisée telle que `int total;` contient une valeur indéterminée, et la lire est un comportement indéfini, alors initialisez toujours.",
          "Mélanger les types signés et non signés cause des résultats surprenants : `-1 < 1u` est faux, parce que `-1` se convertit en une énorme valeur non signée. Comparez les tailles avec `std::ssize()` ou convertissez délibérément, et activez `-Wsign-compare`. Utilisez `static_cast<int>(x)` quand vous voulez une conversion pour qu'elle soit visible en relecture ; évitez les conversions de style C telles que `(int)x`, qui peuvent silencieusement effectuer des conversions plus dangereuses."
        ],
        "heading": "Initialisation et conversions"
      }
    ],
    "overview": [
      "C++ est typé statiquement : chaque variable a un type fixe décidé à la compilation, ce qui permet au compilateur d'attraper toute une classe de bogues avant même que votre programme ne s'exécute.",
      "Cette leçon couvre les types fondamentaux (`int`, `double`, `char`, `bool`), la correction `const`, la déduction de type avec `auto`, les pièges de la division entière et les conversions sûres avec `static_cast`."
    ]
  }
};
