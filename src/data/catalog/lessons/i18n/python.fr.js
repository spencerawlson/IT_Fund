// Traduction fr-FR (français de France, registre « vous ») des leçons
// Python (9/9 : py-basics … py-security-tools, parcours
// complet depuis le 2026-12-20) — source d'auteur uniquement, lue par
// scripts/export-content.mjs. Ne jamais importer depuis le code de
// l'application : les corps premium traduits passent par l'API de
// contenu avec droit d'accès, comme l'anglais (py-basics est la leçon
// gratuite du parcours : son corps traduit rejoint le bundle public
// via freeLessonContentI18n, comme net-osi/sec-concepts/lx-cli).
// Structure strictement parallèle à ../python.js — le test de parité
// src/i18n/lessonI18n.test.js le vérifie. Les commandes et le code
// restent en anglais ; les commentaires et libellés sont traduits.

/** @type {Record<string, import('../../schema').LessonContent>} */
export default {
  "py-basics": {
    "cheatSheet": [
      [
        "int / float / str / bool",
        "Nombres entiers, décimaux, texte, True/False"
      ],
      [
        "None",
        "L'objet « pas de valeur » ; valeur de retour par défaut des fonctions"
      ],
      [
        "// et %",
        "Division entière et reste : 7 // 2 = 3, 7 % 2 = 1"
      ],
      [
        "**",
        "Puissance : 2 ** 3 = 8"
      ],
      [
        "int(\"42\")",
        "Convertir du texte en nombre (ValueError si invalide)"
      ],
      [
        "s[0], s[-1]",
        "Premier et dernier caractère (indexation à partir de zéro)"
      ],
      [
        "Chaînes immuables",
        "Les méthodes renvoient une nouvelle chaîne ; réaffectez le résultat"
      ],
      [
        "f\"{x}\"",
        "Insérer n'importe quelle expression dans du texte"
      ]
    ],
    "examples": [
      {
        "code": "print(type(3.0))   # <class 'float'>\nprint(7 / 2)       # 3.5\nprint(7 // 2)      # 3  (division entière)\nprint(7 % 2)       # 1  (reste)\nprint(2 ** 3)      # 8",
        "explanation": "Exécutez chaque ligne dans un shell Python (`python` ou `python3`) pour voir le résultat par vous-même.",
        "title": "Arithmétique et types"
      },
      {
        "code": "raw = input(\"How many hosts? \")   # toujours un str\nhosts = int(raw)                  # ValueError si ce ne sont pas des chiffres\nprint(f\"Scanning {hosts} hosts, about {hosts * 0.5:.0f} seconds\")",
        "explanation": "Convertissez la saisie avant de calculer avec, puis laissez la f-string formater la sortie.",
        "title": "Lire un nombre et l'afficher"
      }
    ],
    "further_reading": [
      {
        "title": "Le tutoriel Python",
        "url": "https://docs.python.org/3/tutorial/"
      }
    ],
    "learn": [
      {
        "body": [
          "Chaque valeur a un type, et `type(value)` vous dit lequel. `42` est un `int`, `3.0` est un `float` (tout littéral avec un point décimal), `\"hi\"` est un `str`, `True` et `False` sont des `bool`, et `None` est l'unique valeur qui signifie « rien ici ». Les fonctions qui ne renvoient rien donnent `None`.",
          "Une variable est simplement un nom lié à une valeur : `count = 3`. Python est typé dynamiquement : le même nom peut ensuite désigner un autre type, mais la valeur elle-même a toujours un type bien défini."
        ],
        "heading": "Valeurs, types et variables"
      },
      {
        "body": [
          "`+ - * /` fonctionnent comme prévu, et `/` renvoie toujours un `float` (`7 / 2` vaut `3.5`). La division entière `//` divise et arrondit vers le bas (`7 // 2` vaut `3`), le modulo `%` donne le reste (`7 % 2` vaut `1`), et `**` élève à une puissance (`2 ** 3` vaut `8`).",
          "Le modulo est plus utile qu'il n'y paraît : `n % 2 == 0` teste les nombres pairs, et `seconds % 60` transforme une durée en la partie secondes d'un affichage minutes:secondes."
        ],
        "heading": "Les opérateurs que vous utiliserez sans cesse"
      },
      {
        "body": [
          "`input()` renvoie toujours un `str`, même si l'utilisateur tape des chiffres. Convertissez avec `int(\"42\")` ou `float(\"3.5\")`. Si le texte n'est pas un nombre valide, `int()` lève `ValueError`, que vous apprendrez à gérer dans la leçon Fichiers et erreurs.",
          "Dans l'autre sens, `str(42)` donne `\"42\"`. Vous en avez rarement besoin pour l'affichage, car les f-strings convertissent pour vous."
        ],
        "heading": "Convertir les types et lire une saisie"
      },
      {
        "body": [
          "Les chaînes sont des séquences de caractères, indexées à partir de zéro : `\"abc\"[1]` vaut `\"b\"`. Les indices négatifs comptent depuis la fin, donc `\"hello\"[-1]` vaut `\"o\"`. `len(\"hello\")` vaut `5`.",
          "Les chaînes sont immuables. Les méthodes comme `.upper()` ou `.replace()` renvoient une nouvelle chaîne et laissent l'originale inchangée : vous devez donc affecter le résultat, par exemple `name = name.strip()`.",
          "Pour construire du texte à partir de valeurs, utilisez une f-string : `f\"Hi {name}, you have {count} alerts\"`. N'importe quelle expression peut aller entre les accolades, y compris un formatage comme `{ratio:.1%}`."
        ],
        "heading": "Chaînes : indexation, immuabilité et f-strings"
      }
    ],
    "overview": [
      "Python est le langage « colle » du travail en informatique et en sécurité : de courts scripts renomment un millier de fichiers, analysent un journal de pare-feu ou appellent une API cloud. Tout commence par les valeurs, les variables qui les nomment et les opérateurs qui les combinent.",
      "Cette leçon couvre les types de données de base (`int`, `float`, `str`, `bool` et `None`), l'arithmétique, dont la division entière et le modulo, la conversion entre types et le travail avec les chaînes : indexation, immuabilité et f-strings."
    ]
  },
  "py-flow": {
    "cheatSheet": [
      [
        "elif",
        "Le « else if » de Python"
      ],
      [
        "Falsy",
        "False, None, 0, \"\" et les collections vides"
      ],
      [
        "== ou is",
        "Égalité de valeur ou identité (is seulement pour None)"
      ],
      [
        "range(3)",
        "0, 1, 2 (valeur de fin exclue)"
      ],
      [
        "break / continue",
        "Quitter la boucle / passer au passage suivant"
      ],
      [
        "pass",
        "Bouche-trou qui ne fait rien"
      ],
      [
        "Sans return",
        "La fonction renvoie None"
      ],
      [
        "Valeurs par défaut",
        "def f(x=None) ; jamais une valeur mutable comme []"
      ]
    ],
    "examples": [
      {
        "code": "def severity(failures, threshold=5):\n    if failures == 0:\n        return \"ok\"\n    elif failures < threshold:\n        return \"watch\"\n    else:\n        return \"alert\"\n\nfor user, failures in [(\"amy\", 0), (\"bob\", 3), (\"eve\", 12)]:\n    print(user, severity(failures))",
        "explanation": "Une seule fonction contient la règle ; la boucle l'applique à chaque utilisateur.",
        "title": "Classer les échecs de connexion"
      },
      {
        "code": "with open(\"auth.log\") as f:     # with : voir la leçon Fichiers et erreurs\n    for line in f:\n        if not line.strip():\n            continue      # sauter les lignes vides\n        if \"CRITICAL\" in line:\n            print(line)\n            break         # s'arrêter à la première entrée critique\n\ndef add_tag(tag, tags=None):   # pas tags=[]\n    tags = [] if tags is None else tags\n    tags.append(tag)\n    return tags",
        "explanation": "Avec `tags=[]`, chaque appel ajouterait à la même liste partagée.",
        "title": "break, continue et le piège de la valeur par défaut mutable"
      }
    ],
    "further_reading": [
      {
        "title": "Outils de contrôle de flux — Le tutoriel Python",
        "url": "https://docs.python.org/3/tutorial/controlflow.html"
      }
    ],
    "learn": [
      {
        "body": [
          "Python délimite les blocs par l'indentation, pas par des accolades. La PEP 8 recommande 4 espaces par niveau ; mélanger tabulations et espaces provoque des erreurs. Le mot-clé « else if » s'écrit `elif`.",
          "Les conditions n'ont pas à être des booléens. Les valeurs falsy sont `False`, `None`, `0`, `\"\"` et les collections vides ; tout le reste est truthy. C'est pourquoi `if items:` est la façon idiomatique de vérifier qu'une liste n'est pas vide.",
          "Utilisez `==` pour comparer les valeurs et `is` pour comparer l'identité. En pratique, `is` ne sert que pour les singletons : écrivez `if result is None:`."
        ],
        "heading": "Décisions : if, elif, else et valeurs truthy"
      },
      {
        "body": [
          "Une boucle `for` parcourt n'importe quel itérable : une liste, une chaîne, un fichier, un dictionnaire. `range(3)` produit `0, 1, 2` : il commence à 0 et s'arrête avant la valeur de fin. Une boucle `while` se répète tant que sa condition reste vraie.",
          "`break` quitte immédiatement la boucle la plus interne, `continue` saute le reste du passage en cours et passe au suivant, et `pass` ne fait rien : c'est un bouche-trou là où la syntaxe exige une instruction."
        ],
        "heading": "Boucles"
      },
      {
        "body": [
          "Définissez une fonction avec `def name(parameters):` et un corps indenté. `return` renvoie une valeur ; une fonction sans `return` renvoie `None`.",
          "Les paramètres peuvent avoir des valeurs par défaut : `def greet(name=\"world\"):`. N'utilisez jamais une valeur par défaut mutable comme `[]` ou `{}` : elle est créée une seule fois, à la définition de la fonction, et partagée par tous les appels. Utilisez `None` et créez la liste dans la fonction à la place."
        ],
        "heading": "Fonctions"
      },
      {
        "body": [
          "Le bug de boucle le plus fréquent est celle qui ne se termine jamais. Une boucle `while` se répète tant que sa condition reste vraie : le corps doit donc progresser vers le moment où elle devient fausse — incrémenter le compteur, consommer l'élément suivant ou sortir avec `break`. Si un script semble bloqué, vérifiez d'abord si la variable de boucle change vraiment.",
          "Les erreurs de décalage d'un cran (off-by-one) sont le deuxième classique. `range(5)` produit `0, 1, 2, 3, 4` — cinq valeurs, mais la dernière est 4, pas 5. Quand il vous faut chaque élément, parcourez la liste directement (`for line in lines:`) au lieu d'indexer avec `range(len(lines))` ; c'est plus court et il n'y a pas d'indice à se tromper.",
          "Ne modifiez pas une liste pendant que vous la parcourez : retirer des éléments décale le reste, et la boucle saute l'élément suivant. Construisez une nouvelle liste avec les éléments à garder, ou parcourez une copie (`for item in items[:]:`). Et souvenez-vous : `=` affecte, `==` compare — écrire `if x = 5:` est une `SyntaxError` en Python, ce qui échoue au moins bruyamment au lieu de faire silencieusement la mauvaise chose."
        ],
        "heading": "Erreurs fréquentes : boucles et conditions"
      }
    ],
    "overview": [
      "Les programmes deviennent utiles quand ils prennent des décisions et répètent un travail. Le contrôle de flux, c'est la façon dont un script décide quoi faire de chaque ligne de journal, réessaie une requête échouée ou s'arrête quand il trouve ce qu'il cherchait.",
      "Cette leçon couvre `if`/`elif`/`else`, la notion de valeur « truthy », les boucles `for` et `while` avec `range`, `break`, `continue` et `pass`, et la façon d'empaqueter la logique dans des fonctions réutilisables."
    ]
  },
  "py-collections": {
    "cheatSheet": [
      [
        "list",
        "Ordonnée, mutable : append, insert, remove"
      ],
      [
        "tuple",
        "Ordonné, immuable, hachable (peut être une clé de dict)"
      ],
      [
        "set",
        "Éléments uniques, appartenance en O(1)"
      ],
      [
        "dict",
        "Clé → valeur, ordre d'insertion conservé (3.7+)"
      ],
      [
        "d.get(k, default)",
        "Pas de KeyError pour les clés absentes"
      ],
      [
        "a[1:3]",
        "Tranche : début inclus, fin exclue"
      ],
      [
        "[f(x) for x in xs]",
        "Compréhension de liste"
      ],
      [
        ".items() / enumerate()",
        "Paires (clé, valeur) / paires (indice, élément)"
      ]
    ],
    "examples": [
      {
        "code": "hits = {}\nfor ip in [\"10.0.0.5\", \"10.0.0.9\", \"10.0.0.5\"]:\n    hits[ip] = hits.get(ip, 0) + 1\n\nfor ip, count in hits.items():\n    print(ip, count)      # 10.0.0.5 2, puis 10.0.0.9 1",
        "explanation": "`get` avec une valeur par défaut évite une KeyError à la première apparition de chaque IP.",
        "title": "Compter les requêtes par IP avec un dict"
      },
      {
        "code": "blocked = {\"evil.example\", \"phish.example\"}   # littéral set\nrequests = [\"docs.python.org\", \"phish.example\"]\nflagged = [r for r in requests if r in blocked]\nprint(flagged)   # ['phish.example']",
        "explanation": "Tester l'appartenance dans un set reste rapide même avec des millions d'entrées.",
        "title": "Appartenance rapide avec un set"
      }
    ],
    "further_reading": [
      {
        "title": "Structures de données — Le tutoriel Python",
        "url": "https://docs.python.org/3/tutorial/datastructures.html"
      }
    ],
    "learn": [
      {
        "body": [
          "Une `list` est ordonnée et mutable : utilisez-la pour les séquences auxquelles vous ajoutez des éléments et que vous modifiez. Un `tuple` est ordonné mais immuable : utilisez-le pour les enregistrements fixes comme `(host, port)`. Comme les tuples ne peuvent pas changer, ils sont hachables et peuvent servir de clés de dictionnaire.",
          "Un `set` ne contient que des éléments uniques ; ajouter un doublon ne fait rien, et les tests d'appartenance (`x in s`) sont en O(1) en moyenne. Un `dict` associe des clés à des valeurs et conserve l'ordre d'insertion depuis Python 3.7.",
          "Les clés d'un dictionnaire doivent être hachables, et c'est pourquoi une liste ne peut pas être une clé : elle pourrait changer après avoir été stockée. Convertissez-la d'abord en tuple."
        ],
        "heading": "Quatre collections, quatre rôles"
      },
      {
        "body": [
          "`my_list.append(x)` ajoute un élément à la fin ; `extend` ajoute chaque élément d'un autre itérable. `d[\"k\"]` lève `KeyError` si la clé est absente, alors que `d.get(\"k\", 0)` renvoie la valeur par défaut à la place.",
          "Les tranches prennent un intervalle : `nums[1:3]` inclut l'indice 1 et exclut l'indice 3, donc `[10, 20, 30, 40][1:3]` vaut `[20, 30]`. `nums[::-1]` inverse une liste."
        ],
        "heading": "Travailler avec les listes et les dicts"
      },
      {
        "body": [
          "Une compréhension de liste construit une liste à partir d'une boucle en une seule expression : `[x * 2 for x in range(3)]` vaut `[0, 2, 4]`. Ajoutez un filtre avec `if` : `[ip for ip in ips if ip.startswith(\"10.\")]`. Les compréhensions de dict et de set utilisent `{}`.",
          "Parcourez ensemble les clés et les valeurs d'un dict avec `for k, v in d.items():`. Quand il vous faut aussi la position, utilisez `for i, item in enumerate(items):` au lieu de `range(len(items))`."
        ],
        "heading": "Compréhensions et boucles idiomatiques"
      }
    ],
    "overview": [
      "Les vraies données viennent en groupes : une liste d'adresses IP, une correspondance entre noms d'utilisateurs et rôles, un ensemble de domaines bloqués. Choisir la bonne collection rend le code plus simple et souvent beaucoup plus rapide.",
      "Cette leçon compare les quatre collections intégrées (`list`, `tuple`, `set`, `dict`), puis couvre les tranches (slices), les compréhensions et les aides de boucle `enumerate` et `.items()`."
    ]
  },
  "py-files-errors": {
    "cheatSheet": [
      [
        "with open(...) as f",
        "Le fichier se ferme automatiquement, même en cas d'erreur"
      ],
      [
        "FileNotFoundError",
        "Levée à l'ouverture d'un fichier absent"
      ],
      [
        "finally",
        "S'exécute toujours : code de nettoyage"
      ],
      [
        "except: nu",
        "À éviter : masque toutes les erreurs, même Ctrl+C"
      ],
      [
        "raise ValueError(\"...\")",
        "Signaler une erreur depuis votre propre code"
      ],
      [
        "__name__ == \"__main__\"",
        "Ne s'exécute que lors d'un lancement direct"
      ],
      [
        "venv + requirements.txt",
        "Dépendances isolées et reproductibles"
      ],
      [
        "pickle sur données non fiables",
        "Peut exécuter du code ; utilisez JSON à la place"
      ]
    ],
    "examples": [
      {
        "code": "import json\nfrom pathlib import Path\n\ndef load_config(path=\"config.json\"):\n    try:\n        with open(Path(path)) as f:\n            return json.load(f)\n    except FileNotFoundError:\n        return {\"retries\": 3}          # valeur par défaut sensée\n    except json.JSONDecodeError as e:\n        raise ValueError(f\"Bad config: {e}\") from e\n\nif __name__ == \"__main__\":\n    print(load_config())",
        "explanation": "Chaque échec attendu est géré spécifiquement ; tout ce qui est inattendu remonte encore comme une erreur.",
        "title": "Lire un fichier de configuration défensivement"
      },
      {
        "code": "python -m venv .venv\nsource .venv/bin/activate        # Windows : .venv\\Scripts\\activate\npip install requests\npip freeze > requirements.txt",
        "explanation": "N'importe qui peut recréer l'environnement plus tard avec `pip install -r requirements.txt`.",
        "title": "Mettre en place un projet isolé"
      }
    ],
    "further_reading": [
      {
        "title": "Entrées et sorties — Le tutoriel Python",
        "url": "https://docs.python.org/3/tutorial/inputoutput.html"
      },
      {
        "title": "Erreurs et exceptions — Le tutoriel Python",
        "url": "https://docs.python.org/3/tutorial/errors.html"
      }
    ],
    "learn": [
      {
        "body": [
          "Ouvrez les fichiers avec `with open(path) as f:`. Le bloc `with` utilise un gestionnaire de contexte qui ferme le fichier automatiquement quand le bloc se termine, même si une erreur survient à l'intérieur.",
          "Le module `pathlib` fournit des chemins orientés objet qui fonctionnent sur tous les systèmes d'exploitation : `Path(\"logs\") / \"app.log\"`, `path.exists()`, `path.read_text()`. Pour les données structurées, le module `json` convertit entre texte JSON et objets Python avec `json.loads` et `json.dumps`."
        ],
        "heading": "Fichiers et gestionnaires de contexte"
      },
      {
        "body": [
          "Les erreurs sont levées sous forme d'exceptions. Ouvrir un fichier absent lève `FileNotFoundError` (une sous-classe de `OSError`) ; les conversions invalides lèvent `ValueError`. Gérez celles que vous attendez avec `try`/`except SpecificError:`.",
          "Évitez un `except:` nu. Il avale toutes les erreurs, y compris `KeyboardInterrupt` quand vous appuyez sur Ctrl+C, et masque les bugs. Un bloc `finally` s'exécute toujours, qu'une exception ait eu lieu ou non : c'est donc l'endroit du nettoyage.",
          "Signalez les problèmes dans votre propre code avec `raise ValueError(\"port must be 1-65535\")`, en choisissant l'exception intégrée la plus spécifique ou votre propre sous-classe."
        ],
        "heading": "Exceptions"
      },
      {
        "body": [
          "Chaque fichier `.py` est un module que vous pouvez importer. Le code sous `if __name__ == \"__main__\":` ne s'exécute que lorsque le fichier est lancé directement, pas quand il est importé : un fichier peut donc être à la fois une bibliothèque réutilisable et un script.",
          "Un environnement virtuel isole les dépendances d'un projet du Python système : `python -m venv .venv`, activez-le, puis `pip install`. Listez les dépendances dans `requirements.txt` et épinglez les versions pour que chaque installation soit reproductible."
        ],
        "heading": "Modules, __main__ et environnements virtuels"
      },
      {
        "body": [
          "`pickle` peut sérialiser presque n'importe quel objet Python, mais `pickle.load` sur des données non fiables peut exécuter du code arbitraire : une vulnérabilité de désérialisation non sécurisée. Pour tout ce qui franchit une frontière de confiance, utilisez JSON."
        ],
        "heading": "Formats de données sûrs"
      }
    ],
    "overview": [
      "L'automatisation vit de fichiers : des journaux à analyser, des rapports à écrire, des configurations à lire. Elle doit aussi survivre au monde réel, où des fichiers disparaissent et où les entrées sont mal formées. Un script qui plante au milieu d'un traitement par lots est pire que pas de script du tout.",
      "Cette leçon couvre la lecture et l'écriture de fichiers en sécurité, la gestion et le déclenchement d'exceptions, l'organisation du code en modules, l'isolation des dépendances avec des environnements virtuels et le choix d'un format de données sûr."
    ]
  },
  "py-oop": {
    "cheatSheet": [
      [
        "self",
        "L'instance sur laquelle la méthode a été appelée"
      ],
      [
        "__init__",
        "Initialise une nouvelle instance"
      ],
      [
        "__repr__ / __str__",
        "Vue développeur / vue conviviale pour l'utilisateur"
      ],
      [
        "class B(A): super()",
        "Hériter et appeler le parent"
      ],
      [
        "@dataclass",
        "Génère __init__, __repr__, __eq__"
      ],
      [
        "@staticmethod / @classmethod",
        "Ni self ni cls / reçoit cls"
      ],
      [
        "yield",
        "Crée un générateur paresseux"
      ],
      [
        "@decorator",
        "Enveloppe une fonction pour ajouter un comportement"
      ],
      [
        "snake_case / CapWords",
        "Fonctions et variables / classes"
      ]
    ],
    "examples": [
      {
        "code": "from dataclasses import dataclass\n\n@dataclass\nclass Host:\n    ip: str\n    port: int = 22\n\n    @classmethod\n    def from_string(cls, text: str) -> \"Host\":\n        ip, port = text.split(\":\")\n        return cls(ip, int(port))\n\nprint(Host.from_string(\"10.0.0.1:2222\"))   # Host(ip='10.0.0.1', port=2222)",
        "explanation": "La dataclass a généré `__init__` et `__repr__` ; la méthode de classe analyse un format d'entrée courant.",
        "title": "Une dataclass avec un constructeur alternatif"
      },
      {
        "code": "import functools, time\n\ndef timed(func):\n    @functools.wraps(func)\n    def wrapper(*args, **kwargs):\n        start = time.perf_counter()\n        try:\n            return func(*args, **kwargs)\n        finally:\n            print(f\"{func.__name__} took {time.perf_counter() - start:.3f}s\")\n    return wrapper\n\ndef errors(path):\n    with open(path) as f:\n        for line in f:\n            if \"ERROR\" in line:\n                yield line.rstrip()\n\n@timed\ndef count_errors(path):\n    return sum(1 for _ in errors(path))",
        "explanation": "Le générateur diffuse les lignes correspondantes ; le décorateur ajoute le chronométrage sans toucher à `count_errors`.",
        "title": "Un générateur et un décorateur"
      }
    ],
    "further_reading": [
      {
        "title": "Classes — Le tutoriel Python",
        "url": "https://docs.python.org/3/tutorial/classes.html"
      }
    ],
    "learn": [
      {
        "body": [
          "Une classe est un plan ; chaque objet créé à partir d'elle est une instance. `__init__` initialise les attributs d'une nouvelle instance, et chaque méthode reçoit l'instance sur laquelle elle a été appelée comme premier paramètre, nommé `self` par convention.",
          "Les méthodes à double tiret bas (méthodes « dunder ») se branchent sur la syntaxe de Python. `__repr__` contrôle l'apparence d'un objet pour les développeurs (dans le shell et les journaux) et doit être sans ambiguïté ; `__str__` est la forme plus conviviale pour les utilisateurs finaux ; `__eq__` définit `==`.",
          "`@dataclass` écrit `__init__`, `__repr__` et `__eq__` pour vous à partir de champs annotés, ce qui est idéal pour les classes qui ne font que contenir des données."
        ],
        "heading": "Classes, self et méthodes dunder"
      },
      {
        "body": [
          "L'héritage permet à une classe de réutiliser et d'étendre une autre : `class Admin(User):` obtient toutes les méthodes de `User`, et `super().__init__(...)` appelle la version du parent. Préférez des hiérarchies petites ; la composition (un objet qui en contient un autre) est souvent plus claire.",
          "`@staticmethod` définit une méthode qui ne prend ni `self` ni `cls`, une simple fonction regroupée avec la classe. `@classmethod` reçoit la classe elle-même comme `cls`, ce qui est pratique pour les constructeurs alternatifs comme `Host.from_string(\"10.0.0.1:22\")`."
        ],
        "heading": "Héritage et types de méthodes"
      },
      {
        "body": [
          "Une fonction génératrice utilise `yield` au lieu de `return`, en produisant les valeurs paresseusement, une à la fois. Elle peut traiter un énorme fichier ou un flux sans fin sans tout charger en mémoire.",
          "Un décorateur est une fonction qui enveloppe une autre fonction pour ajouter un comportement : chronométrage, journalisation, réessais, contrôles d'accès. Écrire `@login_required` au-dessus d'un `def` l'enveloppe sans modifier son corps.",
          "`lambda x: x * 2` crée une petite fonction anonyme à partir d'une seule expression, le plus souvent comme clé de tri : `sorted(users, key=lambda u: u.age)`."
        ],
        "heading": "Générateurs, décorateurs et lambdas"
      },
      {
        "body": [
          "Les annotations de type comme `def f(x: int) -> str:` documentent l'intention et permettent à des outils comme mypy et votre IDE de repérer les bugs tôt. Elles ne sont pas appliquées à l'exécution.",
          "Nommage PEP 8 : `snake_case` pour les fonctions et variables, `CapWords` (PascalCase) pour les classes, `UPPER_CASE` pour les constantes."
        ],
        "heading": "Annotations de type et style"
      }
    ],
    "overview": [
      "Quand les scripts deviennent des outils, il faut modéliser des choses (un hôte, un résultat d'analyse, un utilisateur) et réutiliser des comportements sans copier du code. La programmation orientée objet et quelques fonctionnalités pythoniques rendent le code plus grand lisible et testable.",
      "Cette leçon couvre les classes et `self`, `__init__` et les méthodes dunder, l'héritage, les dataclasses, les méthodes statiques et de classe, les générateurs, les décorateurs, les lambdas, les annotations de type et le nommage PEP 8."
    ]
  },
  "py-automation": {
    "cheatSheet": [
      [
        "requests.get(url, timeout=5)",
        "Appel HTTP ; définissez toujours un timeout"
      ],
      [
        "2xx / 3xx / 4xx / 5xx",
        "Succès / redirection / erreur client / erreur serveur"
      ],
      [
        "subprocess.run([...])",
        "Exécuter une commande ; passer les arguments en liste"
      ],
      [
        "shell=True + entrée utilisateur",
        "Risque d'injection de commandes"
      ],
      [
        "re + r\"...\"",
        "Expressions régulières ; les chaînes brutes gardent les barres inverses"
      ],
      [
        "csv.DictReader",
        "Des lignes en dicts indexés par l'en-tête"
      ],
      [
        "os.environ[\"KEY\"]",
        "Secrets depuis l'environnement, jamais dans le code"
      ],
      [
        "argparse / logging",
        "Options CLI avec --help / diagnostic par niveaux"
      ],
      [
        "paramiko / netmiko",
        "SSH vers les serveurs / les équipements réseau"
      ]
    ],
    "examples": [
      {
        "code": "import os, requests\n\nresp = requests.get(\n    \"https://api.example.com/v1/alerts\",\n    headers={\"Authorization\": f\"Bearer {os.environ['API_KEY']}\"},\n    timeout=5,\n)\nresp.raise_for_status()           # 4xx/5xx -> exception\nfor alert in resp.json()[\"alerts\"]:\n    print(alert[\"id\"], alert[\"severity\"])",
        "explanation": "Pas de clé dans le code, pas de requête sans timeout, pas d'échec silencieux sur un statut d'erreur.",
        "title": "Interroger une API avec un timeout et un secret depuis l'environnement"
      },
      {
        "code": "import argparse, logging, re\n\nIPV4 = re.compile(r\"\\b(?:\\d{1,3}\\.){3}\\d{1,3}\\b\")\n\ndef main():\n    parser = argparse.ArgumentParser(description=\"List unique IPs in a log\")\n    parser.add_argument(\"logfile\")\n    parser.add_argument(\"-v\", \"--verbose\", action=\"store_true\")\n    args = parser.parse_args()\n    logging.basicConfig(level=logging.DEBUG if args.verbose else logging.INFO)\n\n    with open(args.logfile) as f:\n        ips = {ip for line in f for ip in IPV4.findall(line)}\n    logging.info(\"found %d unique IPs\", len(ips))\n    for ip in sorted(ips):\n        print(ip)\n\nif __name__ == \"__main__\":\n    main()",
        "explanation": "Lancez-le avec `python ips.py auth.log -v` ; `python ips.py --help` se documente tout seul.",
        "title": "Un petit outil de journaux avec argparse, regex et logging"
      }
    ],
    "further_reading": [
      {
        "title": "Requests — HTTP pour les humains",
        "url": "https://requests.readthedocs.io/en/stable/"
      },
      {
        "title": "Guide pratique de logging",
        "url": "https://docs.python.org/3/howto/logging.html"
      },
      {
        "title": "argparse — Analyseur d'options de ligne de commande",
        "url": "https://docs.python.org/3/library/argparse.html"
      }
    ],
    "learn": [
      {
        "body": [
          "`requests` est la bibliothèque de facto pour HTTP : `requests.get(url, timeout=5)`, puis `.json()` pour le corps. Définissez toujours un délai d'attente (timeout), sinon un serveur bloqué peut bloquer votre script pour toujours.",
          "Vérifiez le code de statut : 2xx signifie succès, 3xx une redirection, 4xx une erreur du client (requête invalide, non autorisé, introuvable) et 5xx une erreur du serveur. `response.raise_for_status()` transforme les 4xx et 5xx en exceptions.",
          "Les clés d'API n'ont jamais leur place dans le code. Lisez-les depuis une variable d'environnement (`os.environ[\"API_KEY\"]`) ou un gestionnaire de secrets. Une clé committée dans git reste dans l'historique et doit être renouvelée (rotation)."
        ],
        "heading": "Appeler des API"
      },
      {
        "body": [
          "`subprocess.run([\"ping\", \"-c\", \"1\", host], capture_output=True, text=True)` exécute un programme avec ses arguments passés en liste. Chaque élément est un argument, donc rien n'est interprété par un shell.",
          "Passer une chaîne avec `shell=True` et une entrée utilisateur permet l'injection de commandes : un « nom d'hôte » de `8.8.8.8; rm -rf /` devient deux commandes. Utilisez la forme en liste et validez les entrées."
        ],
        "heading": "Exécuter des commandes en sécurité"
      },
      {
        "body": [
          "Le module `re` trouve des motifs : `re.findall(r\"\\d+\\.\\d+\\.\\d+\\.\\d+\", log)` extrait les chaînes de type IPv4 d'un journal. Écrivez les motifs en chaînes brutes (`r\"...\"`) pour que Python n'interprète pas les barres obliques inverses avant que `re` ne les voie.",
          "Le module `csv` gère correctement les guillemets et les virgules dans les champs. `csv.DictReader` donne chaque ligne comme un dictionnaire indexé par l'en-tête, ce qui se lit bien mieux que des indices de colonne numériques."
        ],
        "heading": "Analyser du texte : regex et CSV"
      },
      {
        "body": [
          "`argparse` transforme les valeurs codées en dur en options de ligne de commande et génère `--help` automatiquement. `logging` remplace `print()` pour le diagnostic, avec des niveaux (DEBUG, INFO, WARNING, ERROR) que vous pouvez filtrer et des gestionnaires qui écrivent dans des fichiers.",
          "Pour les serveurs et les équipements réseau, `paramiko` fournit SSH, et `netmiko` s'appuie dessus avec une gestion spécifique aux fournisseurs pour les commutateurs et routeurs."
        ],
        "heading": "Du script à l'outil"
      }
    ],
    "overview": [
      "C'est là que Python se rentabilise : parler à des API web, exécuter des commandes système, extraire des indicateurs de journaux et transformer un script ponctuel en outil que les collègues peuvent utiliser.",
      "Cette leçon couvre HTTP avec `requests`, l'utilisation sûre de `subprocess`, les expressions régulières, l'analyse CSV, la gestion des secrets, l'automatisation SSH, les arguments de ligne de commande et une journalisation correcte."
    ]
  },
  "py-concurrency": {
    "cheatSheet": [
      [
        "GIL",
        "Un seul thread exécute du bytecode Python à la fois (CPython)"
      ],
      [
        "Lié aux E/S",
        "Threads ou asyncio"
      ],
      [
        "Lié au CPU",
        "multiprocessing / ProcessPoolExecutor"
      ],
      [
        "await",
        "Suspendre cette coroutine ; la boucle en exécute d'autres"
      ],
      [
        "Condition de course",
        "Le résultat dépend du timing ; verrous ou pas de partage"
      ],
      [
        "cProfile",
        "Trouver où va le temps avant d'optimiser"
      ],
      [
        "x in set",
        "O(1) en moyenne (une liste est en O(n))"
      ],
      [
        "lru_cache",
        "Mémoïser les appels répétés"
      ],
      [
        "Générateurs / itération de fichier",
        "Traiter les grosses données ligne par ligne"
      ]
    ],
    "examples": [
      {
        "code": "from concurrent.futures import ThreadPoolExecutor\nimport requests\n\ndef status(url):\n    try:\n        return url, requests.head(url, timeout=5).status_code\n    except requests.RequestException as e:\n        return url, type(e).__name__\n\nurls = [\"https://example.com\", \"https://python.org\"]\nwith ThreadPoolExecutor(max_workers=20) as pool:\n    for url, result in pool.map(status, urls):\n        print(url, result)",
        "explanation": "Les travailleurs renvoient les résultats au lieu d'écrire dans un état partagé, donc aucun verrou n'est nécessaire.",
        "title": "Lié aux E/S : vérifier de nombreuses URL avec un pool de threads"
      },
      {
        "code": "from concurrent.futures import ProcessPoolExecutor\nimport hashlib, pathlib\n\ndef sha256(path):\n    h = hashlib.sha256()\n    with open(path, \"rb\") as f:\n        for chunk in iter(lambda: f.read(1 << 20), b\"\"):\n            h.update(chunk)\n    return path.name, h.hexdigest()\n\nif __name__ == \"__main__\":\n    files = list(pathlib.Path(\"evidence\").glob(\"*\"))\n    with ProcessPoolExecutor() as pool:\n        for name, digest in pool.map(sha256, files):\n            print(digest, name)",
        "explanation": "La garde `__main__` est requise pour les pools de processus sous Windows et macOS.",
        "title": "Lié au CPU : hacher des fichiers sur chaque cœur"
      }
    ],
    "further_reading": [
      {
        "title": "concurrent.futures — Lancer des tâches parallèles",
        "url": "https://docs.python.org/3/library/concurrent.futures.html"
      },
      {
        "title": "threading — Parallélisme basé sur les threads",
        "url": "https://docs.python.org/3/library/threading.html"
      }
    ],
    "learn": [
      {
        "body": [
          "CPython possède un Global Interpreter Lock (GIL) : un seul thread exécute du bytecode Python à la fois. CPython 3.13 et les versions ultérieures proposent aussi une version expérimentale « free-threaded » sans GIL, mais la version par défaut l'a toujours.",
          "Le travail lié aux E/S (requêtes réseau, lectures disque, appels à une base de données) passe l'essentiel de son temps à attendre, et les threads libèrent le GIL pendant l'attente. Les threads ou `asyncio` l'accélèrent donc bien.",
          "Le travail lié au CPU (hachage, compression, calcul intensif) est limité par le GIL : utilisez `multiprocessing` ou `ProcessPoolExecutor` ; des processus séparés ont chacun leur interpréteur et leur GIL, donc ils utilisent plusieurs cœurs."
        ],
        "heading": "Le GIL et les deux types de travail"
      },
      {
        "body": [
          "`concurrent.futures.ThreadPoolExecutor` fournit un pool de threads de travail avec une API simple `submit`/`map` ; `ProcessPoolExecutor` offre la même API avec des processus. Commencez par ceux-ci avant de passer aux modules de plus bas niveau.",
          "`asyncio` exécute de nombreuses tâches sur un seul thread avec une boucle d'événements. Dans un `async def`, `await` suspend cette coroutine jusqu'à la fin de l'opération attendue, et la boucle exécute d'autres tâches pendant ce temps. Cela monte à des milliers de connexions simultanées, mais chaque bibliothèque du chemin doit être compatible avec l'asynchrone."
        ],
        "heading": "Threads, processus et asyncio en pratique"
      },
      {
        "body": [
          "Une condition de course survient quand le résultat dépend du moment imprévisible d'accès concurrents à un état partagé, par exemple deux threads qui lisent tous deux un compteur, ajoutent un et le réécrivent. Protégez l'état partagé avec un `threading.Lock`, ou mieux, évitez le partage : faites renvoyer les résultats par les travailleurs et combinez-les à la fin."
        ],
        "heading": "Conditions de course"
      },
      {
        "body": [
          "Profilez avant de changer quoi que ce soit : `python -m cProfile -s cumtime script.py` montre où va réellement le temps. La correction est souvent une structure de données, pas la concurrence. `x in my_set` est en O(1) en moyenne alors que `x in my_list` est en O(n) : convertir une liste en set peut transformer des minutes en millisecondes.",
          "`functools.lru_cache` mémoïse les résultats d'une fonction pure pour des arguments répétés. Pour les grosses entrées, traitez en flux avec des générateurs : itérer sur un objet fichier le lit ligne par ligne, donc un journal de 10 Go n'a jamais à tenir en mémoire."
        ],
        "heading": "Mesurer, puis optimiser"
      }
    ],
    "overview": [
      "Scanner un /16, récupérer des données de 500 API ou hacher une image de disque se heurtent tous au même mur : faire les choses une à la fois est lent. La concurrence aide, mais seulement si vous choisissez le bon outil pour le type de travail.",
      "Cette leçon explique le GIL, quand utiliser les threads, les processus ou asyncio, comment surviennent les conditions de course (race conditions), et comment mesurer et corriger les performances avec le profilage, les bonnes structures de données, la mise en cache et le traitement en flux."
    ]
  },
  "py-testing-packaging": {
    "cheatSheet": [
      [
        "pytest",
        "assert ordinaire, fixtures, parametrize"
      ],
      [
        "Fixture",
        "Préparation injectée ; yield pour le nettoyage"
      ],
      [
        "mock.patch",
        "Remplacer une vraie dépendance par un faux"
      ],
      [
        "Couverture",
        "Ce qui s'est exécuté, pas si c'est correct"
      ],
      [
        "pyproject.toml",
        "Métadonnées de paquet modernes (PEP 621)"
      ],
      [
        "Fichier de verrouillage",
        "Versions exactes épinglées pour des installations reproductibles"
      ],
      [
        "pip-audit",
        "Dépendances connues comme vulnérables"
      ],
      [
        "Typosquatting",
        "Noms de paquets malveillants qui ressemblent aux vrais"
      ],
      [
        "Bandit",
        "SAST Python : eval, shell=True, secrets"
      ],
      [
        "eval(user_input)",
        "Exécution de code arbitraire ; utilisez ast.literal_eval"
      ]
    ],
    "examples": [
      {
        "code": "# test_scanner.py\nimport pytest\nfrom unittest.mock import patch\nfrom scanner import is_valid_port, fetch_banner\n\n@pytest.mark.parametrize(\"port,ok\", [(22, True), (0, False), (70000, False)])\ndef test_is_valid_port(port, ok):\n    assert is_valid_port(port) is ok\n\n@pytest.fixture\ndef fake_socket():\n    with patch(\"scanner.socket.create_connection\") as conn:\n        conn.return_value.recv.return_value = b\"SSH-2.0-OpenSSH_9.6\"\n        yield conn\n\ndef test_fetch_banner(fake_socket):\n    assert fetch_banner(\"10.0.0.1\", 22).startswith(\"SSH-2.0\")",
        "explanation": "Suppose que `fetch_banner` appelle `socket.create_connection(...)` puis `.recv()`. Aucun vrai trafic réseau : la fixture remplace l'appel socket, et le nettoyage a lieu après le `yield`.",
        "title": "Fixtures, parametrize et mocking"
      },
      {
        "code": "pytest --cov=scanner --cov-report=term-missing\npip-audit\nbandit -r scanner/",
        "explanation": "Lancez les trois à chaque pull request : tests avec couverture, dépendances connues comme vulnérables, motifs de code non sécurisés.",
        "title": "Porte qualité pour la CI"
      }
    ],
    "further_reading": [
      {
        "title": "Documentation pytest",
        "url": "https://docs.pytest.org/en/stable/"
      },
      {
        "title": "Empaqueter des projets Python — Guide de l'utilisateur de l'empaquetage Python",
        "url": "https://packaging.python.org/en/latest/tutorials/packaging-projects/"
      }
    ],
    "learn": [
      {
        "body": [
          "pytest est le framework de test Python le plus utilisé. Les tests sont de simples fonctions nommées `test_*` qui utilisent des `assert` ordinaires, et pytest explique exactement ce qui différait quand l'un échoue. `@pytest.mark.parametrize` exécute un test sur de nombreuses entrées.",
          "Une fixture est du code de préparation réutilisable que pytest injecte dans tout test qui la nomme comme paramètre. Une fixture peut `yield` sa valeur et exécuter du code de nettoyage après la fin du test.",
          "Le mocking remplace une vraie dépendance par un faux contrôlable. `unittest.mock.patch` empêche les tests d'appeler de vraies API, bases de données ou horloges, ce qui les garde rapides et reproductibles."
        ],
        "heading": "Tester avec pytest"
      },
      {
        "body": [
          "La couverture mesure quelles lignes ou branches vos tests ont exécutées. Une couverture élevée ne prouve pas que le code est correct, car un test peut exécuter une ligne sans vérifier son résultat, mais une couverture faible montre clairement les angles morts."
        ],
        "heading": "Couverture"
      },
      {
        "body": [
          "`pyproject.toml` est le fichier standard moderne pour les métadonnées de paquet et la configuration de build (PEP 517, 518 et 621), remplaçant la plupart des usages de `setup.py`.",
          "Un fichier de verrouillage épingle la version exacte de chaque dépendance, y compris les indirectes, donc les installations sont reproductibles et une nouvelle version compromise ne peut pas s'y glisser sans être remarquée. Des outils comme uv, poetry et pip-tools les génèrent."
        ],
        "heading": "Empaquetage et installations reproductibles"
      },
      {
        "body": [
          "`pip-audit` vérifie les paquets installés par rapport à la Python Packaging Advisory Database des vulnérabilités connues. Le typosquatting est une attaque de chaîne d'approvisionnement où des paquets malveillants utilisent des noms proches des paquets populaires (`reqeusts` au lieu de `requests`) : vérifiez donc les noms et les éditeurs.",
          "Bandit est un linter de sécurité statique (SAST) pour Python. Il signale les motifs non sécurisés comme `eval`, `shell=True` et les secrets codés en dur ; lancez-le en CI. N'appelez jamais `eval()` sur une entrée utilisateur : il exécute du code arbitraire. Utilisez `ast.literal_eval` pour analyser les littéraux Python en sécurité."
        ],
        "heading": "Contrôles de sécurité"
      }
    ],
    "overview": [
      "Un outil sur lequel d'autres comptent a besoin de tests qui prouvent qu'il fonctionne, d'une façon propre de l'installer et de dépendances auxquelles vous pouvez faire confiance. Les attaques de chaîne d'approvisionnement contre PyPI sont réelles, et un outil de sécurité non testé échoue exactement quand ça compte.",
      "Cette leçon couvre pytest, les fixtures et le mocking, la couverture, l'empaquetage moderne avec `pyproject.toml` et les fichiers de verrouillage (lock files), et les contrôles de sécurité que chaque projet Python devrait exécuter."
    ]
  },
  "py-security-tools": {
    "cheatSheet": [
      [
        "socket.create_connection",
        "Connexion TCP avec délai d'attente : contrôle de port"
      ],
      [
        "hashlib.sha256",
        "Intégrité des fichiers et des preuves"
      ],
      [
        "bcrypt / scrypt / Argon2",
        "Stockage des mots de passe (lent, salé)"
      ],
      [
        "secrets",
        "Jetons et mots de passe (jamais random)"
      ],
      [
        "cryptography (Fernet)",
        "Chiffrement symétrique authentifié"
      ],
      [
        "hmac.compare_digest",
        "Comparaison de secrets à temps constant"
      ],
      [
        "Scapy",
        "Fabriquer et capturer des paquets (réseaux autorisés uniquement)"
      ],
      [
        "pandas",
        "read_csv, groupby : synthèses rapides de journaux"
      ],
      [
        "execute(sql, (value,))",
        "Requête paramétrée : arrête l'injection SQL"
      ]
    ],
    "examples": [
      {
        "code": "import socket\n\ndef is_open(host, port, timeout=2.0):\n    try:\n        with socket.create_connection((host, port), timeout=timeout):\n            return True\n    except OSError:\n        return False\n\n# Uniquement sur des hôtes que vous êtes autorisé à tester\nfor port in (22, 80, 443):\n    print(port, is_open(\"127.0.0.1\", port))",
        "explanation": "Un délai d'attente le garde rapide, et le bloc `with` ferme chaque connexion immédiatement.",
        "title": "Un contrôle de port minimal et poli"
      },
      {
        "code": "import hmac, secrets, sqlite3\n\ntoken = secrets.token_urlsafe(32)            # pas random.random()\n\ndef token_ok(supplied: str) -> bool:\n    return hmac.compare_digest(supplied, token)\n\ndb = sqlite3.connect(\"users.db\")\nname = input(\"user: \")\nrows = db.execute(\"SELECT id, role FROM users WHERE name = ?\", (name,)).fetchall()",
        "explanation": "Aléatoire sécurisé, comparaison à temps constant et requête paramétrée : trois des corrections les plus fréquentes dans les revues de code réelles.",
        "title": "Jetons, contrôles à temps constant et SQL sûr"
      }
    ],
    "further_reading": [
      {
        "title": "secrets — Générer des nombres aléatoires sécurisés",
        "url": "https://docs.python.org/3/library/secrets.html"
      },
      {
        "title": "sqlite3 — Interface DB-API 2.0 pour les bases SQLite",
        "url": "https://docs.python.org/3/library/sqlite3.html"
      }
    ],
    "learn": [
      {
        "body": [
          "Le module `socket` ouvre des connexions TCP et UDP brutes. Si `socket.create_connection((host, port), timeout=2)` réussit, le port est ouvert : c'est la base d'un simple contrôle de port. Scapy fabrique et capture des paquets arbitraires pour un travail plus approfondi sur les protocoles.",
          "`hashlib` calcule des empreintes : `hashlib.sha256(data).hexdigest()` produit l'empreinte que vous comparez à celle publiée par l'éditeur pour vérifier un téléchargement ou préserver l'intégrité d'une preuve."
        ],
        "heading": "Réseau et intégrité"
      },
      {
        "body": [
          "Ne stockez jamais les mots de passe avec un hachage rapide comme SHA-256 seul : les attaquants peuvent essayer des milliards de propositions par seconde. Utilisez un algorithme lent et salé conçu pour les mots de passe : bcrypt, scrypt ou Argon2.",
          "Générez les jetons, clés d'API et mots de passe avec le module `secrets`. Le module `random` est prévisible et ne doit jamais servir pour des valeurs de sécurité.",
          "Pour le chiffrement, utilisez la bibliothèque `cryptography`. Sa recette Fernet offre un chiffrement symétrique authentifié avec des réglages par défaut sensés, sans que vous ayez à assembler les primitives vous-même.",
          "Pour comparer des secrets comme des jetons ou des HMAC, utilisez `hmac.compare_digest(a, b)`. Un `==` ordinaire s'arrête au premier caractère différent, et cette différence de temps peut divulguer le secret octet par octet."
        ],
        "heading": "Mots de passe, jetons et chiffrement"
      },
      {
        "body": [
          "pandas est la bibliothèque de référence pour l'analyse tabulaire : `pd.read_csv(\"auth.csv\")`, puis `groupby` et `value_counts` résument des milliers de lignes de journaux en une ou deux lignes de code.",
          "Prévenez les injections SQL avec des requêtes paramétrées : `cursor.execute(\"SELECT * FROM users WHERE name = ?\", (name,))`. Le pilote envoie la valeur séparément du SQL, si bien que l'entrée ne peut jamais modifier la requête. Ne construisez jamais de SQL avec des f-strings ou par concaténation."
        ],
        "heading": "Données et bases de données"
      },
      {
        "body": [
          "Scanner ou sonder des systèmes que vous ne possédez pas ou que vous n'avez pas l'autorisation écrite de tester peut être illégal, et cela viole les codes d'éthique professionnels comme celui de l'ISC2. Obtenez un périmètre écrit avant d'exécuter ces outils sur autre chose que votre propre laboratoire."
        ],
        "heading": "L'autorisation d'abord"
      }
    ],
    "overview": [
      "Les équipes de sécurité créent sans cesse de petits outils : un vérificateur de ports, un contrôleur d'empreintes, un synthétiseur de journaux. La bibliothèque standard de Python couvre l'essentiel, et quelques bibliothèques bien connues comblent les lacunes, à condition d'utiliser correctement les parties sensibles pour la sécurité.",
      "Cette leçon couvre les sockets, le hachage et le stockage des mots de passe, l'aléatoire sécurisé, la bibliothèque cryptography, la comparaison à temps constant, la fabrication de paquets, pandas pour l'analyse de journaux, la prévention des injections SQL et l'éthique des tests."
    ]
  }
};
