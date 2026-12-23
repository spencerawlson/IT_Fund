// Traduction fr-FR (français de France, registre « vous ») des decks
// Rust (8 decks, 80 cartes, 3 puzzles) — tranche cartes du
// 2026-12-23, qui accompagne les leçons Rust traduites (8/8).
// SOURCE D'AUTEUR UNIQUEMENT : lue par scripts/export-content.mjs
// via cardsI18n.js ; ne jamais importer depuis le code de
// l'application (les réponses premium ne doivent pas entrer dans le
// bundle public). Règle de l'UUID partagé : chaque traduction
// recouvre l'UUID anglais de la même carte (la progression est clé
// par UUID), jamais un nouvel UUID ni un rev augmenté. Commandes,
// code et acronymes restent en anglais. Rangs de longueur de la
// bonne réponse uniformes (20/20/20/20), dans le garde-fou 20–30 %
// de l'exportateur. Titres et résumés repris de la tranche
// catalogue.
// Authoring source only — exporter-read; shared-UUID overlays, see cardsI18n.js.
export default {
  "rust-basics": {
    "cards": {
      "24b1fbb0-3a25-4511-aa33-5fb6eaa4aa8a": {
        "a": "Il compile le projet et exécute le binaire résultant, dans le cas présent",
        "q": "Que fait `cargo run` ?",
        "wrong": [
          "Il compile seulement le projet dans target/ sans jamais l'exécuter, dans la plupart des projets et des configurations courantes",
          "Il publie la crate sur crates.io pour les autres développeurs, dans la plupart des projets et des configurations courantes",
          "Il formate le code"
        ],
        "x": "cargo build compile seulement ; cargo check vérifie les types vite sans compilation complète."
      },
      "35e73a32-bcd7-4576-a550-e3998be4e511": {
        "a": "Une vérification rapide des types/emprunts sans produire de binaire, comme attendu",
        "q": "Que vous apporte `cargo check` par rapport à `cargo build` ?",
        "wrong": [
          "Il lance la suite de tests complète et rapporte quels tests ont réussi ou échoué",
          "Il formate le code",
          "Il publie"
        ],
        "x": "Idéal pour une boucle édition-compilation serrée."
      },
      "54d1bf02-02be-4363-9a3d-3de9f913b88a": {
        "a": "L'outil de compilation et gestionnaire de paquets de Rust",
        "q": "Qu'est-ce que Cargo ?",
        "wrong": [
          "Le compilateur Rust lui-même, invoqué directement sans Cargo",
          "Un linter",
          "Un framework web pour construire des applications Rust, dans la plupart des projets et des configurations courantes"
        ],
        "x": "cargo new / build / run / test pilotent la plupart des flux de travail."
      },
      "7aad606e-a713-4ffe-89d3-aec1ec16a34e": {
        "a": "cargo new <name>",
        "q": "Comment créez-vous un nouveau projet ?",
        "wrong": [
          "rustc new (la variante courante)",
          "cargo init --bin seulement",
          "rust create (pour cette application)"
        ],
        "x": "Il échafaude Cargo.toml et src/main.rs."
      },
      "8853dde2-3b5c-4c15-880f-60b224b662a2": {
        "a": "Cargo.toml",
        "q": "Quel fichier liste les dépendances d'un projet ?",
        "wrong": [
          "package.json",
          "go.mod",
          "requirements.txt"
        ],
        "x": "Cargo.lock épingle les versions exactes pour des compilations reproductibles."
      },
      "8a4be4ed-ff48-4712-af49-ff5ea21bb98d": {
        "a": "La sûreté mémoire sans ramasse-miettes, imposée à la compilation",
        "q": "Quelle est la promesse principale de Rust ?",
        "wrong": [
          "Le runtime le plus rapide possible, sans aucune garantie sur la mémoire",
          "Un typage dynamique avec des contrôles effectués seulement à l'exécution",
          "La mémoire automatique via un GC"
        ],
        "x": "Le système de propriété empêche l'use-after-free et les conditions de course."
      },
      "98a03d9e-f200-4b8f-8e75-70dd774dd6fe": {
        "a": "println!(\"text\")",
        "q": "Comment affichez-vous une ligne en Rust ?",
        "wrong": [
          "print(\"text\"), sur cette base",
          "println(\"text\"), dans le cas décrit",
          "console.log(\"text\")"
        ],
        "x": "println! est une macro — notez le point d'exclamation."
      },
      "a4e0e93f-0a14-4dec-b368-467270d69b32": {
        "a": "C'est une macro, pas une fonction (dans l'ensemble)",
        "q": "Pourquoi `println!` s'écrit-il avec un `!` ?",
        "wrong": [
          "Il renvoie une erreur que l'appelant doit gérer explicitement",
          "Il est unsafe et exige un bloc spécial pour être utilisé",
          "Il nie la sortie avant de l'afficher sur le terminal"
        ],
        "x": "Les macros s'étendent à la compilation et peuvent prendre des arguments variables/des chaînes de format."
      },
      "c9bf0163-c3d0-4a00-9f5a-4f450402919d": {
        "a": "Par un point-virgule ; la dernière expression sans point-virgule est la valeur du bloc",
        "q": "Comment les instructions se terminent-elles en Rust ?",
        "wrong": [
          "Par un saut de ligne ; les points-virgules sont optionnels",
          "Jamais",
          "Seulement dans les fonctions"
        ],
        "x": "Rust est orienté expressions."
      },
      "df7e7a00-76b3-47ee-aec0-cf5ead9b3fb2": {
        "a": "crates.io, le registre de paquets Rust",
        "q": "D'où viennent les crates communautaires ?",
        "wrong": [
          "npm, le registre de paquets de l'écosystème JavaScript",
          "PyPI, le registre de paquets de l'écosystème Python",
          "La bibliothèque standard seulement, sans paquets extérieurs permis dans aucun projet Rust"
        ],
        "x": "Ajoutez-en une avec cargo add <crate>."
      }
    },
    "puzzles": {
      "197b5ac4-8621-458f-82bb-355eee02f7d2": {
        "prompt": "Combien de valeurs l'intervalle 0..5 produit-il ?",
        "x": "0..5 exclut la fin : 0, 1, 2, 3, 4 — cinq valeurs. Utilisez 0..=5 pour l'inclusif."
      },
      "3a988444-4cc7-4d95-9635-427d09173e93": {
        "items": [
          "cargo new app",
          "écrire le code dans src/main.rs",
          "cargo check",
          "cargo run"
        ],
        "prompt": "Ordonnez le flux de travail Cargo pour exécuter un nouveau programme Rust.",
        "x": "Échafaudez le projet, écrivez le code, vérifiez vite qu'il compile/emprunte, puis compilez-et-exécutez."
      }
    },
    "summary": "Ce qu'est Rust, la chaîne d'outils et « hello world ».",
    "title": "Bases et Cargo"
  },
  "rust-concurrency": {
    "cards": {
      "01cf0620-3c9b-455a-bd84-d4ad5538f47b": {
        "a": "Pour les opérations que le compilateur ne peut pas vérifier (pointeurs bruts, FFI, certaines astuces de bas niveau)",
        "q": "Quand le mot-clé `unsafe` est-il nécessaire ?",
        "wrong": [
          "Pour toute la concurrence, puisque chaque lancement de fil et chaque envoi de canal exige son propre bloc unsafe",
          "Pour accélérer n'importe quel code, dans le cadre des pratiques d'exploitation standard, tel que typiquement implémenté",
          "Jamais utilisable"
        ],
        "x": "Il rétrécit, ne désactive pas, les contrôles — gardez les blocs unsafe petits et audités."
      },
      "0303ce8d-9469-42cd-b4a7-ab5a105282b8": {
        "a": "Arc<Mutex<T>> — comptage de références atomique plus un mutex",
        "q": "Comment partagez-vous l'état mutable entre fils en sécurité ?",
        "wrong": [
          "Un mut static global, une seule variable partagée que chaque fil lit et écrit directement",
          "Rc<RefCell<T>>",
          "Juste &mut entre fils, tel que typiquement implémenté en pratique, en usage normal"
        ],
        "x": "Arc partage la propriété ; Mutex garde l'accès."
      },
      "2627f1be-2434-4d5a-b21a-be7fb9bf4cee": {
        "a": "Il élimine des classes entières de bogues (use-after-free, dépassement de tampon, conditions de course) dès la compilation",
        "q": "Pourquoi Rust est-il attrayant pour le code système sensible à la sécurité ?",
        "wrong": [
          "Il tourne dans une machine virtuelle en bac à sable qui bloque l'accès mémoire unsafe",
          "Il désactive les contrôles de limites",
          "Il n'a pas de pointeurs"
        ],
        "x": "Les bogues de sûreté mémoire sont une énorme part des CVE en C/C++."
      },
      "40c9069e-f587-44ce-8b51-fc5094f83d5c": {
        "a": "thread::spawn(|| { ... })",
        "q": "Comment lancez-vous un fil ?",
        "wrong": [
          "go func(), le mot-clé qui lance une goroutine légère en arrière-plan",
          "async spawn (dans ce système)",
          "new Thread(), comme pratique standard"
        ],
        "x": "Joignez la poignée pour l'attendre."
      },
      "9e31daf6-2a12-4100-b91a-d3a078ce917e": {
        "a": "De façon déterministe via la propriété : une valeur est détruite (Drop) quand son propriétaire quitte la portée",
        "q": "Comment Rust libère-t-il la mémoire sans GC ?",
        "wrong": [
          "Un GC en arrière-plan, un fil collecteur qui balaie les valeurs inaccessibles pendant que le programme continue de tourner",
          "free() manuel",
          "Le comptage de références partout, dans des conditions de production typiques, dans la plupart des environnements"
        ],
        "x": "Comme RAII ; prévisible, sans pauses."
      },
      "c44f63ee-abba-4ba6-a019-253082e0bfc2": {
        "a": "Send : la propriété peut passer à un autre fil ; Sync : une référence peut être partagée entre fils",
        "q": "Que signifient les traits marqueurs Send et Sync ?",
        "wrong": [
          "Send : une valeur peut être sérialisée ; Sync : elle peut être synchronisée sur le réseau",
          "Des marqueurs async",
          "Des traits de réseautage"
        ],
        "x": "Le compilateur les utilise pour imposer la sûreté entre fils."
      },
      "e0af9fe0-8430-4de6-9078-2420dfb4c8be": {
        "a": "Pour transférer la propriété des variables capturées dans le fil, dans une configuration typique",
        "q": "Pourquoi utiliser souvent `move` avec une fermeture de fil ?",
        "wrong": [
          "Pour les copier, dupliquant chaque variable capturée pour que le fil obtienne sa propre version",
          "Pour le rendre async",
          "C'est cosmétique"
        ],
        "x": "Assure que les données survivent à l'emprunt entre fils."
      },
      "e50eb6cf-ee7c-4174-9d2a-3b211986e6dd": {
        "a": "Les règles de propriété/emprunt rejettent les conditions de course dès la compilation",
        "q": "Que signifie « concurrence sans crainte » en Rust ?",
        "wrong": [
          "Il n'y a pas de fils",
          "Un ordonnanceur d'exécution corrige les courses",
          "Les verrous sont automatiques"
        ],
        "x": "Beaucoup de bogues de concurrence deviennent des erreurs de compilation."
      },
      "e6100082-2bd3-49c8-9cfd-43537bb138c1": {
        "a": "std::sync::mpsc (multi-producteur, mono-consommateur), comme pratique standard",
        "q": "Quel est le type de canal de Rust pour le passage de messages ?",
        "wrong": [
          "Les canaux Go, les files de messages intégrées que les goroutines utilisent pour passer des valeurs",
          "Pipe",
          "Queue<T>"
        ],
        "x": "tx.send(v) et rx.recv() déplacent des valeurs entre fils."
      },
      "eddbeeb1-721b-4103-a7a4-248927a9711d": {
        "a": "Arc utilise le comptage de références atomique et est sûr entre fils (Send + Sync) ; Rc ne l'est pas",
        "q": "Pourquoi Arc plutôt que Rc entre fils ?",
        "wrong": [
          "Rc utilise le comptage de références atomique et est sûr entre fils ; Arc est monofil",
          "Rc est plus rapide et sûr",
          "Arc est monofil"
        ],
        "x": "Rc est pour le partage monofil seulement."
      }
    },
    "summary": "Fils d'exécution, état partagé et absence de conditions de course dès la compilation.",
    "title": "Concurrence sans crainte et sécurité"
  },
  "rust-control-functions": {
    "cards": {
      "06cf464b-4db4-46d8-afc9-419a9ee819e8": {
        "a": "Oui — les motifs peuvent déstructurer et lier, par ex. Some(x) lie x",
        "q": "`match` peut-il lier des parties de la valeur filtrée ?",
        "wrong": [
          "Non",
          "Seulement des littéraux, si bien qu'un motif ne peut jamais extraire une valeur de la chose filtrée",
          "Seulement avec if let"
        ],
        "x": "Déstructuration puissante et exhaustive."
      },
      "3facc330-4797-4937-8f4b-614e8ad2618b": {
        "a": "Au matching concis d'un seul motif, en ignorant le reste",
        "q": "À quoi sert `if let` ?",
        "wrong": [
          "Un ternaire, la courte expression if-else qui choisit l'une de deux valeurs en une ligne",
          "Une boucle",
          "Déclarer une fermeture, telle que couramment configurée en production, telle que couramment comprise"
        ],
        "x": "Par ex. if let Some(x) = opt { ... }."
      },
      "4bbd662c-e5b4-4ea7-ba45-192cca3feff3": {
        "a": "0, 1, 2, 3, 4 (fin exclue)",
        "q": "Qu'inclut l'intervalle `0..5` ?",
        "wrong": [
          "0 à 5, incluant la valeur de fin comme dernier élément de l'intervalle",
          "1 à 5 (dans une configuration typique)",
          "Juste 0 et 5 (pour ce service)"
        ],
        "x": "Utilisez 0..=5 pour un intervalle inclusif."
      },
      "50c5a3d7-51fa-495e-9282-01435c1d0242": {
        "a": "Ils doivent être exhaustifs — chaque cas possible géré",
        "q": "Qu'exige `match` de ses bras ?",
        "wrong": [
          "Seulement les cas courants, laissant les cas rares ou inattendus que le programme ignore en sécurité",
          "Un défaut est optionnel, dans un environnement de production typique, dans cet environnement",
          "Au plus 2 bras, tels que couramment configurés en production, à des fins pratiques"
        ],
        "x": "Utilisez _ comme attrape-tout."
      },
      "7a267821-66e3-4151-a035-36dbb249e241": {
        "a": "break value; — loop est une expression",
        "q": "Comment renvoyez-vous une valeur depuis un `loop` ?",
        "wrong": [
          "return dans loop, qui rend la valeur depuis la fonction englobante d'un coup",
          "yield value (pour la plupart des charges de production)",
          "Les boucles ne peuvent pas renvoyer de valeurs (dans ce processus)"
        ],
        "x": "Par ex. let r = loop { break 10; };"
      },
      "9221076c-1ecb-4afb-8a51-401ba1ba86cc": {
        "a": "loop (infinie), while, et for (sur un itérateur/intervalle), en principe",
        "q": "Quelles sont les trois formes de boucle de Rust ?",
        "wrong": [
          "Juste for, la seule forme de boucle que Rust fournit pour répéter un bloc de code",
          "for et do-while, les deux formes héritées des langages de la famille C, dans la plupart des projets et des configurations courantes",
          "while et goto, pour sauter directement à une étiquette dans le code, dans la plupart des projets et des configurations courantes"
        ],
        "x": "for x in 0..5 itère un intervalle."
      },
      "ae5d89de-3205-44be-ab04-2bd098b4a3ab": {
        "a": "Oui — il renvoie une valeur : let n = if cond { 1 } else { 2 };",
        "q": "`if` est-il une expression en Rust ?",
        "wrong": [
          "Non, seulement une instruction",
          "Seulement quand il est utilisé dans une boucle",
          "Seulement avec return"
        ],
        "x": "Les deux branches doivent avoir le même type."
      },
      "d54b923a-b1ca-43a4-be2b-21faa3cd6edf": {
        "a": "Le type unité () — effectivement rien",
        "q": "Que renvoie une fonction sans `-> Type` ?",
        "wrong": [
          "`null`, comme dans la plupart des langages de la famille C (dans cet environnement)",
          "`0`, l'entier par défaut (dans la plupart des configurations)",
          "Une erreur de compilation sauf si la fonction se termine par `return`"
        ],
        "x": "Comme void ailleurs."
      },
      "df5997ad-6151-44f8-86d1-e49607d6c94a": {
        "a": "Une expression s'évalue en une valeur ; une instruction non. Ajouter ; transforme une expression en instruction",
        "q": "Quelle est la différence entre une expression et une instruction ?",
        "wrong": [
          "Une instruction s'évalue en une valeur ; une expression non. Ajouter ; transforme une instruction en expression, comme attendu",
          "Les instructions renvoient toujours des valeurs que l'on peut assigner à une variable, dans la plupart des projets et des configurations courantes",
          "Les expressions se terminent toujours par un point-virgule, comme les instructions, dans la plupart des projets et des configurations courantes"
        ],
        "x": "C'est pourquoi la dernière ligne d'un bloc n'a pas de point-virgule."
      },
      "e35d401b-61c1-45cb-8133-5ba27ffc00d7": {
        "a": "Comme l'expression finale sans point-virgule, ou avec `return` (dans l'ensemble)",
        "q": "Comment une fonction renvoie-t-elle une valeur ?",
        "wrong": [
          "Seulement avec une instruction return explicite",
          "Via un paramètre de sortie",
          "En l'affichant"
        ],
        "x": "Le type de retour suit -> ."
      }
    },
    "summary": "if/loop/match comme expressions, et les fonctions.",
    "title": "Flux de contrôle et fonctions"
  },
  "rust-errors": {
    "cards": {
      "0b2c63de-25a3-442d-9fd2-b2d1020be0ec": {
        "a": "Iterator (via IntoIterator), pour l'usage général",
        "q": "Quel trait alimente `for x in collection` ?",
        "wrong": [
          "Loopable, le trait marqueur qu'un type implémente pour fonctionner dans une boucle for",
          "Range",
          "Index"
        ],
        "x": "Les adaptateurs comme map/filter/collect se composent paresseusement."
      },
      "1d79baa2-42c8-4e8f-941b-b71c7386e294": {
        "a": "Il panique (plante) — il extrait la valeur seulement sur Ok/Some, pour ce service",
        "q": "Que fait `.unwrap()` sur un Err/None ?",
        "wrong": [
          "Il renvoie un défaut, une valeur de repli que le programme continue d'utiliser quand le résultat manque",
          "Il renvoie null",
          "Il journalise et continue, dans le cadre des pratiques d'exploitation standard, pour la plupart des charges"
        ],
        "x": "Bien pour les prototypes ; préférez ? ou match dans le vrai code."
      },
      "507d3790-4af5-4787-833b-e65d350db0f0": {
        "a": "String est une chaîne UTF-8 possédée et extensible ; &str est une tranche de chaîne empruntée",
        "q": "Quelle est la différence entre String et &str ?",
        "wrong": [
          "&str est une chaîne UTF-8 possédée et extensible ; String est une tranche de chaîne empruntée, dans le cas présent",
          "&str est possédée",
          "String est de taille fixe, dans une configuration de production conventionnelle, dans un environnement typique"
        ],
        "x": "Les paramètres de fonction prennent habituellement &str."
      },
      "7e3efc19-01a5-4cb3-b638-712c9f11575e": {
        "a": "Il renvoie tôt avec l'Err/None si un Result/Option n'est pas Ok/Some, sinon il le déballe",
        "q": "Que fait l'opérateur `?` ?",
        "wrong": [
          "Il affirme non-null",
          "Il attrape une panique",
          "Il ignore l'erreur et continue avec une valeur par défaut"
        ],
        "x": "Propagation d'erreurs propre sans code répétitif."
      },
      "8359394f-eb65-4d88-aa20-bac95691984b": {
        "a": "Vec<T>",
        "q": "Quel type est un tableau extensible ?",
        "wrong": [
          "Array [T; N]",
          "List<T>",
          "Slice"
        ],
        "x": "push pour ajouter ; indexer une mauvaise position panique, .get renvoie Option."
      },
      "89cb327c-bbf5-4b20-bdc0-d841bdd7129b": {
        "a": "HashMap<K, V> (dans la pratique standard)",
        "q": "Quel type est une table de hachage ?",
        "wrong": [
          "Dict<K, V>, le type dictionnaire générique que Rust fournit pour le stockage clé-valeur",
          "Map<K,V>",
          "Object"
        ],
        "x": "Lire une clé renvoie une Option."
      },
      "8aec9987-966f-422e-a0c6-8c9b73a583e7": {
        "a": "Il panique avec VOTRE message, rendant l'échec plus facile à diagnostiquer, dans l'ensemble",
        "q": "En quoi `.expect(\"msg\")` est-il meilleur que `.unwrap()` ?",
        "wrong": [
          "Il ne panique jamais, renvoyant plutôt un repli sûr chaque fois que la valeur s'avère manquante",
          "Il renvoie le message, tel que typiquement implémenté en pratique, en règle générale",
          "Il réessaie"
        ],
        "x": "Toujours une panique — à utiliser délibérément."
      },
      "9b0fbb78-579e-45be-b538-e5fd59a34750": {
        "a": "Utilisez .get(i), qui renvoie Option<&T>",
        "q": "Comment indexez-vous un Vec en sécurité sans risquer une panique ?",
        "wrong": [
          "v.at(i), l'accesseur vérifié aux limites qui renvoie une option au lieu de paniquer",
          "v.index(i), dans un environnement de production typique, par ce moyen",
          "Juste v[i], tel que typiquement implémenté en pratique, dans la plupart des configurations"
        ],
        "x": "v[i] panique hors limites."
      },
      "a3d2d467-3c02-472f-8f56-3e9c9f0fc574": {
        "a": "Chaque élément par référence partagée, laissant v utilisable ensuite, dans ce contexte",
        "q": "Qu'emprunte l'itération avec `for x in &v` ?",
        "wrong": [
          "Il déplace chaque élément, prenant la propriété de chaque item hors du vecteur pendant l'itération",
          "Il copie tout le Vec, dans le cadre des pratiques d'exploitation standard, tel que normalement configuré",
          "Il consomme v"
        ],
        "x": "Utilisez &mut v pour muter les éléments."
      },
      "f5d63e89-0d9f-4a87-9385-ce506a46c511": {
        "a": "Pour les bogues/invariants irrécupérables, pas pour les erreurs attendues et gérables",
        "q": "Quand devriez-vous appeler `panic!` ?",
        "wrong": [
          "Pour chaque erreur, si bien que même les échecs attendus comme un fichier manquant plantent le programme d'un coup",
          "Au lieu de renvoyer, dans le cadre des pratiques d'exploitation standard, dans un environnement typique",
          "Pour journaliser un avertissement"
        ],
        "x": "Les erreurs attendues devraient être Result."
      }
    },
    "summary": "Vec, String, HashMap, Result et l'opérateur ?.",
    "title": "Collections et gestion des erreurs"
  },
  "rust-ownership": {
    "cards": {
      "4080fce1-a8f2-4242-bc43-966562e09d81": {
        "a": "Une référence vers une mémoire libérée/hors de portée — Rust la rejette à la compilation",
        "q": "Qu'est-ce qu'une référence pendante, et Rust en permet-il une ?",
        "wrong": [
          "Permise avec unsafe seulement, dans les conditions décrites ici, sur cette base",
          "Permise, c'est un avertissement, si bien que le compilateur laisse le programme tourner et signale seulement la référence risquée",
          "Courante et fine"
        ],
        "x": "Les durées de vie garantissent qu'une référence ne survit jamais à ses données."
      },
      "489bc4bb-59ba-4a4b-9c56-f03eb3df89a5": {
        "a": "Ils implémentent le trait Copy, si bien qu'ils sont copiés à bas coût, pas déplacés",
        "q": "Pourquoi les entiers ne se déplacent-ils PAS à l'assignation ?",
        "wrong": [
          "Ce sont des références, des vues empruntées dans une mémoire possédée ailleurs dans le programme",
          "Rust copie tout, tel que couramment configuré en production, tel que normalement configuré",
          "Les entiers sont immuables, dans le cadre des pratiques d'exploitation standard, pour cette configuration"
        ],
        "x": "Les types Copy vivent entièrement sur la pile."
      },
      "4cd37525-2419-4f5d-b8d5-aad6c1d7f2c9": {
        "a": "Chaque valeur a un propriétaire ; il y a un propriétaire à la fois ; quand le propriétaire sort de portée, la valeur est détruite, dans des conditions d'exploitation ordinaires",
        "q": "Quelles sont les trois règles de propriété ?",
        "wrong": [
          "Les valeurs peuvent avoir beaucoup de propriétaires ; la mémoire est libérée quand le dernier propriétaire finit de l'utiliser",
          "La mémoire est manuelle",
          "Un GC possède tout"
        ],
        "x": "Cela libère la mémoire de façon déterministe, sans GC."
      },
      "5f737f39-4d48-477d-9202-d5d7ce4907ca": {
        "a": "À tout moment : soit UNE référence mutable OU n'importe quel nombre de références immuables — pas les deux, dans le cadre de l'administration de routine",
        "q": "Quelle est la règle d'emprunt sur la mutabilité ?",
        "wrong": [
          "N'importe quel nombre de références mutables, tant qu'aucune immuable n'existe",
          "Une seule référence au total",
          "Aucune référence permise"
        ],
        "x": "Cela empêche les conditions de course dès la compilation."
      },
      "659209af-ac98-47ff-a5ff-30a50a878400": {
        "a": "Un emprunt mutable exclusif — un seul peut exister à la fois",
        "q": "Qu'est-ce que `&mut x` ?",
        "wrong": [
          "Une copie que vous pouvez éditer, une valeur possédée séparée qui laisse la liaison d'origine intacte",
          "Un emprunt partagé",
          "Un déplacement"
        ],
        "x": "Vous laisse modifier sans posséder."
      },
      "961f9202-e730-4e00-8270-9d0c9b066b00": {
        "a": "La passe du compilateur qui impose les règles d'emprunt/de durée de vie",
        "q": "Qu'est-ce que le borrow checker ?",
        "wrong": [
          "Un GC d'exécution, un collecteur en arrière-plan qui libère la mémoire pendant que le programme tourne",
          "Un linter que vous pouvez désactiver, dans des conditions de production typiques, tel que couramment configuré",
          "Un profileur"
        ],
        "x": "Il rejette les références pendantes et l'aliasing+mutation à la compilation."
      },
      "c1817070-ecbd-404e-b605-5cb7fc457bb3": {
        "a": "Une référence que vous pouvez utiliser sans prendre la propriété",
        "q": "Que vous donne l'emprunt (`&x`) ?",
        "wrong": [
          "Une copie, une seconde valeur possédée détenant les mêmes données que la liaison d'origine",
          "La propriété",
          "Un déplacement"
        ],
        "x": "Le propriétaire garde la valeur ; l'emprunt ne doit pas lui survivre."
      },
      "cec98162-923f-4ae3-97f1-a9f0705fc591": {
        "a": "La propriété se DÉPLACE vers b ; a n'est plus utilisable",
        "q": "Que se passe-t-il sur `let b = a;` quand a est une String ?",
        "wrong": [
          "a est copiée, si bien que les deux liaisons continuent de fonctionner avec leurs propres données du tas indépendantes",
          "Les deux partagent et mutent (tel que couramment décrit)",
          "a devient null, tel que couramment configuré en production, en termes généraux"
        ],
        "x": "Utiliser a ensuite est une erreur de compilation (aucune copie superficielle des données du tas)."
      },
      "ea3c423e-75cf-4986-90e6-7ed895aa0136": {
        "a": "Une région de compilation pendant laquelle une référence est valide ; parfois annotée 'a",
        "q": "Qu'est-ce qu'une durée de vie ?",
        "wrong": [
          "Un minuteur d'exécution, un compte à rebours qui démarre quand une référence est créée et la libère à zéro",
          "Un fil",
          "Une génération de GC"
        ],
        "x": "La plupart sont inférées ; les annotations relient les durées de vie des entrées/sorties."
      },
      "ee7f7b62-4f7b-46d4-9048-c3d3169f46b1": {
        "a": "Appelez .clone() explicitement (la forme standard)",
        "q": "Comment copiez-vous profondément des données du tas quand vous avez vraiment besoin de deux propriétaires ?",
        "wrong": [
          "Assignez-la simplement, en laissant la nouvelle liaison reprendre la même allocation du tas",
          "Utilisez &",
          "copy()"
        ],
        "x": "Clone est explicite pour que les copies ne soient jamais cachées/accidentelles."
      }
    },
    "puzzles": {
      "c2d5b77a-d759-4533-8ecd-c863d85bdfb7": {
        "items": [
          "N'importe quel nombre de références immuables &T",
          "Exactement une référence mutable &mut T",
          "Jamais les deux en même temps"
        ],
        "prompt": "Ordonnez les règles d'emprunt de la plus permissive à la moins permissive par nombre.",
        "x": "Partagez librement OU mutez exclusivement — le compilateur interdit l'aliasing et la mutation ensemble, ce qui empêche les conditions de course."
      }
    },
    "summary": "L'idée centrale de Rust : qui possède la mémoire, et les règles d'emprunt.",
    "title": "Propriété et emprunt"
  },
  "rust-structs-enums": {
    "cards": {
      "0b451aad-d997-458d-8058-5e3b1470a62d": {
        "a": "Une structure avec des champs positionnels sans nom, par ex. struct Pair(i32, i32)",
        "q": "Qu'est-ce qu'une structure tuple ?",
        "wrong": [
          "Un tuple, un simple groupe ordonné de valeurs sans nom de structure enveloppé autour",
          "Une énumération",
          "Une structure nommée"
        ],
        "x": "Accès par .0, .1."
      },
      "2cb6052b-f02b-4180-8d22-d4879bb0751f": {
        "a": "Il exécute le bloc avec x lié seulement quand opt est Some, dans de nombreux cas",
        "q": "Que fait `if let Some(x) = opt` ?",
        "wrong": [
          "Il s'exécute toujours, exécutant le bloc que l'option détienne une valeur ou soit vide",
          "Il déclare x globalement, dans un environnement de production typique, dans la plupart des configurations",
          "Il panique sur None, dans les conditions décrites ici, dans ce contexte"
        ],
        "x": "Une alternative concise à un match complet."
      },
      "2dc47bd1-b2a6-426d-b930-c873b355fd95": {
        "a": "L'absence est modélisée par Option, si bien que vous ne pouvez pas utiliser accidentellement une valeur manquante",
        "q": "Pourquoi n'y a-t-il pas de null en Rust ?",
        "wrong": [
          "Il y a null, mais seulement pour les types pointeurs",
          "null est unsafe seulement",
          "Il utilise 0 à la place"
        ],
        "x": "L'« erreur à un milliard de dollars » est conçue hors du langage."
      },
      "3cb9343b-6bc0-4de8-ae56-552528fbaea3": {
        "a": "Dans un bloc impl : impl Point { fn dist(&self) -> f64 { ... } }, pour ce service",
        "q": "Comment ajoutez-vous des méthodes à une structure ?",
        "wrong": [
          "Dans le corps de la structure, après les champs",
          "Avec le mot-clé method",
          "Comme fonctions libres seulement"
        ],
        "x": "Les méthodes prennent self, &self ou &mut self."
      },
      "71fa8daa-ee6d-4038-92aa-7dab273dc8bc": {
        "a": "match — il est exhaustif, si bien qu'une variante manquée est une erreur de compilation, comme énoncé ici",
        "q": "Comment gérez-vous chaque variante d'énumération en sécurité ?",
        "wrong": [
          "Une chaîne de if, une série de conditions qui vérifie chaque variante à tour de rôle jusqu'à ce qu'une corresponde",
          "Un switch avec défaut, dans des conditions de production typiques, dans une configuration conventionnelle",
          "try/catch"
        ],
        "x": "Ajoutez des bras ou un attrape-tout _."
      },
      "77515e26-182d-452d-93fd-c052477b059b": {
        "a": "Null — c'est Some(T) ou None",
        "q": "Que remplace `Option<T>` ?",
        "wrong": [
          "Une exception, une erreur lancée que l'appelant attrape quand quelque chose tourne mal",
          "Un pointeur (dans ce déploiement)",
          "Un Result (pour ce déploiement)"
        ],
        "x": "Le compilateur vous force à gérer le cas None."
      },
      "82f3ea98-4a94-49e1-81e7-cf2a053c0924": {
        "a": "Non — les champs doivent tous être initialisés (ou dériver/implémenter Default), pour cette plateforme",
        "q": "Une structure Rust a-t-elle automatiquement un état null/par défaut ?",
        "wrong": [
          "Oui, tous zéros, si bien que chaque champ démarre à zéro ou à sa valeur vide sans aucune configuration",
          "Oui, null",
          "Seulement pour les nombres"
        ],
        "x": "Aucune mémoire non initialisée."
      },
      "9eac4417-9a4c-4a00-922f-cf959cbf6ab0": {
        "a": "Un formatage de débogage automatique pour afficher la structure avec {:?}, en termes simples",
        "q": "Qu'obtenez-vous en dérivant `#[derive(Debug)]` ?",
        "wrong": [
          "La sérialisation en JSON, transformant la structure en chaîne JSON prête à envoyer ou stocker",
          "Un constructeur",
          "La sûreté entre fils"
        ],
        "x": "Dérivations courantes : Debug, Clone, PartialEq."
      },
      "a4159265-f36c-4fcd-bbfb-86230017f158": {
        "a": "Un type qui est l'une de plusieurs variantes, chacune pouvant détenir des données",
        "q": "Que modélise une énumération en Rust ?",
        "wrong": [
          "Seulement des constantes entières, un ensemble fixe d'étiquettes numérotées sans données attachées à aucune variante",
          "Une hiérarchie de classes",
          "Une map"
        ],
        "x": "Bien plus riche que les énumérations C."
      },
      "a924bc1c-7015-44fb-a16d-ef8ad9417c52": {
        "a": "Le succès Ok(T) ou l'échec Err(E)",
        "q": "Que représente `Result<T, E>` ?",
        "wrong": [
          "Une valeur nullable, soit un vrai résultat soit null quand aucun résultat n'a été produit",
          "Un résultat de fil seulement (pour cette plateforme)",
          "Un booléen (tel que normalement configuré)"
        ],
        "x": "Le principal type de retour d'erreur de Rust."
      }
    },
    "summary": "Modélisation des données avec les structures, les énumérations, Option et Result.",
    "title": "Structures, énumérations et motifs"
  },
  "rust-traits-generics": {
    "cards": {
      "1b20cb5d-51a1-4f48-a13b-146e95861e53": {
        "a": "Un ensemble de signatures de méthodes qu'un type peut implémenter — l'interface de Rust",
        "q": "Qu'est-ce qu'un trait ?",
        "wrong": [
          "Une classe de base dont les types héritent champs et méthodes",
          "Une structure",
          "Un module"
        ],
        "x": "impl Trait for Type fournit le comportement."
      },
      "4a5516e3-2620-40d7-9578-1b59fc875c2a": {
        "a": "Un ::default() qui produit une valeur zéro/vide sensée",
        "q": "Que vous donne le trait `Default` ?",
        "wrong": [
          "Le clonage, une méthode qui fait une copie profonde de la valeur chaque fois que le code en a besoin",
          "L'égalité",
          "L'ordre"
        ],
        "x": "Dérivez-le pour les structures simples."
      },
      "4d1f6e93-3643-4649-970f-314faa82e6c8": {
        "a": "Oui — les types peuvent les utiliser ou les remplacer",
        "q": "Un trait peut-il fournir des implémentations de méthodes par défaut ?",
        "wrong": [
          "Non, un trait liste seulement les signatures et chaque implémenteur doit écrire chaque méthode lui-même",
          "Seulement pour les structures (dans cette application)",
          "Seulement une méthode (dans des conditions normales)"
        ],
        "x": "Réduit la répétition entre implémenteurs."
      },
      "5fd58eb7-4454-476c-9d65-d742599e67e2": {
        "a": "Dans une clause where : fn f<T>(x: T) where T: Trait + Clone (dans l'usage quotidien)",
        "q": "Où les bornes de trait peuvent-elles s'écrire pour la lisibilité ?",
        "wrong": [
          "Seulement en ligne, écrites juste après le paramètre de type là où la fonction est déclarée",
          "Dans Cargo.toml",
          "Elles ne peuvent pas être déplacées, dans le cadre des pratiques d'exploitation standard, dans ce contexte"
        ],
        "x": "Pratique quand les bornes s'allongent."
      },
      "639a421e-f60c-4f7c-a713-4d02a382dc83": {
        "a": "Les constructions de haut niveau (génériques, itérateurs) se compilent en code aussi rapide que les équivalents écrits à la main, telles que typiquement implémentées en pratique",
        "q": "Qu'est-ce que l'« abstraction sans surcoût » ?",
        "wrong": [
          "Des abstractions qui ne coûtent rien à écrire parce que le compilateur les génère",
          "Aucun temps de compilation",
          "Un optimiseur d'exécution"
        ],
        "x": "Vous ne payez rien à l'exécution pour l'abstraction."
      },
      "655011ac-9916-4e9a-a16b-d15fd77a5cdf": {
        "a": "Il implémente automatiquement ces traits pour votre type",
        "q": "Que fait `#[derive(Clone, Debug)]` ?",
        "wrong": [
          "Il les importe, amenant Clone et Debug en portée pour que le code puisse les utiliser",
          "Il rend le type générique (dans la plupart des environnements)",
          "Il ajoute un constructeur (dans un environnement de production typique)"
        ],
        "x": "Évite d'écrire des impls répétitifs."
      },
      "795ec662-a84d-49f9-9b3b-1f4391f7dbd1": {
        "a": "Les génériques (impl/<T>) dispatchent statiquement ; les objets dyn Trait dispatchent à l'exécution via une vtable",
        "q": "Dispatch statique contre dynamique en Rust ?",
        "wrong": [
          "Rust n'a pas de dispatch dynamique",
          "Les objets dyn Trait dispatchent statiquement ; les génériques dispatchent à l'exécution via une vtable",
          "dyn est à la compilation"
        ],
        "x": "Le statique est plus rapide ; dyn permet les collections hétérogènes."
      },
      "b48539b7-1182-4d31-b7fe-3d8107bde5e0": {
        "a": "Comparer les valeurs avec == et !=",
        "q": "Qu'activent `PartialEq`/`Eq` ?",
        "wrong": [
          "Le tri, arrangeant les valeurs de la plus petite à la plus grande chaque fois qu'elles sont comparées",
          "Le hachage",
          "L'affichage"
        ],
        "x": "Dérivez-les pour comparer les structures champ par champ."
      },
      "c25c4c52-9272-482e-bc85-1a45c4005603": {
        "a": "Un objet trait alloué sur le tas pour le polymorphisme d'exécution",
        "q": "À quoi sert `Box<dyn Trait>` ?",
        "wrong": [
          "Une structure générique, un type avec un espace réservé que l'appelant remplit d'un type concret",
          "Un pointeur intelligent vers un nombre (tel que couramment configuré en production)",
          "Une poignée de fil, dans des conditions de production typiques, pour ce réseau"
        ],
        "x": "Laisse un Vec détenir différents types concrets partageant un trait."
      },
      "d39d0818-1f86-4820-9660-420643a5fbe7": {
        "a": "fn f<T: Trait>(x: T) accepte tout T qui implémente Trait (dans l'usage quotidien)",
        "q": "Comment fonctionnent les génériques plus les bornes de trait ?",
        "wrong": [
          "Des contrôles de type à l'exécution, inspectant le type concret pendant que le programme tourne pour choisir le code",
          "La réflexion",
          "Le dispatch dynamique toujours, dans les conditions décrites ici, dans ce réseau"
        ],
        "x": "Monomorphisé à la compilation — une abstraction sans surcoût."
      }
    },
    "summary": "Comportement partagé et abstraction sans surcoût.",
    "title": "Traits et génériques"
  },
  "rust-types": {
    "cards": {
      "069750d1-9e5e-4e6c-9af3-e8abdef31a2a": {
        "a": "Une valeur scalaire Unicode de 4 octets",
        "q": "De quel type est un `char` en Rust ?",
        "wrong": [
          "Un octet, exactement comme un char C détenant un seul caractère ASCII",
          "Une chaîne C (telle que typiquement déployée)",
          "Un petit int (dans cette architecture)"
        ],
        "x": "Pas un octet unique — c'est u8."
      },
      "4f25fd0b-c9f8-4ff8-b611-8ee3d9a2608f": {
        "a": "const est toujours immuable, exige une annotation de type, et est une constante de compilation",
        "q": "Quelle est la différence entre une liaison `let` et une `const` ?",
        "wrong": [
          "Elles sont identiques, si bien qu'une const peut être réassignée et qu'une liaison let n'a pas besoin d'annotation de type",
          "const peut être mutable, dans le cadre des pratiques d'exploitation standard, dans des conditions standard",
          "let doit être typée"
        ],
        "x": "let est une liaison normale ; les const utilisent SCREAMING_CASE."
      },
      "85e9b6c5-50db-405a-a6be-d06a6db33031": {
        "a": "Il panique",
        "q": "Que fait Rust si l'arithmétique entière déborde dans une compilation de débogage ?",
        "wrong": [
          "Il boucle silencieusement toujours",
          "Il renvoie null",
          "Il lance une exception que vous attrapez"
        ],
        "x": "Les compilations de production bouclent par défaut ; utilisez les méthodes checked/wrapping/saturating pour être explicite."
      },
      "97d0a5bf-3876-4595-a8c5-e1c628009684": {
        "a": "Un groupe ordonné de taille fixe de valeurs de types éventuellement différents, comme prévu",
        "q": "Qu'est-ce qu'un tuple ?",
        "wrong": [
          "Une liste extensible de valeurs qui peut changer de longueur à mesure que des éléments sont ajoutés ou retirés",
          "Une map",
          "Une structure avec noms, telle que typiquement implémentée en pratique, dans ces conditions"
        ],
        "x": "Accès par position : t.0, t.1."
      },
      "9ad0a8c7-3724-4404-9db5-702ee3035c59": {
        "a": "Non — vous devez convertir explicitement, par ex. `x as f64` ou .into()",
        "q": "Rust fait-il des conversions numériques implicites ?",
        "wrong": [
          "Oui, automatiquement, si bien qu'un i32 coule dans un f64 partout où le code mélange les deux types",
          "Seulement l'élargissement",
          "Seulement en arithmétique, dans les conditions décrites ici, à cette fin"
        ],
        "x": "Mélanger les types est sinon une erreur de compilation."
      },
      "a572cb19-c739-4ce2-9c1f-3568a8ad6706": {
        "a": "Non — `let x = 5;` est immuable ; ajoutez `mut` pour permettre les changements (la forme standard)",
        "q": "Les variables sont-elles mutables par défaut en Rust ?",
        "wrong": [
          "Oui, toujours mutables, si bien que toute liaison peut être réassignée à tout moment du programme",
          "Seuls les nombres sont immuables, dans les conditions décrites ici, pour ce déploiement",
          "Seulement avec const"
        ],
        "x": "L'immuabilité par défaut empêche une classe de bogues."
      },
      "a880b166-cae9-4ce4-a673-9f137ed541e2": {
        "a": "i8..i128 et u8..u128, plus isize/usize, dans le cas présent",
        "q": "À quoi ressemblent les types entiers signés/non signés de Rust ?",
        "wrong": [
          "Seulement int, un type entier unique qui grandit ou rétrécit pour toute valeur",
          "Seulement i64",
          "Dimensionnés dynamiquement"
        ],
        "x": "Le type entier par défaut est i32."
      },
      "b16844d3-033e-4e36-bb47-83f48e788057": {
        "a": "Inféré comme i32 depuis le littéral et l'usage",
        "q": "Quel est le type de `let x = 5;` ?",
        "wrong": [
          "Typé dynamiquement, le type décidé quand le programme s'exécute plutôt qu'à la compilation",
          "Toujours i64, dans les conditions décrites ici, en termes simples",
          "Non typé jusqu'à l'usage (dans un environnement typique)"
        ],
        "x": "Rust infère la plupart des types mais est typé statiquement et fortement."
      },
      "ed264a79-987c-410c-bdf1-3bd34762c04e": {
        "a": "Déclarer une nouvelle variable du même nom avec let, remplaçant la liaison précédente",
        "q": "Qu'est-ce que le « masquage » (shadowing) ?",
        "wrong": [
          "Muter la variable existante sur place, ce qui exige `mut`",
          "Une variable globale qui remplace une locale du même nom",
          "Cacher un champ de structure aux autres modules avec un modificateur privé"
        ],
        "x": "Il peut même changer le type ; différent de la mutation."
      },
      "fd967681-d6e9-4dc4-bb63-80330a033729": {
        "a": "let mut x = 5;",
        "q": "Comment rendez-vous une variable mutable ?",
        "wrong": [
          "var x = 5, le mot-clé que d'autres langages utilisent pour déclarer une variable changeante",
          "mutable x = 5 (pour l'usage général)",
          "let x! = 5 (en pratique)"
        ],
        "x": "Ensuite x peut être réassignée."
      }
    },
    "summary": "Immutabilité par défaut, types scalaires et masquage (shadowing).",
    "title": "Variables, types et mutabilité"
  }
};
