// Traduction fr-FR (français de France, registre « vous ») des leçons
// C++ Programming (1/9 : cpp-basics en ordre de leçons, ajoutée le
// 2026-12-22 ; cpp-types … cpp-safety restent) — source d'auteur
// uniquement, lue par scripts/export-content.mjs. Ne jamais
// importer depuis le code de l'application : les corps premium
// traduits passent par l'API de contenu avec droit d'accès, comme
// l'anglais. Structure strictement parallèle à ../cpp.js — le test
// de parité src/i18n/lessonI18n.test.js le vérifie. Les commandes,
// le code et les acronymes restent en anglais ; les commentaires
// et libellés sont traduits.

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
  }
};
