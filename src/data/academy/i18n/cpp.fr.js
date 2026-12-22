// Traduction fr-FR (français de France, registre « vous ») du deck
// C++ cpp-basics (1 deck, 10 cartes, 2 puzzles) — tranche cartes du
// 2026-12-22, qui accompagne la leçon C++ traduite (1/9). SOURCE
// D'AUTEUR UNIQUEMENT : lue par scripts/export-content.mjs via
// cardsI18n.js ; ne jamais importer depuis le code de l'application
// (les réponses premium ne doivent pas entrer dans le bundle
// public). Règle de l'UUID partagé : chaque traduction recouvre
// l'UUID anglais de la même carte (la progression est clé par
// UUID), jamais un nouvel UUID ni un rev augmenté. Commandes, code
// et acronymes restent en anglais. Rangs de longueur de la bonne
// réponse quasi uniformes, dans le garde-fou 20–30 % de
// l'exportateur. Titre et résumé repris de la tranche catalogue.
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
  }
};
