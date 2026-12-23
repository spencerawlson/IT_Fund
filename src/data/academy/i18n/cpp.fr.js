// Traduction fr-FR (français de France, registre « vous ») des decks
// C++ (9 decks, 90 cartes, 3 puzzles) — tranches cartes du
// 2026-12-22, qui accompagnent les leçons C++ traduites (9/9).
// SOURCE D'AUTEUR UNIQUEMENT : lue par scripts/export-content.mjs
// via cardsI18n.js ; ne jamais importer depuis le code de
// l'application (les réponses premium ne doivent pas entrer dans le
// bundle public). Règle de l'UUID partagé : chaque traduction
// recouvre l'UUID anglais de la même carte (la progression est clé
// par UUID), jamais un nouvel UUID ni un rev augmenté. Commandes,
// code et acronymes restent en anglais. Rangs de longueur de la
// bonne réponse quasi uniformes, dans le garde-fou 20–30 % de
// l'exportateur. Titres et résumés repris de la tranche catalogue.
// Authoring source only — exporter-read; shared-UUID overlays, see cardsI18n.js.
export default {
  "cpp-basics": {
    "cards": {
      "0ad1c8d6-2a30-4af7-8eed-1074ef0a3525": {
        "a": "Tire tous les noms std dans la portée ; il peut causer des collisions de noms dans un code plus grand",
        "q": "Que fait `using namespace std;`, et pourquoi être prudent ?",
        "wrong": [
          "Importe les fichiers d'en-tête std automatiquement",
          "Désactive la bibliothèque std",
          "Il est requis pour cout"
        ],
        "x": "Préférez la qualification std:: dans les en-têtes et les vrais projets."
      },
      "2ac40e4b-fc6a-4a41-bf17-41db43ac7f74": {
        "a": "Apporte les déclarations de flux d'entrée/sortie standard",
        "q": "Que fait `#include <iostream>` ?",
        "wrong": [
          "Exécute un autre programme, dans une configuration de production conventionnelle, tel que couramment configuré",
          "Importe un runtime",
          "Lie une bibliothèque préconstruite au programme quand il commence à s'exécuter"
        ],
        "x": "Nécessaire pour std::cout et std::cin."
      },
      "65c11532-b42a-45d3-95c3-0b96474d5c7b": {
        "a": "g++ main.cpp -o app",
        "q": "Compilez un seul fichier avec g++ en un exécutable nommé app :",
        "wrong": [
          "g++ run main.cpp (brièvement)",
          "gcc main.cpp (en règle générale)",
          "g++ -c main.cpp -o app.exe uniquement"
        ],
        "x": "Ajoutez -std=c++20 pour choisir le standard du langage."
      },
      "6cb0b348-01e8-45c0-9e30-da10a3e5ff0a": {
        "a": "Compilé — la source est traduite en code machine avant de s'exécuter",
        "q": "C++ est-il compilé ou interprété ?",
        "wrong": [
          "Interprété une instruction à la fois, dans une configuration de production conventionnelle, dans ce contexte",
          "Exécuté sur une machine virtuelle comme Java, avec du bytecode traduit pendant l'exécution",
          "Les deux, à l'exécution"
        ],
        "x": "Un compilateur (par ex. g++, clang++, MSVC) produit un exécutable natif."
      },
      "83e1e7b3-9d1c-40b6-af83-7dc84bbbbf41": {
        "a": "Prétraitement → compilation → édition de liens",
        "q": "Quelles sont les trois étapes de construction d'un programme C++ ?",
        "wrong": [
          "Analyse → exécution → gc (pour ce service)",
          "Compilation → interprétation → exécution",
          "Analyse lexicale → bytecode → JIT (comme noté)"
        ],
        "x": "Le préprocesseur développe les #includes/macros, le compilateur fait les fichiers objets, l'éditeur de liens les combine."
      },
      "8971f7cc-03e8-47ee-8af3-556c55f583b7": {
        "a": "Le programme s'est terminé avec succès, en fonctionnement quotidien",
        "q": "Que signale `return 0;` depuis main ?",
        "wrong": [
          "Il a échoué",
          "Il boucle pour toujours",
          "Rien ; main ne peut pas renvoyer"
        ],
        "x": "Une valeur non nulle signale une erreur au système d'exploitation."
      },
      "8e9f4455-f1c3-4313-8e06-d87f2c71f888": {
        "a": "La fonction main() (pour l'usage quotidien)",
        "q": "Quel est le point d'entrée d'un programme C++ ?",
        "wrong": [
          "start()",
          "Main()",
          "Le premier #include, qui tire les en-têtes dont le programme a besoin"
        ],
        "x": "L'exécution commence à main ; renvoyer 0 signifie le succès."
      },
      "bc23cede-aa1a-40d7-9b39-570daaafd418": {
        "a": "L'espace de noms de la bibliothèque standard, dans cette application",
        "q": "Qu'est-ce que le `std` dans `std::cout` ?",
        "wrong": [
          "Une classe",
          "Un mot-clé",
          "Le périphérique de sortie standard"
        ],
        "x": "std:: qualifie les noms de la bibliothèque standard."
      },
      "dfe6fdec-6c56-42e7-97c9-12ecd01105ab": {
        "a": "Oui — les instructions se terminent par ;",
        "q": "C++ exige-t-il un point-virgule après chaque instruction ?",
        "wrong": [
          "Non, les sauts de ligne terminent les instructions (en usage normal)",
          "Seulement dans les fonctions (dans cette configuration)",
          "Seulement après les déclarations (de cette façon)"
        ],
        "x": "Les points-virgules manquants sont une erreur de compilation très courante."
      },
      "fe86047b-fd7b-45a7-8194-3103421261c3": {
        "a": "std::cout << \"text\"",
        "q": "Comment affichez-vous sur la console ?",
        "wrong": [
          "print(\"text\"), conformément à la pratique standard",
          "System.out(\"text\"), dans cette plateforme",
          "console.log(\"text\"), dans l'ensemble"
        ],
        "x": "<< est l'opérateur d'insertion de flux ; std::endl ou \"\\n\" termine la ligne."
      }
    },
    "puzzles": {
      "0d430e19-4e9b-4389-a06b-b605e6739e87": {
        "items": [
          "Prétraitement (#include, macros)",
          "Compilation en code objet",
          "Édition de liens des objets et bibliothèques",
          "Exécution de l'exécutable"
        ],
        "prompt": "Mettez le pipeline de construction C++ dans l'ordre, de la source au programme en cours d'exécution.",
        "x": "Le préprocesseur développe les includes et les macros, le compilateur produit les fichiers objets, l'éditeur de liens les combine en un exécutable, puis le système d'exploitation l'exécute."
      },
      "4123705c-31eb-4a9f-8831-b1419eaccabb": {
        "prompt": "À quoi s'évalue l'expression 7 / 2 en C++ quand les deux opérandes sont int ?",
        "x": "La division entière tronque vers zéro : 7 / 2 vaut 3. Utilisez 7.0 / 2 pour obtenir 3.5."
      }
    },
    "summary": "Ce qu'est C++, comment un programme est construit et « hello world ».",
    "title": "Bases et modèle de compilation"
  },
  "cpp-control-functions": {
    "cards": {
      "16a3e4dd-fe82-4618-99e0-028f4c8c069d": {
        "a": "La fonction reçoit une copie ; les changements n'affectent pas l'appelant",
        "q": "Qu'est-ce que le passage par valeur ?",
        "wrong": [
          "La fonction modifie l'original, donc chaque changement apparaît chez l'appelant",
          "Elle passe un pointeur, dans un environnement de production typique, dans ce contexte",
          "Elle passe une référence, dans des conditions de production typiques, en règle générale"
        ],
        "x": "Bien pour les petits types ; copie les objets plus grands."
      },
      "26041921-903b-4871-8d61-17ef7dd244e2": {
        "a": "Sort immédiatement de la boucle la plus interne",
        "q": "Que fait `break;` dans une boucle ?",
        "wrong": [
          "Saute une itération, revenant tester la condition de boucle à nouveau",
          "Sort de la fonction (en pratique standard courante)",
          "Redémarre la boucle"
        ],
        "x": "continue saute plutôt à l'itération suivante."
      },
      "7bb24ffe-51d1-441d-8b17-30b929b59498": {
        "a": "Prenez le paramètre par référence : void f(int& x)",
        "q": "Comment permettez-vous à une fonction de modifier la variable de l'appelant ?",
        "wrong": [
          "Passez-la par valeur pour que la fonction travaille sur la copie de l'appelant",
          "Déclarez le paramètre const pour que les changements soient réécrits",
          "Renvoyez void pour que le compilateur écrive le résultat dans l'argument"
        ],
        "x": "Ou par pointeur : void f(int* x)."
      },
      "81124bb9-3d7d-427f-9885-d0f1a5f0a567": {
        "a": "Pour éviter de le copier tout en promettant de ne pas le modifier",
        "q": "Pourquoi passer un gros objet comme `const T&` ?",
        "wrong": [
          "Pour le copier plus vite",
          "Pour permettre la modification, dans des conditions de production typiques, pour la plupart des charges",
          "C'est requis pour tous les paramètres, puisque les fonctions ne peuvent pas prendre de valeurs simples"
        ],
        "x": "Le passage par référence constante est le défaut pour les gros paramètres en lecture seule."
      },
      "be32272c-9bde-4885-9a78-87feb5cf979d": {
        "a": "La fonction ne renvoie aucune valeur",
        "q": "Que signifie un type de retour de fonction `void` ?",
        "wrong": [
          "Elle renvoie null, une valeur vide spéciale que l'appelant peut tester",
          "Elle renvoie 0 (pour cette application)",
          "Elle ne se termine jamais (pour ce déploiement)"
        ],
        "x": "Vous l'appelez pour ses effets de bord."
      },
      "c508c4dd-c1ba-4cbb-bd37-b216d5c1ecf8": {
        "a": "Une valeur entière/d'énumération, appariée exactement",
        "q": "Que compare `switch` avec chaque `case` ?",
        "wrong": [
          "Tout type y compris les chaînes, apparié par les étiquettes de cas dans l'ordre",
          "Des plages à virgule flottante (dans un environnement typique)",
          "Des conditions booléennes seulement (pour cette configuration)"
        ],
        "x": "Rappelez-vous break; ou les cas tombent en cascade."
      },
      "e1448e6b-7c27-449e-aa89-a602bf61dae7": {
        "a": "Plusieurs fonctions avec le même nom mais des listes de paramètres différentes",
        "q": "Qu'est-ce que la surcharge de fonction ?",
        "wrong": [
          "Appeler une fonction deux fois, dans les conditions décrites ici, en fonctionnement de routine",
          "Redéfinir une fonction virtuelle, pour qu'une classe dérivée remplace la version de base",
          "Un appel récursif"
        ],
        "x": "Le compilateur choisit la meilleure correspondance selon les arguments."
      },
      "e471692d-b7f7-4f37-a227-7c50bf9de925": {
        "a": "Avant sa première utilisation — via une définition ou une déclaration anticipée (prototype), dans ce cas",
        "q": "Où une fonction doit-elle être déclarée avant que vous l'appeliez ?",
        "wrong": [
          "Seulement après main, que le compilateur lit en premier",
          "N'importe où, l'ordre est sans importance",
          "Dans main seulement"
        ],
        "x": "Les en-têtes fournissent des déclarations pour que les appelants puissent les voir."
      },
      "fcfd0f86-45cb-4877-892a-1791549d32d3": {
        "a": "do { ... } while (cond);",
        "q": "Quelle boucle exécute son corps au moins une fois ?",
        "wrong": [
          "while, dont la condition est vérifiée avant le corps",
          "for, dont la condition est vérifiée avant chaque tour",
          "for-each sur une plage, qui peut être vide"
        ],
        "x": "La condition est vérifiée après le corps."
      },
      "feeb434d-67ed-4000-be53-848ffc8a9b52": {
        "a": "Une valeur de paramètre utilisée quand l'appelant l'omet",
        "q": "Qu'est-ce qu'un argument par défaut ?",
        "wrong": [
          "Une variable globale que la fonction lit quand aucun argument n'est donné",
          "La valeur qu'une fonction renvoie quand elle n'a aucune instruction de retour",
          "Un argument que l'appelant doit toujours fournir, en tant que tel"
        ],
        "x": "Par ex. int f(int x, int y = 0)."
      }
    },
    "summary": "if/switch, boucles et définition de fonctions.",
    "title": "Flux de contrôle et fonctions"
  },
  "cpp-modern-templates": {
    "cards": {
      "0dd11d9d-f3ab-422c-81f3-124b43cf0846": {
        "a": "Capturer toutes les variables externes utilisées par référence",
        "q": "Que signifie la capture lambda `[&]` ?",
        "wrong": [
          "Ne rien capturer",
          "Capturer par valeur, copiant chaque variable utilisée dans la lambda",
          "Capturer seulement this (dans des conditions d'exploitation normales)"
        ],
        "x": "[=] capture par valeur ; méfiez-vous des références pendantes avec [&]."
      },
      "2f3cabbc-e73c-46fe-894e-48d3f5fd2e7d": {
        "a": "Stockage contigu : favorable au cache, accès par indice et parcours rapides, en résumé",
        "q": "Quel est l'avantage de `std::vector` qui en fait le conteneur par défaut ?",
        "wrong": [
          "Insertion O(1) n'importe où dans le conteneur",
          "Il ne réalloue jamais",
          "Il est sûr pour les fils par défaut"
        ],
        "x": "Ne prenez list/map que quand vous avez besoin de leur comportement spécifique."
      },
      "4944ed54-cd21-4b69-b079-0776b6623f92": {
        "a": "L'en-tête déclare l'interface ; le .cpp la définit, pour que les appelants compilent contre la déclaration",
        "q": "Pourquoi diviser une classe en un en-tête (.h/.hpp) et une source (.cpp) ?",
        "wrong": [
          "Pour une exécution plus rapide, parce que les en-têtes sont compilés une fois",
          "C'est requis pour main",
          "Pour la cacher à l'éditeur de liens"
        ],
        "x": "Les templates sont l'exception — ils restent habituellement uniquement dans les en-têtes."
      },
      "5490b434-8ffb-4039-8af6-10e9ae2da9e8": {
        "a": "Un plan qui génère du code pour de nombreux types à partir d'une définition, dans un environnement typique",
        "q": "Qu'est-ce qu'un template ?",
        "wrong": [
          "Un générique d'exécution (effacement de type)",
          "Une macro de préprocesseur qui colle du code avant la compilation",
          "Une classe de base"
        ],
        "x": "Par ex. template<typename T> T max(T a, T b)."
      },
      "6f47f61a-351c-467c-bf8b-65100e5aec18": {
        "a": "Un objet fonction anonyme en ligne, par ex. [](int x){ return x*2; }",
        "q": "Qu'est-ce qu'une lambda ?",
        "wrong": [
          "Un template",
          "Une macro",
          "Un pointeur vers une fonction seulement, stockant l'adresse d'une fonction nommée ailleurs"
        ],
        "x": "La liste de capture [ ] peut saisir les variables environnantes."
      },
      "7d3c2d96-1908-4a55-9d31-6348a0f38b16": {
        "a": "À la compilation, une fois par ensemble de types réellement utilisés",
        "q": "Quand un template est-il instancié ?",
        "wrong": [
          "À l'exécution au premier appel, quand le programme rencontre un nouveau type",
          "Jamais ; il est interprété (dans des conditions d'exploitation normales)",
          "À l'édition de liens seulement"
        ],
        "x": "C'est pourquoi les templates vivent surtout dans les en-têtes."
      },
      "839f1d85-8a92-4380-a230-37e50b708663": {
        "a": "Regrouper les noms liés pour éviter les collisions",
        "q": "À quoi sert un espace de noms ?",
        "wrong": [
          "Isolation mémoire",
          "Une classe avec seulement des statiques, regroupant les fonctions d'aide sous un nom",
          "Un fil séparé (tel que couramment configuré en production)"
        ],
        "x": "Accédez avec ns::name ; std est celui standard."
      },
      "919ec7ca-10e2-4d68-ac17-5a64b161d00d": {
        "a": "Une valeur qui peut ou non être présente",
        "q": "Que représente `std::optional<T>` ?",
        "wrong": [
          "Un pointeur",
          "Une paire",
          "Une valeur toujours présente"
        ],
        "x": "Une alternative sûre en types à une sentinelle ou un pointeur nul."
      },
      "a067334a-abc8-424f-b915-4695168efaed": {
        "a": "Qu'une valeur/fonction soit évaluée à la compilation quand c'est possible, en essence",
        "q": "Que demande `constexpr` ?",
        "wrong": [
          "Constance d'exécution seulement, fixée une fois le programme démarré et ne changeant jamais",
          "Un pointeur const",
          "Un paramètre de template, dans une configuration de production conventionnelle, dans des conditions standard"
        ],
        "x": "Active les constantes et le calcul à la compilation."
      },
      "b002e3de-6f3a-4439-ab86-121f848d8642": {
        "a": "C'est un vrai type de pointeur nul, donc la résolution de surcharge est sans ambiguïté",
        "q": "Qu'améliore `nullptr` par rapport à `NULL`/0 ?",
        "wrong": [
          "Il est plus rapide",
          "Il fonctionne sur les références, dans un environnement de production typique, dans des conditions standard",
          "Rien ; ils sont identiques, et le compilateur les traite exactement pareil"
        ],
        "x": "NULL n'est que 0 et peut choisir la mauvaise surcharge int."
      }
    },
    "summary": "Génériques, lambdas et nouveautés de C++11/17/20.",
    "title": "Templates et C++ moderne"
  },
  "cpp-oop": {
    "cards": {
      "1664d123-f033-42ee-821a-0f03853ff4e6": {
        "a": "Une fonction sans corps de base ; elle rend la classe abstraite (non instanciable)",
        "q": "Qu'est-ce qu'une fonction virtuelle pure (`= 0`), et que fait-elle de la classe ?",
        "wrong": [
          "Une fonction statique appelable sans objet",
          "Un constructeur",
          "Un aide privé"
        ],
        "x": "Les classes dérivées doivent la redéfinir."
      },
      "3527ebf0-7bd3-44bc-997d-d9e6c8cb49e0": {
        "a": "ClassName() : member(value) { } — initialise les membres avant que le corps ne s'exécute",
        "q": "Qu'est-ce qu'une liste d'initialisation dans un constructeur ?",
        "wrong": [
          "Une liste d'arguments par défaut pour le constructeur",
          "Un littéral tableau",
          "Le corps du destructeur"
        ],
        "x": "Plus efficace qu'affecter dans le corps ; requis pour les membres const/référence."
      },
      "3cdaced7-2cb1-401e-bc3d-f3baee2083bb": {
        "a": "Nettoyage quand un objet est détruit (libérer les ressources, fermer les descripteurs)",
        "q": "À quoi sert un destructeur ?",
        "wrong": [
          "Créer l'objet",
          "Copier l'objet, dupliquant chacun de ses membres dans une toute nouvelle instance",
          "Comparer les objets"
        ],
        "x": "Nommé ~ClassName(); s'exécute automatiquement en fin de durée de vie."
      },
      "3ecaa116-4afd-4605-9534-c06c48e1b7eb": {
        "a": "Une fonction membre spéciale qui initialise un objet quand il est créé",
        "q": "Qu'est-ce qu'un constructeur ?",
        "wrong": [
          "Une fonction qui libère la mémoire, relâchant les ressources quand un objet est détruit",
          "Le destructeur",
          "Une méthode statique"
        ],
        "x": "Il a le nom de la classe et aucun type de retour."
      },
      "5a3b1e23-6cc6-454b-8abc-3c48d06e0c19": {
        "a": "Appeler une fonction virtuelle via un pointeur/référence de base distribue vers la redéfinition dérivée",
        "q": "Qu'est-ce que le polymorphisme d'exécution en C++ ?",
        "wrong": [
          "La surcharge de fonction, où le compilateur choisit une fonction selon ses arguments",
          "Les templates",
          "Compilation seulement"
        ],
        "x": "Activé par la table virtuelle (vtable)."
      },
      "7f99a889-6868-4bce-b8ea-630dbcbdc6f6": {
        "a": "L'accès aux membres : private est classe seulement, protected ajoute les classes dérivées, public est ouvert",
        "q": "Que contrôle `public`/`private`/`protected` ?",
        "wrong": [
          "La disposition mémoire, comment le compilateur ordonne, rembourre et aligne les champs de chaque objet en mémoire",
          "La sûreté des fils",
          "L'ordre de compilation"
        ],
        "x": "L'encapsulation cache les internes derrière une interface publique."
      },
      "8fe56bdf-3e5d-4d0f-94e8-a33eb357b701": {
        "a": "Un pointeur vers l'objet courant",
        "q": "À quoi `this` fait-il référence dans une fonction membre ?",
        "wrong": [
          "La classe de base (pour ce réseau)",
          "La classe elle-même (statique), partagée par chaque objet de cette classe",
          "La valeur de retour (dans les déploiements typiques)"
        ],
        "x": "Utilisez this->member pour lever l'ambiguïté avec les paramètres."
      },
      "da238619-8a75-41ce-a756-7864f69a3e69": {
        "a": "Les membres de class sont privés par défaut ; ceux de struct sont publics",
        "q": "Accès membre par défaut : class contre struct ?",
        "wrong": [
          "Les deux privés",
          "Les deux publics",
          "class est public, struct est privé"
        ],
        "x": "Autrement ils sont identiques en C++."
      },
      "f8732f67-350d-437d-97f0-7afff21048fc": {
        "a": "Pour que supprimer un objet dérivé via un pointeur de base exécute le destructeur dérivé",
        "q": "Pourquoi donner à une classe de base polymorphe un destructeur virtuel ?",
        "wrong": [
          "Pour la rendre abstraite, pour que la classe de base elle-même ne puisse jamais être instanciée directement",
          "Pour des appels plus rapides",
          "Ce n'est jamais nécessaire, dans les conditions décrites ici, dans ces conditions"
        ],
        "x": "Sans lui, c'est un comportement indéfini / une fuite."
      },
      "fc0963e0-3394-428d-9e73-ab605df38dde": {
        "a": "La déclarer `virtual` dans la classe de base",
        "q": "Qu'est-ce qui rend une fonction redéfinissable par une classe dérivée ?",
        "wrong": [
          "static, pour que l'appel soit résolu une fois à la compilation",
          "const",
          "inline"
        ],
        "x": "Les appels distribuent alors vers le type réel de l'objet à l'exécution."
      }
    },
    "summary": "Encapsulation, constructeurs, héritage et polymorphisme.",
    "title": "Classes et POO"
  },
  "cpp-pointers": {
    "cards": {
      "0fbe7372-a06b-4f34-ba18-066299ec2418": {
        "a": "Un pointeur vers de la mémoire du tas que VOUS devez delete",
        "q": "Que renvoie `new` et qui le libère ?",
        "wrong": [
          "Mémoire de pile, libérée automatiquement dès que la portée englobante se termine",
          "Une référence, jamais libérée (dans cette architecture)",
          "Une copie de l'objet (dans la plupart des déploiements réels)"
        ],
        "x": "Chaque new a besoin d'un delete correspondant (ou utilisez des pointeurs intelligents)."
      },
      "1a0d40c4-e6b5-4e2f-a786-0e56d527d6e0": {
        "a": "L'adresse de x (l'opérateur « adresse de »)",
        "q": "Que vous donne `&x` ?",
        "wrong": [
          "La valeur de x",
          "Une référence à x, un alias que le compilateur lie à la variable originale",
          "Un déréférencement"
        ],
        "x": "Affectez-la à un pointeur : int* p = &x;."
      },
      "5b4c47e7-1063-4504-ab7b-93305f183f8b": {
        "a": "Mémoire du tas qui n'est jamais libérée, donc elle est perdue, dans cette plateforme",
        "q": "Qu'est-ce qu'une fuite de mémoire ?",
        "wrong": [
          "Un pointeur nul",
          "Un dépassement de pile, où les appels imbriqués épuisent la pile d'appels disponible",
          "Une double libération"
        ],
        "x": "Causée par un delete manquant ou un pointeur perdu."
      },
      "6cb28f96-112c-46c1-9bc3-cfc09a13fbe7": {
        "a": "Déréférence p : accède à l'objet sur lequel il pointe, dans l'ensemble",
        "q": "Que fait `*p` quand p est un pointeur ?",
        "wrong": [
          "Prend l'adresse de p, redonnant un pointeur vers le pointeur lui-même aussi",
          "Multiplie p",
          "Déclare un pointeur, dans des conditions de production typiques, sur cette base"
        ],
        "x": "*p à gauche affecte à travers le pointeur."
      },
      "793b2d7f-6027-4a76-a37e-1f387e281d25": {
        "a": "Sur la pile — libérées automatiquement quand la portée se termine",
        "q": "Où vivent les variables locales (automatiques) ?",
        "wrong": [
          "Sur le tas",
          "Dans le stockage statique, gardé en vie pour toute l'exécution du programme",
          "Dans les registres seulement"
        ],
        "x": "La mémoire du tas (new) doit être libérée manuellement."
      },
      "d9529824-5192-4437-8756-e196fd42e625": {
        "a": "delete[] (la forme tableau)",
        "q": "Appariez `new[]` avec quel delete ?",
        "wrong": [
          "delete",
          "free",
          "Rien ; il se libère automatiquement"
        ],
        "x": "Mal apparier new/delete[] est un comportement indéfini."
      },
      "dc4057cd-d6c8-48d0-b549-e662b51ae45e": {
        "a": "Un pointeur vers de la mémoire déjà libérée ou sortie de portée",
        "q": "Qu'est-ce qu'un pointeur pendant ?",
        "wrong": [
          "Un pointeur nul",
          "Un pointeur vers la pile, valide seulement pendant que sa fonction propriétaire s'exécute encore",
          "Une référence non initialisée, dans des conditions de production typiques, par ce moyen"
        ],
        "x": "L'utiliser est un comportement indéfini."
      },
      "e4cfef47-f019-4ae9-9ff5-4370ebf7b332": {
        "a": "nullptr",
        "q": "À quoi un pointeur non initialisé ou « pointant sur rien » devrait-il être mis ?",
        "wrong": [
          "0.0, la valeur à virgule flottante zéro",
          "Chaîne NULL",
          "void, le type qui ne contient aucune valeur"
        ],
        "x": "Déréférencer nullptr (ou un pointeur sauvage) est un comportement indéfini."
      },
      "ec52b5c2-ccb5-443e-aee5-35d07149071c": {
        "a": "Une référence est un alias qui doit se lier à la création et ne peut être ni réassise ni nulle",
        "q": "Comment les pointeurs et les références diffèrent-ils ?",
        "wrong": [
          "Un pointeur est un alias qui doit se lier à la création ; une référence peut être nulle et repointer",
          "Les références peuvent être nulles, dans le cadre de la pratique d'exploitation standard, tel qu'habituellement déployé",
          "Les pointeurs ne peuvent pas être réaffectés, dans le cadre de la pratique d'exploitation standard, pour l'usage quotidien"
        ],
        "x": "Les pointeurs peuvent être nuls et repointer."
      },
      "ef6ba529-03e0-4350-a5e4-bb9b9e9c450a": {
        "a": "Une variable qui stocke l'adresse mémoire d'un autre objet",
        "q": "Qu'est-ce qu'un pointeur ?",
        "wrong": [
          "Une copie d'une valeur",
          "Une référence qui ne peut pas être nulle, liée une fois à son objet à la création",
          "Un type de boucle"
        ],
        "x": "Déréférencez-le avec * pour lire/écrire l'objet pointé."
      }
    },
    "summary": "Adresses, pile/tas et allocation manuelle.",
    "title": "Pointeurs, références et mémoire"
  },
  "cpp-raii": {
    "cards": {
      "18d7cc92-01a3-4368-a565-b768b04bf6b5": {
        "a": "Concevez les classes pour n'avoir besoin d'aucun membre spécial — laissez les membres (par ex. pointeurs intelligents) gérer les ressources",
        "q": "Qu'est-ce que la « règle de zéro » ?",
        "wrong": [
          "N'écrivez jamais de constructeurs ; comptez plutôt sur l'initialisation à zéro de chaque membre",
          "Initialisez tout à zéro",
          "Aucun constructeur permis"
        ],
        "x": "Le défaut le plus simple et le plus sûr en C++ moderne."
      },
      "1b4766cd-45d7-4796-95f9-e8aba0b76cf0": {
        "a": "Si vous définissez l'un du destructeur, constructeur de copie/déplacement ou affectation par copie/déplacement, considérez les cinq, sous les hypothèses habituelles",
        "q": "Qu'est-ce que la « règle de cinq » ?",
        "wrong": [
          "Gardez chaque classe à au plus cinq fonctions membres pour la lisibilité",
          "Cinq paramètres maximum",
          "Cinq niveaux d'héritage"
        ],
        "x": "Gérer une ressource signifie habituellement les définir ou les supprimer ensemble."
      },
      "33741c1e-7c2e-49c8-8623-19188588ce04": {
        "a": "La propriété exclusive d'un objet du tas ; il le libère automatiquement",
        "q": "Qu'exprime `std::unique_ptr` ?",
        "wrong": [
          "La propriété partagée",
          "Un alias de pointeur brut, un autre nom pour la même adresse du tas sans nettoyage",
          "Un compte de références"
        ],
        "x": "Il ne peut pas être copié, seulement déplacé."
      },
      "5a0a7030-f3e4-4c76-bf49-c87658820947": {
        "a": "Il est sûr face aux exceptions et ne fuit jamais si la construction lance",
        "q": "Préférez `std::make_unique<T>(...)` à `new` parce que…",
        "wrong": [
          "Il est plus rapide à taper seulement, épargnant quelques frappes par rapport à l'expression new",
          "new est une syntaxe dépréciée, dans un environnement de production typique, dans ce cas",
          "Il alloue sur la pile, dans une configuration de production conventionnelle, pour ce cas"
        ],
        "x": "Il évite aussi d'écrire le type deux fois."
      },
      "639b6d93-fcd5-4054-835e-e1cdb8c80c1a": {
        "a": "Le déroulement de la pile exécute les destructeurs, donc les ressources sont libérées même quand une exception se propage",
        "q": "Comment RAII interagit-il avec les exceptions ?",
        "wrong": [
          "Les exceptions sautent les destructeurs, passant directement au gestionnaire et laissant les ressources à nettoyer à la main",
          "RAII désactive les exceptions",
          "Ils sont sans rapport"
        ],
        "x": "C'est pourquoi RAII bat le nettoyage manuel."
      },
      "6cb3b600-daf2-4398-81ab-24838efafc56": {
        "a": "Il brise les cycles de références en observant un shared_ptr sans le posséder",
        "q": "Quel problème `std::weak_ptr` résout-il ?",
        "wrong": [
          "La sûreté des fils",
          "Allocation plus rapide, réduisant le coût de création de chaque nouvel objet propriétaire partagé",
          "La vérification de nul"
        ],
        "x": "Deux shared_ptrs pointant l'un sur l'autre ne libéreraient jamais."
      },
      "7dcf6466-ceec-4f3e-a0fa-a836e12df2f8": {
        "a": "Transférer les ressources d'un objet à un autre sans copier",
        "q": "À quoi sert la sémantique de déplacement ?",
        "wrong": [
          "Copier les objets plus vite, dupliquant leurs tampons avec une routine plus rapide",
          "Déplacer des fichiers sur le disque, dans des conditions de production typiques, dans une configuration typique",
          "Migration de fils"
        ],
        "x": "std::move convertit en rvalue pour que le constructeur de déplacement soit choisi."
      },
      "9911a912-38d7-45ca-823b-b22ac8770a8d": {
        "a": "Propriété partagée par comptage de références ; libère quand le dernier propriétaire meurt",
        "q": "Que fait `std::shared_ptr` ?",
        "wrong": [
          "Propriété exclusive, dans des conditions de production typiques, en règle générale toujours",
          "Une référence faible seulement, observant l'objet sans le posséder ni jamais le libérer du tout",
          "Allocation sur la pile"
        ],
        "x": "Copier incrémente le compte ; détruire le décrémente."
      },
      "b9a861e7-fc3d-4a54-afd0-82a336e3dc80": {
        "a": "Vide (nul) — la propriété est passée à p2",
        "q": "Après `auto p2 = std::move(p1);` sur un unique_ptr, qu'est-ce que p1 ?",
        "wrong": [
          "Une copie de p2 (pour la plupart des charges de production)",
          "Un pointeur pendant, pointant encore sur la mémoire que p2 possède maintenant",
          "Inchangé"
        ],
        "x": "L'unique_ptr déplacé est laissé dans un état valide et nul."
      },
      "fa12a5c2-8fa8-4576-89e1-a1f07659cdd2": {
        "a": "Resource Acquisition Is Initialization : liez la durée de vie d'une ressource à la portée d'un objet",
        "q": "Qu'est-ce que RAII ?",
        "wrong": [
          "Un ramasse-miettes qui libère les objets une fois qu'aucune référence ne reste",
          "Un patron de conception pour les fils",
          "free() manuel partout"
        ],
        "x": "Le destructeur libère la ressource automatiquement — l'idiome mémoire central de C++."
      }
    },
    "summary": "Gestion déterministe des ressources et sémantique de déplacement.",
    "title": "RAII et pointeurs intelligents"
  },
  "cpp-safety": {
    "cards": {
      "00b03d06-ba03-4fa0-9836-07c6d765ffa2": {
        "a": "Utilisez RAII et les pointeurs intelligents au lieu de new/delete brut, en termes simples",
        "q": "Meilleure façon de prévenir les fuites en C++ moderne ?",
        "wrong": [
          "Appelez delete deux fois",
          "Évitez complètement le tas, dans des conditions de production typiques, dans ce cas précis",
          "Comptez sur le système d'exploitation à la sortie, laissant le nettoyage du processus récupérer la mémoire fuitée"
        ],
        "x": "Laissez la propriété être explicite et automatique."
      },
      "241f3071-929f-4b20-8ea1-0a9273b1d388": {
        "a": "Accéder à la mémoire via un pointeur après sa libération — comportement indéfini et exploitable, dans la plupart des environnements",
        "q": "Qu'est-ce qu'une « utilisation après libération » ?",
        "wrong": [
          "Libérer la même mémoire deux fois, ce qui corrompt l'allocateur",
          "Une fuite de mémoire, où la mémoire allouée n'est jamais libérée",
          "Un dépassement de pile causé par une récursion qui ne se termine jamais"
        ],
        "x": "Mettez le pointeur à nul ou utilisez des pointeurs intelligents pour l'éviter."
      },
      "57400cdf-ed77-4714-8051-885e600224a6": {
        "a": "Utilisez std::vector/std::array et for basé sur une plage ou .at()",
        "q": "Comment évitez-vous la plupart des bogues de limites de tableaux bruts ?",
        "wrong": [
          "Utilisez des tableaux plus longs",
          "Désactivez les avertissements",
          "Utilisez des pointeurs partout, indexant les tableaux bruts directement sans vérifications"
        ],
        "x": ".at() lance std::out_of_range au lieu d'un UB."
      },
      "7d88db55-c891-463c-bde4-006f3015a155": {
        "a": "Écrire après un tableau corrompt la mémoire et est une vulnérabilité de sécurité classique",
        "q": "Pourquoi un débordement de tampon est-il dangereux en C++ ?",
        "wrong": [
          "Il lance automatiquement, dans des conditions de production typiques, en fonctionnement quotidien",
          "Il ralentit seulement le programme, ajoutant des vérifications de limites que le matériel doit exécuter chaque fois",
          "Le système d'exploitation l'attrape toujours, dans les conditions décrites ici, pour cette application"
        ],
        "x": "C++ ne fait aucune vérification de limites sur les tableaux bruts/[] ; le programmeur doit le faire."
      },
      "ac77f6d5-3c77-4d58-be77-6faf7a4a18f2": {
        "a": "Pour activer les avertissements qui attrapent les bogues probables avant l'expédition",
        "q": "Pourquoi compiler avec `-Wall -Wextra` ?",
        "wrong": [
          "Pour optimiser le binaire, tel que couramment configuré en production, dans ce déploiement",
          "Pour le rendre plus petit, tel que couramment configuré en production, à cette fin précise",
          "Ils sont requis pour lier, ou la construction s'arrête avant de produire un binaire final"
        ],
        "x": "Traitez les avertissements comme des erreurs (-Werror) en CI."
      },
      "bdbc5154-9a1d-4cec-a5a3-6cf4fbdb92ad": {
        "a": "Les fuites de mémoire et l'utilisation mémoire invalide à l'exécution",
        "q": "Que Valgrind aide-t-il à trouver ?",
        "wrong": [
          "Les erreurs de compilation",
          "Les problèmes de style de code, signalant les problèmes de nommage et de formatage dans la source",
          "Les bogues réseau"
        ],
        "x": "Complète les pointeurs intelligents et les assainisseurs."
      },
      "d74a4167-b435-4816-a36b-7ac29ff9a510": {
        "a": "Du code auquel le standard ne donne aucun sens — le compilateur peut faire n'importe quoi",
        "q": "Qu'est-ce que le « comportement indéfini » (UB) ?",
        "wrong": [
          "Une exception d'exécution que le programme peut attraper",
          "Une erreur de compilation",
          "Défini par l'implémentation mais sûr"
        ],
        "x": "Exemples : accès hors limites, dépassement signé, utilisation après libération."
      },
      "f31a8caf-2dea-42ad-b0cb-d74d0a3dbe3b": {
        "a": "Par référence constante (const T&) pour éviter une copie, dans la plupart des environnements",
        "q": "Façon par défaut de passer un gros objet en lecture seule à une fonction ?",
        "wrong": [
          "Par valeur",
          "Par pointeur brut",
          "Par référence non constante, laissant la fonction changer l'objet de l'appelant"
        ],
        "x": "Passez par valeur seulement pour les types petits/peu coûteux à copier ou quand vous avez besoin d'une copie."
      },
      "f37754d1-762d-412b-a7e3-c676ee77e5e7": {
        "a": "Les erreurs mémoire à l'exécution : utilisation après libération, débordements de tampon, fuites",
        "q": "Que détecte AddressSanitizer (ASan) ?",
        "wrong": [
          "Les erreurs de syntaxe",
          "Les fonctions lentes",
          "L'ordre des fils seulement, rapportant les courses entre fils partageant les mêmes données"
        ],
        "x": "Construisez avec -fsanitize=address pendant les tests."
      },
      "fce7cf3c-19dd-4530-ad14-c5faf43626aa": {
        "a": "Vérifie les limites et lance std::out_of_range sur un mauvais indice",
        "q": "Que fait `.at(i)` que `[i]` ne fait pas sur un vector ?",
        "wrong": [
          "Rien de différent, puisque les deux formes lisent le même élément de la même façon",
          "Renvoie une copie",
          "Redimensionne le vector, tel que couramment configuré en production, dans le cas présent"
        ],
        "x": "[i] est plus rapide mais UB si hors limites."
      }
    },
    "summary": "Comportement indéfini, sécurité mémoire et outils.",
    "title": "Sécurité, UB et performance"
  },
  "cpp-stl": {
    "cards": {
      "0207a896-3f5c-40f3-a9ea-9503cdb6ad1f": {
        "a": "Contenir deux valeurs ensemble (par ex. le .first et .second d'une entrée de map)",
        "q": "À quoi sert `std::pair` ?",
        "wrong": [
          "Un nœud de liste chaînée, contenant une valeur plus un pointeur vers le nœud suivant de la chaîne",
          "Un pointeur intelligent",
          "Une paire de fils"
        ],
        "x": "std::tuple le généralise à N valeurs."
      },
      "28f98b53-0a46-410c-859b-5358695e6641": {
        "a": "L'itérateur end()",
        "q": "Que renvoie `std::find` quand la valeur est absente ?",
        "wrong": [
          "nullptr",
          "-1",
          "Une exception, lancée pour signaler que la recherche n'a rien trouvé"
        ],
        "x": "Comparez toujours le résultat avec end() avant de l'utiliser."
      },
      "2a0d521a-d471-4737-8c93-c18932edc308": {
        "a": "Trie la plage par ordre croissant (par défaut <)",
        "q": "Que fait `std::sort(v.begin(), v.end())` ?",
        "wrong": [
          "Trie seulement les vectors d'int, laissant les autres conteneurs et types intacts",
          "Renvoie une copie triée (dans une configuration de production conventionnelle)",
          "Inverse la plage, dans un environnement de production typique, dans ce système"
        ],
        "x": "Passez un comparateur pour un ordre personnalisé."
      },
      "3e3b108e-8b48-4d50-b373-8b9d5007b826": {
        "a": "Une chaîne gérée et redimensionnable qui possède sa mémoire",
        "q": "Que vous donne `std::string` par rapport à une chaîne C ?",
        "wrong": [
          "Compilation plus rapide, dans un environnement de production typique, dans la plupart des configurations",
          "Taille fixe seulement",
          "C'est la même chose que char*, un pointeur vers un tampon terminé par un nul"
        ],
        "x": "Pas de terminaison nulle manuelle ni de dimensionnement de tampon."
      },
      "4c2e5d1b-bc87-4fac-8821-7869879551c4": {
        "a": "std::set",
        "q": "Quel conteneur garde des éléments uniques et triés ?",
        "wrong": [
          "std::vector",
          "std::map (la forme standard)",
          "std::deque"
        ],
        "x": "std::unordered_set est la version basée sur le hachage, non triée."
      },
      "6d028233-e566-4cbe-b950-809c92fb1664": {
        "a": "Des paires clé→valeur triées avec des clés uniques",
        "q": "Que stocke `std::map`, et dans quel ordre ?",
        "wrong": [
          "Une liste non triée (dans des conditions normales d'utilisation)",
          "Seulement les clés",
          "Clés dupliquées permises, plusieurs valeurs partageant une clé"
        ],
        "x": "std::unordered_map est une map de hachage (aucun ordre, O(1) en moyenne)."
      },
      "6e44dded-2584-4b70-b1f0-0448e2845052": {
        "a": "Un objet qui pointe dans un conteneur et peut être avancé pour le parcourir",
        "q": "Qu'est-ce qu'un itérateur ?",
        "wrong": [
          "Un mot-clé de boucle",
          "Un conteneur",
          "Un pointeur brut vers le tas, contenant l'adresse d'une mémoire allouée dynamiquement"
        ],
        "x": "begin()/end() délimitent la plage."
      },
      "71e84800-f963-4997-9c6b-9aabe4ea32b3": {
        "a": "std::vector",
        "q": "Quel conteneur est un tableau dynamique et contigu ?",
        "wrong": [
          "std::list (dans ce cas)",
          "std::map (tel que généralement défini)",
          "std::array, le conteneur à taille fixe avec une longueur de compilation"
        ],
        "x": "Il grandit au besoin et est le conteneur de référence par défaut."
      },
      "a3ca5644-2ecd-4048-8587-4a2b71441166": {
        "a": "for (const auto& x : container) { ... }",
        "q": "Comment parcourez-vous un conteneur avec une boucle for basée sur une plage ?",
        "wrong": [
          "for (i = 0; i < len; i++) avec un indice manuel",
          "foreach x in container, comme dans d'autres langages",
          "container.each(x) avec une méthode membre"
        ],
        "x": "Utilisez & pour éviter les copies ; const pour la lecture seule."
      },
      "ccd3e349-3548-41b0-a38e-3862e623f88d": {
        "a": "v.push_back(x) (ou emplace_back)",
        "q": "Comment ajoutez-vous à la fin d'un vector ?",
        "wrong": [
          "v.add(x)",
          "v.append(x)",
          "v.insert(x)"
        ],
        "x": "size() rapporte le compte ; empty() vérifie l'absence."
      }
    },
    "puzzles": {
      "34aef8d3-665d-4da0-ade7-9f245470006e": {
        "prompt": "Vous faites push_back de trois éléments sur un std::vector vide. Que renvoie v.size() ?",
        "x": "push_back ajoute à la fin ; size() rapporte le nombre d'éléments — ici 3."
      }
    },
    "summary": "Conteneurs, itérateurs, chaînes et algorithmes.",
    "title": "La bibliothèque standard (STL)"
  },
  "cpp-types": {
    "cards": {
      "37e88205-629f-41b2-ba26-ffb94df69091": {
        "a": "Déduit le type depuis l'initialiseur (ici, double), dans ce réseau",
        "q": "Que fait `auto` dans `auto x = 3.0;` ?",
        "wrong": [
          "Rend x typé dynamiquement, pour que son type puisse changer à chaque nouvelle affectation",
          "Rend x un pointeur",
          "Met x à int par défaut"
        ],
        "x": "auto réduit la verbosité ; la variable reste typée statiquement."
      },
      "6c51a1d6-df5d-492e-8da7-00b236b29215": {
        "a": "Le nombre d'octets qu'occupe un int (couramment 4)",
        "q": "Que renvoie `sizeof(int)` ?",
        "wrong": [
          "Toujours 32",
          "La valeur de l'int, relue comme le nombre qu'il contient actuellement",
          "Le nombre de chiffres (tel que couramment configuré en production)"
        ],
        "x": "Les tailles sont définies par l'implémentation ; sizeof donne la taille réelle."
      },
      "6fac9749-3a09-4cac-b4b6-468db31cc704": {
        "a": "int",
        "q": "Quel type contient un nombre entier ?",
        "wrong": [
          "double",
          "string",
          "bool"
        ],
        "x": "double/float contiennent des décimaux ; char contient un seul octet/caractère."
      },
      "74dadcea-6946-4f80-bcc8-8483e8605afd": {
        "a": "Convertit explicitement x en double, la conversion étant vérifiée par le compilateur, dans cette architecture",
        "q": "Que fait `static_cast<double>(x)` ?",
        "wrong": [
          "Réinterprète les bits de x comme un double sans convertir",
          "Convertit x seulement s'il est déjà un double",
          "Ne fait rien à l'exécution ; il change seulement le nom du type"
        ],
        "x": "Le compilateur vérifie que la conversion est permise ; la valeur est convertie quand le code s'exécute. Préférez les conversions nommées aux conversions de style C (double)x."
      },
      "92a1ef33-b4b9-4738-8ca7-d5ec0700ce8c": {
        "a": "C'est un comportement indéfini en C++",
        "q": "Quel est le risque de plage de valeurs avec le dépassement d'entier signé ?",
        "wrong": [
          "Il boucle toujours au minimum, pour cette configuration",
          "Il lance une exception (en fonctionnement de routine)",
          "Il sature au maximum (tel qu'habituellement déployé)"
        ],
        "x": "Le dépassement non signé boucle ; le dépassement signé est un UB — ne comptez pas dessus."
      },
      "aa77fef2-3856-4f53-9620-e82cba7568e3": {
        "a": "Apostrophes 'a' pour char, guillemets \"a\" pour une chaîne C",
        "q": "Comment écrivez-vous un littéral caractère contre un littéral chaîne ?",
        "wrong": [
          "Les deux utilisent des guillemets, le compilateur distinguant char et chaîne selon le contexte",
          "Les deux utilisent des apostrophes, dans une configuration de production conventionnelle, en usage ordinaire",
          "`a` accents graves pour char, dans le cadre de la pratique d'exploitation standard, tel que couramment compris"
        ],
        "x": "'a' est un octet ; \"a\" est un tableau terminé par un nul."
      },
      "bb9294e0-5837-4f69-9da8-8c68e8f9ab26": {
        "a": "true ou false",
        "q": "Que stocke `bool` ?",
        "wrong": [
          "0–255",
          "Tout entier (en usage quotidien)",
          "Seulement des chaînes oui/non"
        ],
        "x": "En C++ true vaut 1 et false vaut 0 quand convertis en int."
      },
      "c90fba63-1de7-4195-b604-85cafb830567": {
        "a": "= affecte ; == compare l'égalité",
        "q": "En C++, comment l'opérateur `=` diffère-t-il de l'opérateur `==` ?",
        "wrong": [
          "Ils sont identiques, donc l'un ou l'autre peut affecter une valeur ou tester l'égalité",
          "== affecte, = compare (avec cette approche)",
          "= est seulement pour les nombres (dans ce flux de travail)"
        ],
        "x": "Utiliser = dans un if est un bogue classique."
      },
      "da7a0289-3626-426e-9891-0956aeae5c41": {
        "a": "x est un entier en lecture seule qui ne peut pas être réaffecté",
        "q": "Que signifie `const int x = 5;` ?",
        "wrong": [
          "x est un pointeur",
          "x peut changer une fois, quand le programme lui affecte une nouvelle valeur plus tard",
          "x est global"
        ],
        "x": "const attrape les mutations accidentelles à la compilation."
      },
      "f43d3637-1c00-4ce0-975c-61ced9aeffdf": {
        "a": "int (3) — la division entière tronque",
        "q": "Quel est le type de résultat de `7 / 2` en C++ ?",
        "wrong": [
          "double 3.5, parce que la division produit toujours un décimal",
          "float 3.0",
          "Une erreur de compilation, parce que la division de deux entiers est interdite"
        ],
        "x": "Utilisez 7.0 / 2 pour obtenir un double (3.5)."
      }
    },
    "summary": "Types fondamentaux, const, auto et opérateurs.",
    "title": "Types, variables et opérateurs"
  }
};
