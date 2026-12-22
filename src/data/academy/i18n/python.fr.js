// Traduction fr-FR (français de France, registre « vous ») des decks
// Python py-flow … py-security-tools (8 decks, 85 cartes,
// 7 puzzles) — tranches cartes des 2026-12-19/20, qui accompagnent
// les 9 leçons Python traduites (py-basics, deck gratuit, était déjà
// traduit dans free-decks.fr.js ; le parcours est complet).
// SOURCE D'AUTEUR UNIQUEMENT : lue par scripts/export-content.mjs via
// cardsI18n.js ; ne jamais importer depuis le code de l'application
// (les réponses premium ne doivent pas entrer dans le bundle public).
// Règle de l'UUID partagé : chaque traduction recouvre l'UUID anglais
// de la même carte/puzzle (la progression est clé par UUID), jamais un
// nouvel UUID ni un rev augmenté. Commandes, code et acronymes
// restent en anglais (docs/LOCALIZATION-GLOSSARY.md) ; les options
// code courtes portent une glose traduite pour l'équilibre de
// longueur : la bonne réponse n'est jamais la plus longue et la plus
// courte fait au moins 80 % de la plus longue. Titres/résumés repris
// de la tranche catalogue.
// Authoring source only — exporter-read; shared-UUID overlays, see cardsI18n.js.
export default {
  "py-flow": {
    "title": "Contrôle de flux et fonctions",
    "summary": "if/elif/else, boucles et définition de fonctions.",
    "cards": {
      "017a5e42-1311-4108-b84b-b0e09828c387": {
        "a": "`None`, la valeur qui signifie « rien ici »",
        "q": "Que renvoie une fonction sans instruction return ?",
        "wrong": [
          "`0`, le nombre zéro, comme en langage C ancien",
          "`False`, la valeur booléenne fausse par défaut",
          "Une chaîne vide, `''`, sans aucun caractère dedans"
        ],
        "x": "Chaque fonction Python renvoie quelque chose ; par défaut, c'est None."
      },
      "0af8118d-9a89-4cf7-a12d-56c754f5994b": {
        "a": "`def`, suivi du nom et de ses paramètres",
        "q": "Quel mot-clé définit une fonction ?",
        "wrong": [
          "`function`, comme en JavaScript ou en PHP moderne",
          "`fn`, la forme courte des fonctions en Rust",
          "`func`, la forme utilisée en Go et en Swift"
        ],
        "x": "def name(params): suivi d'un corps indenté."
      },
      "26a9d82e-31a0-4502-91c9-f9db91220172": {
        "a": "La valeur utilisée si l'appelant omet l'argument",
        "q": "Qu'est-ce qu'une valeur de paramètre par défaut ?",
        "wrong": [
          "Une variable globale que chaque appel partage toujours",
          "Le premier argument passé à la fonction appelée",
          "Une annotation de type pour le paramètre concerné"
        ],
        "x": "def greet(name=\"world\"). N'utilisez jamais une valeur par défaut mutable comme [] ou {}."
      },
      "33f20498-f6cc-410b-9a2e-a5e24bb48906": {
        "a": "`elif`, la forme contractée propre à Python",
        "q": "Quel mot-clé ouvre une branche « else if » en Python ?",
        "wrong": [
          "`elseif`, la forme utilisée dans d'autres langages",
          "`else if`, écrit en deux mots séparés ici",
          "`orif`, une contraction que Python ignore"
        ],
        "x": "Python utilise elif, pas « else if » ni « elseif »."
      },
      "552ba506-1609-48e5-8ba3-2b8d2e88638a": {
        "a": "`==` compare les valeurs, `is` l'identité",
        "q": "Que compare `==`, par rapport à `is` ?",
        "wrong": [
          "Ils sont identiques et interchangeables partout",
          "`is` compare les valeurs, `==` compare l'identité",
          "`==` ne fonctionne que pour les nombres entiers"
        ],
        "x": "N'utilisez `is` que pour les singletons comme None : `if x is None`."
      },
      "8ad9c695-6de1-4900-966c-f3ace8239911": {
        "a": "0, 1, 2 — trois valeurs en commençant à zéro",
        "q": "Que produit `range(3)` ?",
        "wrong": [
          "1, 2, 3 — trois valeurs en commençant à un",
          "0, 1, 2, 3 — quatre valeurs, fin incluse aussi",
          "3 — une seule valeur, celle de la borne finale"
        ],
        "x": "range(stop) commence à 0 et exclut la valeur de fin."
      },
      "8cb00c21-a969-465c-8f21-4812079523b8": {
        "a": "Rien : c'est un bouche-trou sans aucun effet",
        "q": "Que fait l'instruction `pass` ?",
        "wrong": [
          "Elle saute le reste de la boucle en cours",
          "Elle quitte la fonction et rend la main",
          "Elle lève une erreur dès qu'elle est exécutée"
        ],
        "x": "Utilisez pass là où la syntaxe exige une instruction mais que vous n'avez pas encore de code."
      },
      "99892165-278f-4854-9656-5717ec09a75d": {
        "a": "`break`, qui sort de la boucle la plus interne",
        "q": "Quel mot-clé quitte une boucle immédiatement ?",
        "wrong": [
          "`continue`, qui saute simplement au tour suivant",
          "`exit`, qui termine tout le programme en cours (dans un usage courant)",
          "`return`, qui quitte la fonction tout entière"
        ],
        "x": "break quitte la boucle la plus interne ; continue passe à l'itération suivante."
      },
      "a1b6ff2b-bb79-4f4c-9669-7062e580efd7": {
        "a": "Par l'indentation, quatre espaces par niveau",
        "q": "En Python, comment les blocs de code sont-ils délimités ?",
        "wrong": [
          "Par des accolades, comme en C, Java ou JavaScript",
          "Par les mots-clés begin et end",
          "Par des points-virgules à la fin de chaque ligne"
        ],
        "x": "La PEP 8 recommande 4 espaces par niveau. Mélanger tabulations et espaces provoque des erreurs."
      },
      "b542abc5-c4c2-42c5-ad9b-ffd66a454231": {
        "a": "`continue`, qui saute la fin du tour en cours (pour ce réseau)",
        "q": "Quel mot-clé passe à l'itération suivante de la boucle ?",
        "wrong": [
          "`break`, qui quitte la boucle entièrement, tout de suite (selon la définition courante)",
          "`pass`, qui ne fait rien et laisse le tour continuer",
          "`next`, un mot-clé qui n'existe pas en Python"
        ],
        "x": "Le reste du corps de la boucle est sauté pour ce passage seulement."
      },
      "cfd3601e-be91-4243-afc5-d55ea5db2ca6": {
        "a": "False, None, 0, \"\" et les collections vides",
        "q": "Quelles valeurs sont « falsy » en Python ?",
        "wrong": [
          "Seulement False, la valeur booléenne fausse seule",
          "False et None, et absolument rien d'autre du tout",
          "Tout nombre négatif, quel qu'il soit, sans exception"
        ],
        "x": "Tout le reste est truthy, donc `if items:` vérifie une liste non vide."
      }
    },
    "puzzles": {
      "5add7f62-963a-420a-aa8b-0b0661ac52ca": {
        "prompt": "Combien de fois la boucle `for i in range(2, 10, 3):` tourne-t-elle ?",
        "x": "range(start, stop, step) produit 2, 5, 8. La valeur suivante, 11, dépasse la borne."
      },
      "5f5fac8f-51a9-491f-82c6-3c75c15a4068": {
        "items": [
          "for i in range(5):",
          "    if i % 2 == 0:",
          "        print(i)"
        ],
        "prompt": "Arrangez les lignes pour que le programme affiche les nombres pairs de 0 à 4.",
        "x": "La boucle vient d'abord, la condition est indentée dedans, et print est indenté dans la condition. L'indentation définit les blocs."
      }
    }
  },
  "py-collections": {
    "title": "Listes, dictionnaires, ensembles et tuples",
    "summary": "Structures de données essentielles et quand utiliser chacune.",
    "cards": {
      "05a6f567-6a6b-4b27-9834-b27fd1f5d55c": {
        "a": "`my_list.append(x)`, ajoute un élément à la fin (dans un usage courant)",
        "q": "Comment ajouter un élément à la fin d'une liste ?",
        "wrong": [
          "`my_list.add(x)`, la méthode des sets en Python",
          "`my_list.push(x)`, la méthode des tableaux JavaScript",
          "`my_list.insert(x)`, sans position précisée ici"
        ],
        "x": "append ajoute un élément ; extend ajoute chaque élément d'un autre itérable."
      },
      "08d70436-9727-48a8-a058-4cc490fcd390": {
        "a": "Renvoie d[\"k\"], ou 0 si « k » est absente",
        "q": "Que fait `d.get(\"k\", 0)` ?",
        "wrong": [
          "Met d[\"k\"] à 0, en ajoutant la clé si elle manque",
          "Supprime la clé « k » du dictionnaire concerné",
          "Lève KeyError dès que la clé est introuvable"
        ],
        "x": "get() évite une KeyError, contrairement à d[\"k\"]."
      },
      "1ece34a6-26f5-4391-a8bf-c19f30bafe56": {
        "a": "Des paires (indice, élément) à chaque tour",
        "q": "Que donne `enumerate(items)` dans une boucle ?",
        "wrong": [
          "Seulement les indices, sans les éléments eux-mêmes",
          "Les éléments triés, dans l'ordre croissant complet",
          "Une liste inversée, du dernier élément au premier"
        ],
        "x": "Utilisez-le au lieu de range(len(items))."
      },
      "2628e107-22f9-464b-9c71-f8cf4b51791b": {
        "a": "[0, 2, 4], chaque valeur doublée une fois",
        "q": "Que produit `[x * 2 for x in range(3)]` ?",
        "wrong": [
          "[2, 4, 6], en commençant à un au lieu de zéro",
          "[0, 1, 2], les valeurs de range sans les doubler",
          "[0, 2, 4, 6], avec la borne finale incluse aussi"
        ],
        "x": "Une compréhension de liste construit une liste à partir d'une expression et d'une boucle."
      },
      "41152b26-4eee-4a26-a64c-9734c1c901eb": {
        "a": "`for k, v in d.items():`, par paires clé-valeur",
        "q": "Comment parcourir à la fois les clés et les valeurs d'un dict ?",
        "wrong": [
          "`for k, v in d:`, directement sur le dictionnaire",
          "`for k, v in d.pairs():`, une méthode imaginaire",
          "`for k, v in enumerate(d):`, avec les indices"
        ],
        "x": "items() produit des paires (clé, valeur) ; keys() et values() donnent un seul côté."
      },
      "661871cf-0f30-453d-b093-ca3bd620077b": {
        "a": "`list`, la liste ordonnée et modifiable",
        "q": "Quelle collection est ordonnée et mutable ?",
        "wrong": [
          "`tuple`, ordonné mais figé après sa création",
          "`set`, sans ordre et sans aucun doublon possible",
          "`frozenset`, la version figée et hachable du set"
        ],
        "x": "Les listes gardent l'ordre d'insertion et acceptent append, insert et remove."
      },
      "6ef30723-dc79-47bb-bb57-c461e76c107a": {
        "a": "[20, 30], les éléments aux indices 1 et 2, dans ce service",
        "q": "Que renvoie `nums[1:3]` pour nums = [10, 20, 30, 40] ?",
        "wrong": [
          "[10, 20, 30], les trois premiers éléments",
          "[20, 30, 40], de l'indice 1 jusqu'à la fin",
          "[10, 20], les deux premiers éléments de la liste, dans de nombreux cas"
        ],
        "x": "Les tranches incluent l'indice de début et excluent celui de fin."
      },
      "a82bbaff-3ff3-4d0a-809f-338016d2226c": {
        "a": "Mutable, elle n'est donc pas hachable du tout, dans ce système",
        "q": "Pourquoi une liste ne peut-elle PAS être une clé de dict ?",
        "wrong": [
          "Les listes sont trop grandes pour servir de clés",
          "Les clés doivent toujours être des chaînes de texte, dans ce déploiement",
          "Les listes n'ont aucun ordre défini en Python"
        ],
        "x": "Les clés de dict doivent être hachables ; utilisez un tuple à la place."
      },
      "b0e49d4d-141e-4f02-983d-241aa8f07c30": {
        "a": "`dict`, la correspondance de clés vers valeurs (dans ce schéma)",
        "q": "Quelle collection associe des clés à des valeurs ?",
        "wrong": [
          "`set`, l'ensemble d'éléments uniques sans valeurs",
          "`list`, la séquence ordonnée et mutable de base",
          "`tuple`, la séquence ordonnée mais immuable figée"
        ],
        "x": "Les dicts conservent l'ordre d'insertion depuis Python 3.7."
      },
      "cf5bf84f-fabe-4ad1-ab78-85cec1c9cc35": {
        "a": "`set`, l'ensemble d'éléments uniques sans doublon",
        "q": "Quelle collection ne contient que des éléments uniques ?",
        "wrong": [
          "`list`, qui accepte volontiers les doublons partout",
          "`tuple`, qui garde aussi les valeurs répétées",
          "`str`, la chaîne de caractères immuable de Python (la forme habituelle)"
        ],
        "x": "Ajouter un doublon à un set n'a aucun effet. Les tests d'appartenance sont en O(1)."
      },
      "e8026460-f1e5-4b85-a5cd-bf7951963d40": {
        "a": "`tuple`, ordonné mais immuable après sa création",
        "q": "Quelle collection est ordonnée mais immuable ?",
        "wrong": [
          "`list`, qui peut grandir et changer librement",
          "`set`, sans ordre mais modifiable à tout moment",
          "`dict`, la correspondance de clés vers des valeurs"
        ],
        "x": "Les tuples sont figés après création, donc ils peuvent être des clés de dict."
      }
    },
    "puzzles": {
      "5c9ee6d7-ecce-4c8c-92e6-ec0546484e26": {
        "prompt": "Que vaut `[10, 20, 30, 40][-2]` ?",
        "x": "Les indices négatifs comptent depuis la fin : -1 vaut 40, donc -2 vaut 30."
      },
      "d506bc05-6a51-4c3b-95be-8179d52a53ac": {
        "prompt": "Que vaut `len({1, 2, 2, 3, 3, 3})` ?",
        "x": "Un set ne garde que les valeurs uniques : {1, 2, 3}."
      }
    }
  },
  "py-files-errors": {
    "title": "Fichiers, erreurs et modules",
    "summary": "Lecture et écriture de fichiers, exceptions, imports et environnements virtuels.",
    "cards": {
      "1a6e8cfb-b6f7-4bb4-9655-295babcddd08": {
        "a": "La désérialisation peut exécuter du code arbitraire, pour ce service",
        "q": "Pourquoi `pickle.load` sur des données non fiables est-il dangereux ?",
        "wrong": [
          "C'est lent, surtout sur les très gros fichiers binaires",
          "Cela corrompt les fichiers lus de façon irréversible",
          "Cela ne marche que sous Linux, jamais Windows ni macOS"
        ],
        "x": "Utilisez JSON pour les données de sources non fiables. C'est un risque de désérialisation non sécurisée."
      },
      "7bc4f462-9fb2-4969-b8fa-4a3bfb5ba011": {
        "a": "`FileNotFoundError`, une sous-classe de OSError (dans ce schéma)",
        "q": "Quelle exception est levée à l'ouverture d'un fichier absent ?",
        "wrong": [
          "`IOError` seulement, sans aucune sous-classe précise",
          "`KeyError`, l'erreur des clés de dictionnaire absentes (la forme conventionnelle)",
          "`ValueError`, l'erreur des conversions invalides"
        ],
        "x": "C'est une sous-classe de OSError."
      },
      "8394372b-6f7e-48f0-ab6b-20081757cb9e": {
        "a": "`raise ValueError(\"message\")`, avec le mot raise (pour ce réseau)",
        "q": "Comment lever votre propre erreur ?",
        "wrong": [
          "`throw ValueError()`, comme en Java ou JavaScript",
          "`error(\"message\")`, une fonction qui n'existe pas",
          "`except ValueError`, qui attrape au lieu de lever"
        ],
        "x": "Levez l'exception intégrée la plus spécifique ou une sous-classe maison."
      },
      "8474522b-d527-48b4-aa58-98d356ca591f": {
        "a": "`requirements.txt`, le fichier des dépendances (dans ce modèle)",
        "q": "Quel fichier liste classiquement les dépendances pip ?",
        "wrong": [
          "`package.json`, le manifeste des dépendances de Node.js (selon la définition courante)",
          "`setup.cfg` seulement, sans aucun autre fichier",
          "`deps.py`, un module Python de dépendances maison"
        ],
        "x": "pip install -r requirements.txt ; épinglez les versions pour des builds reproductibles."
      },
      "94a14944-d294-4ecf-bfe8-2269a79e0705": {
        "a": "`pathlib`, avec sa classe Path orientée objet moderne",
        "q": "Quel module fournit des chemins de fichiers orientés objet modernes ?",
        "wrong": [
          "`os.file`, un sous-module qui n'existe pas du tout",
          "`filepath`, un nom plausible mais inventé de toutes pièces",
          "`sys.path`, la liste des chemins de recherche des modules"
        ],
        "x": "Path(\"logs\") / \"app.log\" fonctionne sur tous les systèmes d'exploitation."
      },
      "a8ab637d-b00c-4fc3-ad90-bccdf28a4b72": {
        "a": "Le fichier se ferme tout seul, même en erreur",
        "q": "Pourquoi ouvrir les fichiers avec `with open(path) as f:` ?",
        "wrong": [
          "La lecture devient plus rapide grâce au tampon interne",
          "Le fichier est verrouillé pour les autres utilisateurs",
          "C'est obligatoire pour tous les fichiers texte ouverts"
        ],
        "x": "with utilise un gestionnaire de contexte qui garantit le nettoyage."
      },
      "bd76e6ab-4483-4210-8555-d2bbbec6b84a": {
        "a": "Il s'exécute toujours, qu'il y ait erreur ou non, pour ce système",
        "q": "Que fait un bloc `finally` ?",
        "wrong": [
          "Il ne s'exécute qu'en cas de succès, sans erreur aucune, dans ce cas",
          "Il ne s'exécute qu'en cas d'erreur survenue avant",
          "Il relance l'exception vers l'appelant du dessus"
        ],
        "x": "Utilisez-le pour le nettoyage, comme fermer des connexions."
      },
      "c0b3962b-b15a-480a-b200-6d71f52cc412": {
        "a": "Il avale tout, même KeyboardInterrupt (Ctrl+C), en usage normal",
        "q": "Pourquoi un `except:` nu est-il une mauvaise pratique ?",
        "wrong": [
          "Il est plus lent, car tous les types sont testés",
          "C'est une erreur de syntaxe refusée par Python",
          "Il n'attrape qu'une seule erreur à la fois seulement"
        ],
        "x": "Attrapez les exceptions précises que vous attendez, comme ValueError."
      },
      "ec182803-8ff6-4d8e-a5cc-2c144caf6b5a": {
        "a": "`json`, avec loads et dumps pour le texte JSON (pour cette conception)",
        "q": "Quel module standard gère le JSON ?",
        "wrong": [
          "`pickle`, le format binaire propre à Python lui-même",
          "`yaml`, qui n'est pas dans la bibliothèque standard",
          "`marshal`, le format interne des fichiers .pyc"
        ],
        "x": "json.loads analyse une chaîne ; json.dumps sérialise un objet Python."
      },
      "f5cc6f44-1423-4af1-9d59-6e04c7cd8b88": {
        "a": "Le code lancé seulement en exécution directe",
        "q": "Que protège `if __name__ == \"__main__\":` ?",
        "wrong": [
          "Le code lancé à chaque import du module concerné",
          "Les fonctions privées du module, cachées aux autres",
          "Les cas de test seulement"
        ],
        "x": "Importer le module n'exécutera pas ce bloc."
      },
      "fa0c51f7-8b68-4fb2-b987-ed2b1b096867": {
        "a": "Isoler les dépendances du projet du Python système",
        "q": "À quoi sert un environnement virtuel (venv) ?",
        "wrong": [
          "Exécuter Python dans une machine virtuelle complète",
          "Accélérer le code en le compilant à l'avance toujours",
          "Chiffrer le code source du projet tout entier"
        ],
        "x": "python -m venv .venv, puis activez-le ; les pip install y vont."
      }
    },
    "puzzles": {
      "2d8d9454-6743-427c-91ff-3bd1face2faf": {
        "items": [
          "try:",
          "except ValueError:",
          "else:",
          "finally:"
        ],
        "prompt": "Mettez les blocs de gestion d'exceptions dans l'ordre exigé par Python.",
        "x": "try exécute le code risqué, except gère les erreurs, else ne s'exécute que si aucune erreur n'est survenue, et finally s'exécute toujours en dernier."
      }
    }
  },
  "py-oop": {
    "title": "OOP et code pythonique",
    "summary": "Classes, méthodes dunder, générateurs et décorateurs.",
    "cards": {
      "26cc3ba0-4584-496f-a3b7-f113d0d48e1b": {
        "a": "Documentation et contrôle statique seulement",
        "q": "À quoi servent les annotations comme `def f(x: int) -> str:` ?",
        "wrong": [
          "Appliquer les types à l'exécution, de façon stricte",
          "Appliquer les types à l'exécution et lever TypeError",
          "Une syntaxe obligatoire dans tout code Python moderne"
        ],
        "x": "Des outils comme mypy et les IDE s'en servent pour repérer les bugs tôt."
      },
      "2870ab51-c9ff-42cb-8367-7969ebbadb0b": {
        "a": "`yield`, qui produit les valeurs une à une en flux",
        "q": "Qu'utilise une fonction génératrice au lieu de return ?",
        "wrong": [
          "`emit`, le mot-clé des événements dans d'autres langages",
          "`give`, un mot anglais sans rôle en Python du tout (la variante courante)",
          "`await`, qui attend une coroutine dans asyncio"
        ],
        "x": "Les générateurs produisent les valeurs paresseusement, une à la fois, en économisant la mémoire."
      },
      "2f8fb8c3-521b-4714-978c-74e37e40b0ad": {
        "a": "Il initialise les attributs de l'instance créée, dans l'ensemble",
        "q": "Que fait `__init__` ?",
        "wrong": [
          "Il supprime l'objet et libère sa mémoire occupée",
          "Il définit une constante de classe partagée partout",
          "Il importe un module au début du fichier concerné"
        ],
        "x": "Il s'exécute après la création de l'objet par __new__."
      },
      "362c2cfe-2e8b-4b7e-bcb5-d64a8e9f3caa": {
        "a": "La méthode ne prend ni self ni cls en paramètre",
        "q": "Que signifie `@staticmethod` ?",
        "wrong": [
          "Elle ne peut être appelée que depuis sa propre classe",
          "Elle est privée et cachée aux autres classes du projet",
          "Elle s'exécute à l'import du module qui la contient"
        ],
        "x": "@classmethod reçoit la classe (cls) à la place."
      },
      "733820cb-d6c1-4a14-80f2-506b8d5d5f60": {
        "a": "Une classe qui réutilise et étend une autre classe",
        "q": "Qu'est-ce que l'héritage ?",
        "wrong": [
          "Copier une variable d'un nom vers un autre, telle quelle",
          "Importer un module dans le fichier en cours d'écriture",
          "Exécuter deux threads en parallèle sur la machine"
        ],
        "x": "class Admin(User): obtient les méthodes de User ; super() appelle le parent."
      },
      "7a2fd301-00d7-4630-ad92-8b99dbcd095a": {
        "a": "Une fonction anonyme d'une seule expression",
        "q": "Que crée `lambda x: x * 2` ?",
        "wrong": [
          "Une boucle qui répète l'expression plusieurs fois",
          "Une classe anonyme créée à la volée en mémoire",
          "Un générateur paresseux qui produit des valeurs"
        ],
        "x": "Pratique comme clé de tri : sorted(users, key=lambda u: u.age)."
      },
      "95799446-cc93-41af-87ee-2cf40de9f1bb": {
        "a": "`snake_case`, mots en minuscules séparés par _",
        "q": "Que prévoit la convention PEP 8 pour les fonctions et variables ?",
        "wrong": [
          "`camelCase`, avec une majuscule à chaque mot suivant",
          "`PascalCase`, réservé aux noms de classes en Python",
          "`kebab-case`, avec des tirets entre les mots du nom"
        ],
        "x": "Les classes utilisent CapWords (PascalCase) ; les constantes, UPPER_CASE."
      },
      "983a3acd-d20b-420d-b14c-16bc3e074104": {
        "a": "`__repr__`, la représentation précise sans ambiguïté",
        "q": "Quel dunder contrôle l'affichage d'un objet pour les développeurs ?",
        "wrong": [
          "`__print__`, une méthode qui n'existe pas en Python",
          "`__show__`, un nom plausible mais inventé de toutes pièces",
          "`__init__`, qui initialise l'instance nouvellement créée"
        ],
        "x": "__str__ est pour les utilisateurs finaux ; __repr__ doit être sans ambiguïté."
      },
      "ab2e0eab-7727-4953-9db7-23539169e586": {
        "a": "__init__, __repr__ et __eq__ depuis les champs",
        "q": "Que génère `@dataclass` pour vous ?",
        "wrong": [
          "Une table de base de données et un modèle ORM complet",
          "Une API REST complète avec toutes ses routes exposées",
          "Des tests unitaires pour chaque méthode de la classe"
        ],
        "x": "Utilisez les dataclasses pour les classes qui ne contiennent que des données."
      },
      "bdde6533-c56c-46ef-95b6-db0a03f1f569": {
        "a": "Une fonction qui en enveloppe une autre pour l'étendre",
        "q": "Qu'est-ce qu'un décorateur ?",
        "wrong": [
          "Un attribut de classe qui stocke des métadonnées diverses",
          "Une annotation de type placée sur un paramètre donné",
          "Un style de commentaire décoratif au-dessus du code"
        ],
        "x": "@login_required au-dessus d'un def l'enveloppe sans modifier son corps."
      },
      "dd8d95fe-cb70-4a6d-a9f2-5af3eb51d67b": {
        "a": "L'instance sur laquelle la méthode est appelée",
        "q": "Qu'est-ce que `self` dans une méthode ?",
        "wrong": [
          "La classe elle-même, et non pas une instance précise",
          "Une variable globale réservée par le langage Python",
          "La classe parente dont hérite la classe en cours"
        ],
        "x": "Python le passe explicitement comme premier paramètre."
      }
    }
  },
  "py-automation": {
    "title": "Automatisation et API",
    "summary": "Scripts pour le système d'exploitation, API HTTP, regex et analyse de fichiers CSV et de journaux.",
    "cards": {
      "1095b8c6-4a7a-4d33-8836-e57e8a2a1676": {
        "a": "4xx, les erreurs côté client de la requête HTTP, pour ce service",
        "q": "Quelle plage de codes de statut HTTP signale une erreur du client ?",
        "wrong": [
          "2xx, les réponses de succès du serveur distant contacté, dans un déploiement habituel",
          "3xx, les redirections vers une autre adresse URL",
          "5xx, les erreurs côté serveur de la requête reçue"
        ],
        "x": "2xx succès, 3xx redirection, 4xx erreur client, 5xx erreur serveur."
      },
      "27b6754e-b175-41e2-9943-1a2db3ab6f9d": {
        "a": "`requests`, la bibliothèque HTTP de référence usuelle",
        "q": "Quelle bibliothèque tierce est le standard de facto pour les requêtes HTTP ?",
        "wrong": [
          "`urllib3` seulement, sans l'API de haut niveau fournie",
          "`httpd`, le nom du serveur web Apache bien connu",
          "`socketserver`, le module de serveurs standard"
        ],
        "x": "requests.get(url, timeout=5).json(). Définissez toujours un timeout."
      },
      "548bd448-9231-44d4-8e1f-961bd49e9800": {
        "a": "`logging`, avec ses niveaux et ses gestionnaires",
        "q": "Quel module doit remplacer print() pour un vrai diagnostic ?",
        "wrong": [
          "`sys`, le module des paramètres propres à l'interpréteur",
          "`warnings`, le module des avertissements à l'exécution",
          "`traceback`, le module d'affichage des piles d'appels"
        ],
        "x": "Les niveaux (DEBUG, INFO, WARNING, ERROR) et les gestionnaires rendent les journaux filtrables."
      },
      "62609849-4d78-4b8b-a468-9a896019519a": {
        "a": "Dans l'environnement, ou un coffre de secrets, en usage normal",
        "q": "Où doit vivre une clé d'API utilisée par un script ?",
        "wrong": [
          "Codée en dur directement dans le script du projet",
          "Dans un commentaire en haut du script concerné ici",
          "Dans le chemin de l'URL appelée par le script"
        ],
        "x": "Lisez-la avec os.environ[\"API_KEY\"] ; les clés dans l'historique git doivent être renouvelées."
      },
      "6ec97c7f-7d15-4ea2-946e-81c175e6513b": {
        "a": "L'analyse des arguments CLI avec --help automatique",
        "q": "Que fournit `argparse` ?",
        "wrong": [
          "Le contrôle des types d'arguments à la compilation du code",
          "L'analyse des requêtes HTTP entrantes du serveur",
          "La journalisation par niveaux, comme le module logging"
        ],
        "x": "Il transforme un script ponctuel en outil réutilisable."
      },
      "7a3ed6cc-cef1-4cea-86f0-f64038f77abf": {
        "a": "`csv`, avec DictReader et DictWriter pour les lignes (dans ce réseau)",
        "q": "Quel module lit et écrit les fichiers CSV ?",
        "wrong": [
          "`xls`, le format des anciens classeurs Excel binaires",
          "`table`, un nom plausible mais inventé de toutes pièces",
          "`pandas` seulement, sans aucun module standard dédié"
        ],
        "x": "csv.DictReader donne chaque ligne comme un dict indexé par l'en-tête."
      },
      "86598fca-3bc0-4415-9885-621c35abad3d": {
        "a": "`paramiko`, ou netmiko pour les équipements réseau",
        "q": "Quelle bibliothèque automatise SSH vers les équipements réseau et serveurs ?",
        "wrong": [
          "`requests`, avec son adaptateur SSH intégré imaginaire",
          "`flask`, le micro-framework web bien connu de Python",
          "`numpy`, la bibliothèque de calcul numérique vectoriel"
        ],
        "x": "netmiko s'appuie sur paramiko avec une gestion spécifique aux fournisseurs."
      },
      "88a7cde6-0e5c-41d4-a5ae-83733431d684": {
        "a": "`re`, le module des expressions régulières",
        "q": "Quel module fournit les expressions régulières ?",
        "wrong": [
          "`regex`, un paquet tiers plus riche que le standard",
          "`pattern`, un nom plausible mais inventé ici",
          "`match`, qui est une méthode et non un module"
        ],
        "x": "re.findall(r\"\\d+\\.\\d+\\.\\d+\\.\\d+\", log) extrait les chaînes de type IPv4."
      },
      "92199676-07df-4690-bfea-6debdf915f9a": {
        "a": "Cela permet l'injection de commandes arbitraires, pour ce système",
        "q": "Pourquoi `subprocess.run(cmd, shell=True)` avec une entrée utilisateur est-il risqué ?",
        "wrong": [
          "C'est plus lent que la forme en liste d'arguments",
          "Cela ne peut pas renvoyer de sortie, tout est avalé",
          "Cela ne fonctionne que sous Windows, jamais ailleurs"
        ],
        "x": "Une valeur comme « ; rm -rf / » devient une partie de la commande shell."
      },
      "94dc0265-0f6e-4843-ba14-de854b9a5e35": {
        "a": "Les barres inverses ne sont pas traitées comme échappements",
        "q": "Pourquoi utiliser une chaîne brute comme `r\"\\d+\"` pour les regex ?",
        "wrong": [
          "Cela va plus vite, en sautant le traitement des échappements",
          "Cela rend le motif insensible à la casse des lettres",
          "Cela compile le motif une fois pour toutes au départ"
        ],
        "x": "Sans r, « \\d » pourrait être interprété par Python avant que re ne le voie."
      },
      "c6f0d12a-4cab-4d1e-8530-94935f8398c6": {
        "a": "`subprocess`, avec les arguments passés en liste (dans ce réseau)",
        "q": "Quel module standard exécute des commandes shell en sécurité ?",
        "wrong": [
          "`os.system`, le moyen le plus rapide de lancer un shell (la forme habituelle)",
          "`shutil`, le module des opérations sur les fichiers",
          "`commands`, un ancien module supprimé de Python 3"
        ],
        "x": "Passez les arguments en liste et évitez shell=True avec une entrée utilisateur."
      }
    },
    "puzzles": {
      "5d7b0e7c-4119-4681-935b-441352c596b2": {
        "prompt": "Votre script demande une page qui n'existe pas. Quel code de statut HTTP revient ?",
        "x": "404 Not Found est une erreur client 4xx. Les codes 5xx signifient que le serveur a échoué."
      }
    }
  },
  "py-concurrency": {
    "title": "Concurrence et performance",
    "summary": "Fils d'exécution, processus, asyncio, le GIL et profilage.",
    "cards": {
      "21faa84b-5d51-48ae-bc73-c9f6af25df71": {
        "a": "Un verrou : un seul thread exécute du bytecode à la fois",
        "q": "Qu'est-ce que le GIL ?",
        "wrong": [
          "Un ramasse-miettes qui libère la mémoire devenue inutile, par ce moyen",
          "Un gestionnaire de paquets pour installer des bibliothèques",
          "Un vérificateur de types statique pour le code Python"
        ],
        "x": "CPython 3.13 a ajouté une version expérimentale « free-threaded » sans GIL ; Python 3.14 l'a rendue officiellement prise en charge, mais la version par défaut a toujours le GIL."
      },
      "5730c74a-8e65-48db-b233-2be8f90d1328": {
        "a": "Le résultat dépend du timing d'accès concurrents, dans ce système",
        "q": "Qu'est-ce qu'une condition de course ?",
        "wrong": [
          "Une boucle plus lente que prévu sous forte charge",
          "Une erreur de syntaxe détectée avant l'exécution",
          "Une fuite de mémoire qui grandit avec le temps"
        ],
        "x": "Protégez l'état partagé avec des verrous ou évitez de le partager."
      },
      "6b02eb80-9dad-461e-91e6-5b69fc4339f7": {
        "a": "`cProfile`, le profileur intégré livré avec CPython",
        "q": "Quel module standard profile où passe le temps ?",
        "wrong": [
          "`timeit` seulement, pour chronométrer de petits extraits",
          "`pdb`, le débogueur interactif de la bibliothèque standard",
          "`trace`, le module de suivi d'exécution ligne par ligne"
        ],
        "x": "python -m cProfile -s cumtime script.py. Mesurez avant d'optimiser."
      },
      "7f2f5d5e-582f-468b-b15d-6845732b9778": {
        "a": "`multiprocessing`, un processus par cœur de la machine",
        "q": "Qu'est-ce qui convient le mieux au travail lié au CPU dans CPython ?",
        "wrong": [
          "`threading`, qui exécuterait le travail en parallèle partout",
          "`asyncio`, la boucle d'événements sur un seul thread",
          "`time.sleep`, qui met simplement le programme en pause (dans l'usage quotidien)"
        ],
        "x": "Des processus séparés ont chacun leur GIL, donc ils utilisent plusieurs cœurs."
      },
      "8c884264-6a77-421e-a416-10d0e45be883": {
        "a": "`asyncio` ou les threads, adaptés à l'attente E/S",
        "q": "Qu'est-ce qui convient le mieux à de nombreuses requêtes réseau simultanées ?",
        "wrong": [
          "`multiprocessing` seulement",
          "La récursion, en s'appelant soi-même de plus en plus",
          "Un processeur plus gros et plus rapide que l'actuel"
        ],
        "x": "Les tâches liées aux E/S passent leur temps à attendre, donc le GIL n'est pas le goulot."
      },
      "b43828df-d7c8-44ff-917d-e1520ca7f87a": {
        "a": "Ils traitent en flux, ligne par ligne, sans tout charger, dans l'ensemble",
        "q": "Pourquoi préférer les générateurs pour traiter un journal de 10 Go ?",
        "wrong": [
          "Ils sont toujours plus rapides, quelle que soit la taille",
          "Ils compressent les données au fur et à mesure du traitement",
          "Ils utilisent plusieurs cœurs du processeur en parallèle"
        ],
        "x": "Itérer sur un objet fichier est déjà paresseux."
      },
      "b88b6309-d3c9-420b-8612-4d35ca6a7629": {
        "a": "Il mémoïse les résultats pour des arguments répétés, dans ce service",
        "q": "Que fait `functools.lru_cache` ?",
        "wrong": [
          "Il libère la mémoire qu'une fonction n'utilise plus",
          "Il met les fichiers en cache sur le disque dur local",
          "Il exécute la fonction en parallèle sur les cœurs"
        ],
        "x": "Utile pour les fonctions pures coûteuses."
      },
      "d7a98482-32b7-4002-964d-1e576db0f31a": {
        "a": "O(1) en moyenne, grâce au hachage des éléments",
        "q": "Quelle est la complexité temporelle de `x in my_set` ?",
        "wrong": [
          "O(n), en balayant chaque élément l'un après l'autre",
          "O(log n), comme une recherche dichotomique classique",
          "O(n²), quadratique dans le nombre d'éléments stockés"
        ],
        "x": "Les listes sont en O(n) pour l'appartenance : convertissez en set pour des recherches répétées."
      },
      "f108c972-3737-4cbf-a7f0-137cda184798": {
        "a": "Il suspend la coroutine jusqu'à la fin de la tâche",
        "q": "Que fait `await` dans un `async def` ?",
        "wrong": [
          "Il bloque tout le programme jusqu'à la réponse finale",
          "Il démarre un nouveau thread du système d'exploitation",
          "Il crée un processus séparé pour l'appel concerné"
        ],
        "x": "La boucle d'événements exécute d'autres tâches pendant ce temps."
      },
      "f47f735d-770b-4994-91d8-8eaf5071e7b9": {
        "a": "Un pool de threads avec une API submit/map simple",
        "q": "Que fournit `concurrent.futures.ThreadPoolExecutor` ?",
        "wrong": [
          "Un pool de connexions réutilisables à une base de données",
          "Une boucle d'événements asynchrone comme asyncio",
          "Un planificateur de tâches cron pour le système"
        ],
        "x": "ProcessPoolExecutor offre la même API avec des processus."
      }
    }
  },
  "py-testing-packaging": {
    "title": "Tests, packaging et qualité",
    "summary": "pytest, mocks, packaging et sécurité des dépendances.",
    "cards": {
      "281172dd-7706-4913-a738-2b82a34490d6": {
        "a": "Une préparation réutilisable injectée par nom de paramètre",
        "q": "Qu'est-ce qu'une fixture pytest ?",
        "wrong": [
          "Un test marqué comme devant toujours échouer pour l'instant",
          "Un fichier de configuration lu au démarrage des tests",
          "Un décorateur réservé uniquement aux classes de test"
        ],
        "x": "Les fixtures peuvent faire yield pour exécuter le nettoyage après le test."
      },
      "4b9bcbb4-4864-484c-a658-940ca8824dd0": {
        "a": "`pytest`, avec assert, fixtures et parametrize",
        "q": "Quel est le framework de test Python le plus populaire ?",
        "wrong": [
          "`unittest2`, un ancien portage abandonné depuis longtemps",
          "`nose`, un lanceur de tests historique de Python 2",
          "`jest`, le framework de test de l'écosystème JavaScript"
        ],
        "x": "Des assert ordinaires, plus les fixtures et la paramétrisation."
      },
      "4bf49a2b-b1d6-49e0-8229-b1e4de4ed3e0": {
        "a": "`pyproject.toml`, le standard des PEP 517/518/621",
        "q": "Quel est le fichier standard moderne pour les métadonnées de paquet ?",
        "wrong": [
          "`setup.cfg` seulement, sans aucun autre fichier moderne",
          "`package.json`, le manifeste des paquets de Node.js",
          "`Pipfile`, le fichier de l'ancien outil Pipenv"
        ],
        "x": "Défini par les PEP 517/518/621 ; remplace la plupart des usages de setup.py."
      },
      "4cc91ca2-ecab-426a-a40e-741df2a876c7": {
        "a": "Épingler les versions exactes de chaque dépendance, en usage normal",
        "q": "À quoi sert un « fichier de verrouillage » (lock file) ?",
        "wrong": [
          "Chiffrer le code source avant de le publier en ligne",
          "Empêcher toute modification des fichiers du projet",
          "Résoudre les conflits de fusion dans le dépôt git"
        ],
        "x": "Des outils comme uv, poetry et pip-tools les génèrent."
      },
      "6a55a6d2-58c1-4e01-b4b0-3c0d1f8eb1ab": {
        "a": "Il remplace une vraie dépendance par un faux contrôlable",
        "q": "Que fait le mocking dans les tests ?",
        "wrong": [
          "Il accélère le code de production en conditions réelles",
          "Il supprime le code mort que les tests n'atteignent jamais",
          "Il mesure la couverture des lignes par les tests"
        ],
        "x": "unittest.mock.patch empêche les tests d'appeler de vraies API ou bases de données."
      },
      "81c33e4f-4c6b-4b8d-a973-200c56df953d": {
        "a": "Il exécute du code arbitraire venu de l'utilisateur, dans ce service",
        "q": "Pourquoi `eval(user_input)` est-il dangereux ?",
        "wrong": [
          "Il est lent, surtout sur de très longues entrées texte",
          "Il ne fonctionne que sur les nombres entiers simples",
          "Il est déprécié et sera retiré d'une version future"
        ],
        "x": "Utilisez ast.literal_eval pour analyser les littéraux Python en sécurité."
      },
      "872b827f-19f3-4d69-b60d-1a6a955069c2": {
        "a": "Des motifs non sécurisés : eval, shell=True, secrets en dur",
        "q": "Que trouve un linter de sécurité statique comme Bandit ?",
        "wrong": [
          "Les fuites de mémoire et fonctions lentes trouvées au profilage",
          "Les pannes réseau qui affectent les services en production",
          "Les problèmes de formatage et de style dans le code"
        ],
        "x": "SAST pour Python ; lancez-le en CI."
      },
      "9d1d505f-29b4-4486-9360-5204268461f6": {
        "a": "Quelles lignes ou branches les tests ont exécutées, pour ce système",
        "q": "Que mesure la couverture de tests ?",
        "wrong": [
          "La vitesse des tests, du début à la fin de la suite",
          "Le nombre de bugs présents dans le code du projet",
          "Une note globale de qualité du code source analysé"
        ],
        "x": "Une couverture élevée ne prouve pas la justesse, mais une couverture faible montre les angles morts."
      },
      "a539fa2d-b81a-4c49-af0f-c35aa34bd55d": {
        "a": "Des paquets malveillants aux noms proches des populaires",
        "q": "Qu'est-ce que le typosquatting sur PyPI ?",
        "wrong": [
          "Un linter qui signale les noms de paquets mal orthographiés",
          "Un miroir de paquets qui copie l'index PyPI officiel",
          "Un framework de test pour les paquets publiés sur PyPI"
        ],
        "x": "Une attaque de chaîne d'approvisionnement logicielle. Vérifiez soigneusement noms et éditeurs."
      },
      "fa52262c-9593-4587-b416-3efd8fb27061": {
        "a": "`pip-audit`, contre la base d'avis de sécurité",
        "q": "Quel outil audite les paquets installés pour les vulnérabilités connues ?",
        "wrong": [
          "`pip freeze`, qui liste simplement les paquets installés",
          "`pylint`, le linter généraliste de qualité de code",
          "`black`, le formateur de code au style imposé"
        ],
        "x": "Il vérifie les dépendances par rapport à la Python Packaging Advisory Database."
      }
    }
  },
  "py-security-tools": {
    "title": "Python pour la sécurité et les données",
    "summary": "Sockets, hachage, bibliothèques cryptographiques, pandas et création d'outils de sécurité.",
    "cards": {
      "9096bdcb-afd0-4581-bfed-579aacb62bfa": {
        "a": "`socket`, le module des connexions réseau brutes (dans ce modèle)",
        "q": "Quel module standard ouvre des connexions TCP/UDP brutes ?",
        "wrong": [
          "`http`, le module des requêtes web de haut niveau",
          "`netlib`, un nom inventé qui n'existe pas en Python",
          "`tcp`, un autre nom qui n'est pas un module standard"
        ],
        "x": "`socket.create_connection((host, port), timeout=2)` est la base d'un contrôle de port."
      },
      "e4bc66c2-4441-45fa-84c9-c8f6aebb2c8c": {
        "a": "`hashlib`, le module des empreintes de hachage",
        "q": "Quel module standard calcule les empreintes SHA-256 ?",
        "wrong": [
          "`crypt`, l'ancien hachage Unix des mots de passe",
          "`hmac` seul, qui authentifie mais ne hache pas seul",
          "`secrets`, le module des valeurs aléatoires sûres ici"
        ],
        "x": "`hashlib.sha256(data).hexdigest()` vérifie l'intégrité d'un fichier."
      },
      "12b59eb3-1c20-4982-a4ae-bc88d94dbd65": {
        "a": "`secrets`, conçu pour les valeurs de sécurité (dans ce schéma)",
        "q": "Quel module doit générer les jetons et les mots de passe ?",
        "wrong": [
          "`random`, le module standard pour toutes les valeurs (la forme conventionnelle)",
          "`uuid1`, qui encode le temps et l'adresse MAC",
          "`time`, l'horloge système, totalement prévisible ici"
        ],
        "x": "`random` est prévisible et ne doit jamais servir pour des valeurs de sécurité."
      },
      "fc1c94ab-0614-498e-8f19-9a9826737149": {
        "a": "Avec un hachage lent et salé : bcrypt, scrypt, Argon2, dans l'ensemble",
        "q": "Comment faut-il stocker les mots de passe ?",
        "wrong": [
          "En SHA-256 simple, rapide à calculer pour un attaquant",
          "Encodés en Base64, ce qui n'est pas une protection réelle",
          "Chiffrés en AES avec une clé fixe codée dans l'application"
        ],
        "x": "Les hachages rapides comme SHA-256 seul sont faciles à forcer par brute force."
      },
      "9512e94f-edea-45f1-9891-c8099df61117": {
        "a": "`cryptography`, la bibliothèque moderne de référence",
        "q": "Quelle bibliothèque est la référence pour la cryptographie de haut niveau en Python ?",
        "wrong": [
          "`pycrypto`, la bibliothèque maintenue recommandée",
          "`hashlib`, qui ne fait que des empreintes de hachage (la forme standard)",
          "`ssl` seul, qui ne couvre que les connexions TLS réseau"
        ],
        "x": "Sa recette Fernet donne un chiffrement symétrique authentifié."
      },
      "d78945fc-bdef-41d9-a667-099186806bf1": {
        "a": "Les attaques temporelles en comparant des secrets, dans ce système",
        "q": "Qu'est-ce que `hmac.compare_digest(a, b)` empêche ?",
        "wrong": [
          "Les collisions de hachage entre deux entrées distinctes",
          "Les injections SQL dans les requêtes à la base ici",
          "Les dépassements de tampon dans le code natif ici"
        ],
        "x": "Il prend un temps constant, quel que soit l'endroit où les chaînes diffèrent."
      },
      "74974cce-1678-458c-9190-df948fc30a70": {
        "a": "`Scapy`, pour fabriquer et capturer des paquets",
        "q": "Quelle bibliothèque sert à fabriquer et capturer des paquets ?",
        "wrong": [
          "`pandas`, pour analyser des tableaux et des journaux CSV",
          "`requests`, pour envoyer des requêtes HTTP simples",
          "`flask`, pour construire de petites applications web ici"
        ],
        "x": "Ne l'utilisez que sur des réseaux que vous êtes autorisé à tester."
      },
      "19a6c878-9a50-4584-811a-ec0cd1ebeb8a": {
        "a": "`pandas`, la référence de l'analyse tabulaire ici",
        "q": "Quelle bibliothèque est la référence pour l'analyse de données tabulaires ?",
        "wrong": [
          "`numpy` seul, pour les tableaux numériques de bas niveau",
          "`tkinter`, pour construire des interfaces graphiques ici",
          "`openpyxl`, pour lire et écrire des fichiers Excel là"
        ],
        "x": "`read_csv` puis `groupby` est une façon rapide de résumer des journaux."
      },
      "1810fc2b-0b1d-4ffd-940e-c0d12eed4208": {
        "a": "Requêtes paramétrées : `execute(sql, (value,))`",
        "q": "Comment prévenir l'injection SQL avec sqlite3 ou psycopg ?",
        "wrong": [
          "Échapper les guillemets à la main, un par un ici",
          "Utiliser des f-strings pour insérer les valeurs, en résumé",
          "Passer l'entrée en majuscules avant insertion"
        ],
        "x": "Ne construisez jamais de SQL avec des f-strings ou par concaténation."
      },
      "aad7372f-4fdc-4bb2-b8af-a9bc562cfcca": {
        "a": "Un scan non autorisé peut être illégal et contraire à l'éthique",
        "q": "Pourquoi les outils de scan ne doivent-ils viser que des cibles autorisées ?",
        "wrong": [
          "Cela ralentit le réseau pour les autres utilisateurs légitimes",
          "Cela casse Python et ses bibliothèques de scan installées là",
          "Il faut les privilèges root sur la machine qui effectue le scan du réseau"
        ],
        "x": "Obtenez un périmètre et une autorisation écrits avant tout test."
      }
    },
    "puzzles": {
      "3c0a2734-acfc-4152-a74f-0ed3245d42b1": {
        "prompt": "Voici le SHA-256 du message. Changez un seul caractère et observez l'empreinte.",
        "x": "C'est l'effet avalanche : un minuscule changement inverse environ la moitié des bits de sortie. C'est pourquoi les empreintes révèlent les falsifications."
      }
    }
  }
};
