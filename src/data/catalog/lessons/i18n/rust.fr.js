// Traduction fr-FR (français de France, registre « vous ») des leçons
// Rust Programming (8/8 : rust-basics … rust-concurrency en ordre de
// leçons, complétée le 2026-12-23) — source d'auteur uniquement, lue
// par scripts/export-content.mjs. Ne jamais importer depuis le code
// de l'application : les corps premium traduits passent par l'API de
// contenu avec droit d'accès, comme l'anglais. Structure strictement
// parallèle à ../rust.js — le test de parité
// src/i18n/lessonI18n.test.js le vérifie. Les commandes, le code et
// les acronymes restent en anglais ; les commentaires et libellés
// sont traduits.

/** @type {Record<string, import('../../schema').LessonContent>} */
export default {
  "rust-basics": {
    "cheatSheet": [
      [
        "cargo new <name>",
        "Échafauder un projet (Cargo.toml + src/main.rs)"
      ],
      [
        "cargo build / run / check / test",
        "Compiler / compiler+exécuter / vérification rapide des types / lancer les tests"
      ],
      [
        "Cargo.toml",
        "Manifeste : métadonnées et dépendances"
      ],
      [
        "Cargo.lock",
        "Épingle les versions exactes des dépendances pour des compilations reproductibles"
      ],
      [
        "crates.io",
        "Registre communautaire de paquets ; ajout avec cargo add"
      ],
      [
        "println!(...)",
        "Une macro (notez le !), pas une fonction"
      ],
      [
        ";",
        "Transforme une expression en instruction ; à omettre sur la dernière ligne d'un bloc pour renvoyer sa valeur"
      ]
    ],
    "examples": [
      {
        "code": "// src/main.rs — créé par `cargo new hello`\nfn main() {\n    println!(\"Hello, world!\");\n}",
        "title": "Bonjour, Cargo"
      }
    ],
    "further_reading": [
      {
        "title": "The Rust Programming Language (The Book) — le livre de Rust",
        "url": "https://doc.rust-lang.org/book/"
      },
      {
        "title": "Get started with Rust — démarrer avec Rust",
        "url": "https://www.rust-lang.org/learn/get-started"
      },
      {
        "title": "Rust by Example — Rust par l'exemple",
        "url": "https://doc.rust-lang.org/rust-by-example/"
      }
    ],
    "learn": [
      {
        "body": [
          "Les bogues que Rust élimine n'ont rien d'exotique. Use-after-free, double-free, dépassements de tampon, conditions de course sur les données — ce sont les défaillances de sûreté mémoire derrière une énorme part des CVE dans les bases de code C et C++, année après année. La réponse de Rust, c'est le système de propriété : un ensemble de règles vérifiées à la compilation sur qui possède chaque morceau de mémoire et comment il peut être emprunté. Le compilateur — affectueusement surnommé le borrow checker — rejette les programmes qui les violeraient, si bien que le binaire qui finit par s'exécuter ne peut tout simplement pas contenir ces bogues.",
          "Le bénéfice est double. Vous obtenez des performances de type C sans ramasse-miettes, donc sans pauses de GC, ce qui explique la présence de Rust dans les systèmes d'exploitation, les moteurs de jeu, les navigateurs et les bases de données. Et vous l'obtenez sans le marché traditionnel de la programmation système : « soyez parfait ou soyez exploité ». Cette combinaison explique aussi pourquoi Rust relève du domaine 8 du CISSP : choisir un langage sûr en mémoire est un contrôle de sécurité logicielle."
        ],
        "heading": "La sûreté mémoire, imposée avant même l'exécution"
      },
      {
        "body": [
          "Vous n'invoquez presque jamais le compilateur Rust (`rustc`) directement. Cargo est à la fois l'outil de compilation, le gestionnaire de paquets, le lanceur de tests et le générateur de documentation — le point d'entrée unique de l'écosystème. `cargo new <name>` échafaude un projet avec `Cargo.toml` (votre manifeste : nom, version, dépendances) et `src/main.rs`. De là, les verbes quotidiens sont peu nombreux : `cargo build` compile, `cargo run` compile et exécute, `cargo test` lance vos tests, et `cargo check` vérifie les types et les emprunts sans produire de binaire — la boucle de retour rapide dans laquelle vous vivrez.",
          "Les dépendances viennent de crates.io, le registre communautaire, déclarées dans `Cargo.toml` et ajoutées avec `cargo add <crate>`. `Cargo.lock` épingle les versions exactes choisies, si bien que les compilations sont reproductibles d'une machine à l'autre — versionnez-le pour les applications, laissez-le de côté pour les bibliothèques. C'est cette discipline manifeste plus fichier de verrouillage qui fait que la machine de quelqu'un d'autre compile exactement ce que la vôtre a compilé."
        ],
        "heading": "Cargo : la porte d'entrée"
      },
      {
        "body": [
          "Votre premier programme Rust affiche avec `println!(\"text\")` — et le point d'exclamation compte. Il signale une macro, pas une fonction : du code qui s'étend à la compilation et peut accepter un nombre variable d'arguments et de chaînes de format. Vous rencontrerez d'autres macros (`vec!`, `format!`, `panic!`) ; le `!` est toujours l'indice.",
          "Rust est orienté expressions : presque tout s'évalue en une valeur. Un `if` renvoie une valeur, un bloc renvoie la valeur de sa dernière expression — et c'est là que le point-virgule gagne sa place. Terminez une ligne par `;` et vous avez une instruction, qui ne produit rien ; omettez-le sur l'expression finale et le bloc renvoie cette valeur. Les débutants se battent avec le compilateur à cause de points-virgules égarés pendant une semaine, puis n'y pensent plus jamais."
        ],
        "heading": "Macros, expressions et l'humble point-virgule"
      }
    ],
    "overview": [
      "Rust est un langage de programmation système dont la promesse principale tient en une phrase : la sûreté mémoire sans ramasse-miettes, imposée dès la compilation. Là où C vous remet une puissance brute en vous faisant confiance pour ne pas en abuser, et là où Go et Java paient une taxe d'exécution pour la sécurité, Rust déplace les contrôles dans le compilateur — des classes entières de bogues deviennent ainsi des erreurs de compilation au lieu d'incidents en production.",
      "Cette leçon couvre ce qu'est Rust, la chaîne d'outils Cargo qui est la porte d'entrée de tout projet Rust, et les petits détails — macros, expressions, points-virgules — qui donnent au langage une sensation différente dès le premier jour."
    ]
  },
  "rust-concurrency": {
    "cheatSheet": [
      [
        "thread::spawn(|| { ... })",
        "Lancer un fil ; joindre la poignée pour attendre"
      ],
      [
        "fermeture move",
        "Transfère la propriété des captures dans le fil"
      ],
      [
        "Arc<Mutex<T>>",
        "État mutable partagé sûr entre fils"
      ],
      [
        "Arc contre Rc",
        "Comptage de références atomique (sûr entre fils) contre monofil"
      ],
      [
        "Send / Sync",
        "Traits marqueurs : peut passer / peut partager entre fils"
      ],
      [
        "std::sync::mpsc",
        "Canaux multi-producteur, mono-consommateur"
      ],
      [
        "unsafe",
        "Pour les opérations invérifiables (pointeurs bruts, FFI) — à garder petit et audité"
      ],
      [
        "Destruction en fin de portée",
        "Libération déterministe (RAII) — ni GC, ni pauses"
      ]
    ],
    "examples": [
      {
        "code": "use std::sync::{Arc, Mutex};\nuse std::thread;\n\nlet counter = Arc::new(Mutex::new(0));\nlet c = Arc::clone(&counter);\nthread::spawn(move || {\n    *c.lock().unwrap() += 1;   // accès &mut, gardé par le mutex\n}).join().unwrap();",
        "title": "Partager l'état entre fils"
      }
    ],
    "further_reading": [
      {
        "title": "The Book — Fearless Concurrency (concurrence sans crainte)",
        "url": "https://doc.rust-lang.org/book/ch16-00-concurrency.html"
      },
      {
        "title": "Rust standard library — sync (synchronisation)",
        "url": "https://doc.rust-lang.org/std/sync/"
      },
      {
        "title": "Tokio tutorial — tutoriel Tokio",
        "url": "https://tokio.rs/tokio/tutorial"
      }
    ],
    "learn": [
      {
        "body": [
          "Lancer un fil tient en un appel — `thread::spawn(|| { ... })` — renvoyant une poignée que vous pouvez `join`. Les fermetures passées aux fils ont habituellement besoin de `move`, transférant la propriété des variables capturées dans le fil pour que les données survivent à coup sûr à tout emprunt traversant la frontière du fil. Pour communiquer, Rust préfère le passage de messages : les canaux `std::sync::mpsc` laissent les fils s'envoyer des valeurs possédées (`tx.send(v)`, `rx.recv()`), et la devise capture la philosophie — ne communiquez pas en partageant la mémoire ; partagez la mémoire en communiquant."
        ],
        "heading": "Des fils sans conditions de course"
      },
      {
        "body": [
          "Parfois, l'état mutable partagé est la bonne conception, et Rust le rend explicite : `Arc<Mutex<T>>` — comptage de références atomique pour la propriété partagée entre fils, plus un mutex gardant les données. (`Rc` y ressemble mais est monofil ; `Arc` est son frère sûr entre fils.) Sous le capot, deux traits marqueurs font l'imposition : `Send` signifie que la propriété d'une valeur peut passer à un autre fil, `Sync` signifie que des références vers elle peuvent être partagées entre fils. Les types qui ne sont pas sûrs entre fils ne les implémentent tout simplement pas, et le compilateur refuse de les laisser traverser la frontière. La plupart du temps, vous ne nommez jamais ces traits — vous profitez juste des erreurs qu'ils produisent quand vous dérapez."
        ],
        "heading": "L'état partagé, quand vous en avez vraiment besoin"
      },
      {
        "body": [
          "Le mot-clé `unsafe` existe pour les opérations que le compilateur ne peut pas vérifier — pointeurs bruts, interfaces de fonctions étrangères, certaines astuces de bas niveau. Il ne désactive pas tous les contrôles ; il les rétrécit, et la discipline consiste à garder les blocs `unsafe` petits, documentés et audités, avec des abstractions sûres construites par-dessus. Tout le reste demeure en Rust sûr, où la mémoire est libérée de façon déterministe : chaque valeur est détruite au moment où son propriétaire quitte la portée, à la manière RAII, sans collecteur ni pauses.",
          "Reculez d'un pas et l'argument de sécurité s'écrit tout seul. Use-after-free, dépassements de tampon, conditions de course — les classes de bogues de sûreté mémoire derrière une énorme fraction des CVE C/C++ — sont rejetées à la compilation. Pour du code système sensible à la sécurité, ce n'est pas un plus agréable ; c'est l'argument."
        ],
        "heading": "Trappes et garanties"
      }
    ],
    "overview": [
      "La concurrence est là où le modèle de propriété de Rust paie son plus gros dividende. Les mêmes règles d'emprunt qui empêchent l'use-after-free empêchent aussi les conditions de course sur les données — si bien qu'une classe entière de bogues de fils que d'autres langages découvrent en production devient une erreur de compilation. La communauté Rust appelle cela la concurrence sans crainte, et ce n'est pas du marketing : le compilateur rejette véritablement les programmes en course.",
      "Cette leçon couvre les fils et le passage de messages, l'état partagé sûr avec `Arc<Mutex<T>>`, les marqueurs `Send`/`Sync`, la trappe `unsafe`, et pourquoi tout cela fait de Rust une histoire de sécurité."
    ]
  },
  "rust-control-functions": {
    "cheatSheet": [
      [
        "let n = if c { 1 } else { 2 };",
        "if est une expression ; les branches doivent partager un type"
      ],
      [
        "loop / while / for",
        "Les trois formes de boucle (for itère intervalles/itérateurs)"
      ],
      [
        "break value;",
        "Renvoie une valeur depuis une boucle (loop est une expression)"
      ],
      [
        "match",
        "Filtrage par motifs exhaustif ; utilisez _ comme attrape-tout"
      ],
      [
        "if let Some(x) = opt",
        "Match concis sur un seul motif"
      ],
      [
        "0..5 / 0..=5",
        "Intervalles fin exclue / fin incluse"
      ],
      [
        "fn f() -> i32",
        "Le type de retour suit -> ; l'expression finale (sans ;) est la valeur"
      ],
      [
        "()",
        "Le type unité — ce qu'une fonction renvoie quand elle ne renvoie « rien »"
      ]
    ],
    "examples": [
      {
        "code": "let n = if ready { 1 } else { 2 };      // if renvoie une valeur\n\nlet r = loop {                        // loop renvoie aussi une valeur\n    break 10;\n};\n\nlet label = match code {              // exhaustif : chaque cas géré\n    0 => \"zero\",\n    1..=9 => \"digit\",\n    _ => \"other\",\n};",
        "title": "Des expressions qui font le travail"
      }
    ],
    "further_reading": [
      {
        "title": "The Book — Control Flow (flux de contrôle)",
        "url": "https://doc.rust-lang.org/book/ch03-05-control-flow.html"
      },
      {
        "title": "The Book — Functions (fonctions)",
        "url": "https://doc.rust-lang.org/book/ch03-03-how-functions-work.html"
      },
      {
        "title": "Rust by Example — Flow of Control (flux de contrôle)",
        "url": "https://doc.rust-lang.org/rust-by-example/flow_control.html"
      }
    ],
    "learn": [
      {
        "body": [
          "`let n = if cond { 1 } else { 2 };` est du Rust ordinaire : le `if` s'évalue en une valeur, et les deux branches doivent produire le même type sinon le compilateur se plaint. Un bloc nu fonctionne de la même façon — `{ let a = 1; a + 2 }` s'évalue en `3` — ce qui explique pourquoi la dernière ligne d'un corps de fonction n'a pas de point-virgule. Les fonctions elles-mêmes suivent la même règle : l'expression finale, sans point-virgule, est la valeur de retour, `return` étant réservé aux sorties anticipées. Le type de retour déclaré suit `->`, comme dans `fn add(a: i32, b: i32) -> i32`.",
          "La distinction qui compte est expression contre instruction. Une expression s'évalue en une valeur ; une instruction effectue une action et ne produit rien. Ajouter `;` convertit une expression en instruction — c'est exactement pourquoi un point-virgule égaré sur la dernière ligne d'une fonction change son type de retour en `()`, le type unité (le `void` de Rust), et casse la compilation. Le message d'erreur du compilateur vous le dira précisément, les premières fois."
        ],
        "heading": "Tout est une expression"
      },
      {
        "body": [
          "Rust a trois formes de boucle et pas plus : `loop` tourne pour toujours (ou jusqu'à `break`), `while` tourne sur une condition, et `for` itère sur des intervalles et des itérateurs (`for x in 0..5`). Parce que `loop` est une expression, il peut renvoyer une valeur via `break` : `let r = loop { break 10; };`. Les intervalles méritent un coup d'œil : `0..5` couvre 0 à 4 (fin exclue) ; `0..=5` inclut 5.",
          "`match` est la machine de filtrage par motifs de Rust, et il porte une garantie qui manque à la plupart des switch : l'exhaustivité. Chaque valeur possible doit être gérée — manquez un cas et c'est une erreur de compilation, pas une surprise à l'exécution. Un bras `_` attrape tout le reste, les motifs peuvent déstructurer et lier des parties de la valeur (`Some(x)` lie `x`), et `if let` vous donne un moyen concis de gérer un seul motif intéressant en ignorant le reste."
        ],
        "heading": "Boucles, et un matching qui ne peut manquer aucun cas"
      },
      {
        "body": [
          "Quand un seul cas vous intéresse, `if let` est plus court qu'un `match` complet : `if let Some(user) = find_user(id) { greet(&user); }`. `let ... else` lie une valeur ou quitte la fonction tôt : `let Some(user) = find_user(id) else { return Err(NotFound); };`. `while let` boucle tant qu'un motif continue de correspondre, par exemple en dépilant des éléments d'une pile.",
          "Les motifs peuvent aussi déstructurer des tuples et des structures et ajouter des gardes : `match point { (0, y) => ..., (x, 0) => ..., (x, y) if x == y => ..., _ => ... }`. Les boucles peuvent porter des étiquettes pour que `break 'outer;` sorte d'une boucle imbriquée. Parce que `match` doit être exhaustif, le compilateur vous indique chaque endroit à mettre à jour quand vous ajoutez une variante d'énumération."
        ],
        "heading": "Les motifs au-delà de match"
      }
    ],
    "overview": [
      "Dans la plupart des langages, le flux de contrôle est de la plomberie : des instructions qui dirigent l'exécution et ne renvoient rien. En Rust, le flux de contrôle est fait d'expressions — `if`, `loop` et `match` s'évaluent tous en valeurs que vous pouvez assigner, renvoyer et composer. Une fois que cela fait clic, le code Rust se lit moins comme une liste d'instructions et plus comme une description de valeurs.",
      "Cette leçon couvre `if` comme expression, les trois formes de boucle, le `match` exhaustif, et comment les fonctions renvoient des valeurs sans cérémonie."
    ]
  },
  "rust-errors": {
    "cheatSheet": [
      [
        "Vec<T>",
        "Tableau extensible ; .get(i) renvoie Option (sûr), v[i] panique"
      ],
      [
        "String contre &str",
        "UTF-8 possédée extensible contre tranche empruntée ; les paramètres prennent &str"
      ],
      [
        "HashMap<K, V>",
        "Table de hachage ; les lectures renvoient Option"
      ],
      [
        "?",
        "Retour anticipé sur Err/None, sinon déballe — propagation propre"
      ],
      [
        ".unwrap()",
        "Extraire ou paniquer — prototypes seulement"
      ],
      [
        ".expect(\"msg\")",
        "Déballer-ou-paniquer avec votre message de diagnostic"
      ],
      [
        "panic!",
        "Bogues/invariants irrécupérables seulement — jamais pour les erreurs attendues"
      ],
      [
        "Iterator (map/filter/collect)",
        "Itération paresseuse et composable"
      ]
    ],
    "examples": [
      {
        "code": "use std::fs;\n\nfn read_config() -> Result<String, std::io::Error> {\n    let text = fs::read_to_string(\"app.toml\")?;  // Err renvoie tôt\n    Ok(text.trim().to_string())\n}",
        "title": "L'opérateur ? en action"
      }
    ],
    "further_reading": [
      {
        "title": "The Book — Error Handling (gestion des erreurs)",
        "url": "https://doc.rust-lang.org/book/ch09-00-error-handling.html"
      },
      {
        "title": "Rust standard library — Result (Result)",
        "url": "https://doc.rust-lang.org/std/result/"
      },
      {
        "title": "anyhow — crate documentation (documentation de la crate)",
        "url": "https://docs.rs/anyhow"
      }
    ],
    "learn": [
      {
        "body": [
          "`Vec<T>` est le tableau extensible vers lequel vous vous tournerez constamment : `push` pour ajouter, et préférez `.get(i)` — qui renvoie `Option<&T>` — à l'indexation quand la position pourrait ne pas exister, parce que `v[i]` panique hors limites. `String` est une chaîne UTF-8 possédée et extensible ; `&str` en est une tranche empruntée, ce qui explique pourquoi les paramètres de fonction prennent habituellement `&str`. `HashMap<K, V>` fonctionne comme attendu, les lectures renvoyant `Option`. Et l'itération repose sur le trait `Iterator` : des adaptateurs comme `map`, `filter` et `collect` se composent paresseusement, si bien qu'une chaîne de transformations ne coûte aucune allocation intermédiaire.",
          "Une subtilité liée aux emprunts : `for x in &v` emprunte chaque élément par référence partagée, laissant `v` utilisable ensuite — mais `x` est une référence vers chaque élément, et si vous devez muter, vous itérez `&mut v` à la place. Le compilateur vous le dira, comme toujours, dès que vous vous trompez."
        ],
        "heading": "Les collections de travail"
      },
      {
        "body": [
          "Les opérations faillibles renvoient `Result` ; `.unwrap()` extrait la valeur de succès et panique sur `Err` (ou `None` pour `Option`). C'est parfait pour les prototypes et les tests, et un défaut de code dans les chemins de production — `.expect(\"config file must exist\")` est la mise à niveau honnête, paniquant avec votre message au lieu d'un message générique. L'opérateur `?` est la voie médiane idiomatique : placé après un `Result` ou un `Option`, il renvoie tôt avec l'échec ou déballe le succès, réduisant la plomberie d'erreurs imbriquée à un seul caractère.",
          "`panic!` lui-même est réservé à l'irrécupérable : invariants violés, bogues du programmeur, états qui devraient être impossibles. Les échecs attendus et gérables — un fichier manquant, une mauvaise réponse — appartiennent à `Result`, pas à une panique. La discipline est simple à énoncer et vaut d'être intériorisée : si l'appelant peut raisonnablement récupérer, renvoyez-le ; si les hypothèses du programme sont brisées, paniquez."
        ],
        "heading": "Les erreurs comme valeurs, propagées avec `?`"
      },
      {
        "body": [
          "Les bibliothèques devraient renvoyer des erreurs que les appelants peuvent inspecter. Définissez une énumération avec une variante par échec, implémentez `std::error::Error` et `Display`, et implémentez `From` pour les erreurs sous-jacentes afin que `?` les convertisse. La crate `thiserror` génère ce code répétitif depuis des attributs. Les applications qui rapportent surtout des erreurs peuvent utiliser `anyhow`, qui enveloppe n'importe quelle erreur et vous laisse ajouter du contexte : `.context(\"reading config file\")?`.",
          "Réservez `panic!`, `unwrap()` et `expect()` aux bogues, pas aux échecs attendus. Un fichier manquant ou une mauvaise entrée utilisateur est une erreur à renvoyer ; un index qui devrait être impossible est un bogue. Dans les tests et les prototypes, `expect(\"why this cannot fail\")` est acceptable et documente l'hypothèse ; dans les chemins de code de production, propagez avec `?` ou gérez l'erreur explicitement."
        ],
        "heading": "Concevoir des types d'erreur"
      }
    ],
    "overview": [
      "Le Rust du quotidien repose sur un petit ensemble de collections — `Vec`, `String`, `HashMap` — et une philosophie de gestion des erreurs sans exceptions : les échecs sont des valeurs, renvoyées et gérées explicitement. L'opérateur `?` rend cette explicitation bon marché au lieu de bruyante.",
      "Cette leçon couvre les collections de travail, l'opérateur `?`, les usages honnêtes (et les abus) de `unwrap`, et quand une panique est réellement le bon choix."
    ]
  },
  "rust-ownership": {
    "cheatSheet": [
      [
        "Un propriétaire ; un propriétaire à la fois ; détruit en fin de portée",
        "Les trois règles de propriété"
      ],
      [
        "let b = a; (String)",
        "La propriété se DÉPLACE ; a est inutilisable ensuite"
      ],
      [
        "Trait Copy (par ex. les entiers)",
        "Les petits types de pile se copient au lieu de se déplacer"
      ],
      [
        "&x",
        "Emprunt immuable : utiliser sans prendre la propriété"
      ],
      [
        "&mut x",
        "Emprunt mutable exclusif — un seul peut exister"
      ],
      [
        "Un &mut OU plusieurs &",
        "La règle d'emprunt qui empêche les conditions de course"
      ],
      [
        "Borrow checker",
        "Passe du compilateur imposant propriété/emprunts/durées de vie"
      ],
      [
        "'a (durée de vie)",
        "Région de compilation pendant laquelle une référence est valide"
      ],
      [
        ".clone()",
        "Copie profonde explicite de données du tas"
      ]
    ],
    "examples": [
      {
        "code": "let a = String::from(\"hi\");\nlet b = a;            // la propriété se DÉPLACE ; `a` est maintenant invalide\n// println!(\"{}\", a); // erreur de compilation : usage d'une valeur déplacée\n\nfn len(s: &String) -> usize { s.len() }  // emprunte ; le propriétaire la garde\nlet n = 5;\nlet m = n;            // i32 est Copy : dupliqué à bas coût, aucun déplacement",
        "title": "Déplacements, emprunts et la règle du mutable unique"
      }
    ],
    "further_reading": [
      {
        "title": "The Book — What is Ownership? (qu'est-ce que la propriété ?)",
        "url": "https://doc.rust-lang.org/book/ch04-01-what-is-ownership.html"
      },
      {
        "title": "The Book — References and Borrowing (références et emprunt)",
        "url": "https://doc.rust-lang.org/book/ch04-02-references-and-borrowing.html"
      },
      {
        "title": "The Rustonomicon — le Rustonomicon",
        "url": "https://doc.rust-lang.org/nomicon/"
      }
    ],
    "learn": [
      {
        "body": [
          "Les règles tiennent sur une fiche : chaque valeur a exactement un propriétaire ; il ne peut y avoir qu'un propriétaire à la fois ; quand le propriétaire sort de portée, la valeur est détruite (drop) et sa mémoire libérée. C'est toute la stratégie de gestion mémoire. Aucun comptage de références en arrière-plan, aucun collecteur traçant qui met vos fils en pause — la libération se produit de façon déterministe, à un point que le compilateur connaît, à chaque fois.",
          "Les conséquences apparaissent immédiatement dans le code quotidien. `let b = a;` où `a` est une `String` ne copie rien : la propriété se déplace vers `b`, et utiliser `a` ensuite est une erreur de compilation. Il n'y a aucun alias silencieux de données du tas, aucun second propriétaire qui libère discrètement ce que le premier référence encore. Les entiers et autres petits types uniquement sur la pile sont l'exception — ils implémentent le trait `Copy` et sont dupliqués à bas coût au lieu d'être déplacés. Quand vous avez vraiment besoin de deux propriétaires de données du tas, vous le dites à voix haute avec `.clone()` : les copies profondes sont explicites en Rust, jamais accidentelles."
        ],
        "heading": "Trois règles qui remplacent le ramasse-miettes"
      },
      {
        "body": [
          "La plupart des fonctions n'ont pas besoin de posséder leurs arguments — elles ont juste besoin de les regarder. Emprunter (`&x`) crée une référence : vous pouvez lire (ou, avec `&mut x`, modifier) la valeur pendant que le propriétaire la garde. Le borrow checker, la passe du compilateur qui impose tout cela, garantit que la référence ne peut jamais survivre aux données qu'elle pointe — ce qui rend précisément les références pendantes, le bogue use-after-free, impossibles en Rust sûr.",
          "Le contrat d'emprunt a une clause célèbre : à tout moment, vous pouvez avoir soit n'importe quel nombre de références immuables, soit exactement une référence mutable — jamais les deux. Cette unique règle, vérifiée à la compilation, est ce qui élimine les conditions de course sur les données : si deux fils ne peuvent pas détenir simultanément une référence mutable vers les mêmes données, ils ne peuvent pas entrer en course dessus. Les durées de vie (les annotations `'a` que vous verrez occasionnellement) sont la façon dont le compilateur relie combien de temps les références restent valides ; la plupart sont inférées, et vous n'annotez que lorsque le compilateur a besoin d'aide pour relier les entrées aux sorties."
        ],
        "heading": "L'emprunt : l'utiliser sans le posséder"
      },
      {
        "body": [
          "Chaque référence a une durée de vie, l'intervalle pendant lequel elle est valide, et la plupart du temps le compilateur l'infère. Vous n'écrivez des annotations de durée de vie que lorsqu'une fonction renvoie une référence et que le compilateur ne peut pas dire de quelle entrée elle l'emprunte : `fn longest<'a>(a: &'a str, b: &'a str) -> &'a str` dit que le résultat ne vit pas plus longtemps que les deux entrées. Les annotations décrivent des relations ; elles ne prolongent jamais la vie des données.",
          "Quand le borrow checker refuse du code, la correction est habituellement structurelle plutôt qu'une bataille d'annotations. Renvoyez des données possédées (`String` au lieu de `&str`) quand l'appelant doit les garder, clonez une petite valeur quand le partage est maladroit, raccourcissez un emprunt en le terminant avant la mutation, ou restructurez pour qu'une fonction possède les données. Pour une propriété véritablement partagée, `Rc<T>` (un seul fil) ou `Arc<T>` (entre fils) comptent les références à l'exécution."
        ],
        "heading": "Les durées de vie en pratique"
      }
    ],
    "overview": [
      "La propriété est l'idée centrale de Rust — le mécanisme derrière la promesse principale. Trois règles courtes sur qui possède chaque valeur remplacent entièrement le ramasse-miettes : la mémoire est libérée de façon déterministe, au moment où son propriétaire sort de portée, sans aucun runtime qui mette votre programme en pause pour faire le ménage.",
      "Cette leçon couvre les trois règles, ce qui se déplace contre ce qui se copie, l'emprunt sans prise de propriété, et le contrat d'emprunt qui fait des conditions de course une erreur de compilation plutôt qu'un incident de production."
    ]
  },
  "rust-structs-enums": {
    "cheatSheet": [
      [
        "impl Point { ... }",
        "Les méthodes vivent dans des blocs impl ; prennent self / &self / &mut self"
      ],
      [
        "enum",
        "L'une de plusieurs variantes, chacune pouvant détenir des données"
      ],
      [
        "Option<T> : Some / None",
        "Remplace null — l'absence est explicite dans le type"
      ],
      [
        "Result<T, E> : Ok / Err",
        "Le principal type de retour d'erreur de Rust"
      ],
      [
        "match",
        "Gestion exhaustive ; une variante manquée est une erreur de compilation"
      ],
      [
        "if let Some(x) = opt",
        "Gestion concise d'une seule variante"
      ],
      [
        "#[derive(Debug, Clone)]",
        "Implémenter automatiquement les traits courants"
      ],
      [
        "struct Pair(i32, i32)",
        "Structure tuple : champs positionnels"
      ]
    ],
    "examples": [
      {
        "code": "fn first(v: &Vec<i32>) -> Option<i32> {\n    v.get(0).copied()          // None si vide — ni null, ni panique\n}\n\nmatch first(&v) {\n    Some(x) => println!(\"got {x}\"),\n    None    => println!(\"empty\"),\n}                               // match est exhaustif : les deux bras requis",
        "title": "Option au lieu de null"
      }
    ],
    "further_reading": [
      {
        "title": "The Book — Structs (structures)",
        "url": "https://doc.rust-lang.org/book/ch05-00-structs.html"
      },
      {
        "title": "The Book — Enums and Pattern Matching (énumérations et motifs)",
        "url": "https://doc.rust-lang.org/book/ch06-00-enums.html"
      },
      {
        "title": "The Book — Traits (traits)",
        "url": "https://doc.rust-lang.org/book/ch10-02-traits.html"
      }
    ],
    "learn": [
      {
        "body": [
          "Une structure regroupe des champs nommés ; les méthodes vivent séparément dans un bloc `impl` et prennent `self`, `&self` ou `&mut self` selon qu'elles consomment, lisent ou modifient la valeur. Les structures tuples (`struct Pair(i32, i32)`) offrent des champs positionnels pour les enveloppes légères. Les capacités courantes viennent de `derive` — `#[derive(Debug, Clone)]` implémente automatiquement l'affichage de débogage et le clonage au lieu d'écrire le code répétitif à la main. Et parce qu'il n'y a ni null ni défaut implicite, chaque champ doit être initialisé : la mémoire non initialisée n'existe tout simplement pas comme concept sur lequel trébucher."
        ],
        "heading": "Structures : des données avec comportement attaché"
      },
      {
        "body": [
          "Une énumération Rust est un type qui est l'une de plusieurs variantes, où chaque variante peut détenir des données : `enum Message { Quit, Move { x: i32, y: i32 }, Write(String) }`. Ce mécanisme unique remplace une quantité remarquable de machinerie d'autres langages. `Option<T>` — soit `Some(T)`, soit `None` — remplace null : une valeur qui pourrait être absente est visiblement marquée dans son type, et le compilateur ne vous laissera pas l'utiliser sans gérer le cas `None`. `Result<T, E>` — `Ok(T)` ou `Err(E)` — fait le même travail pour les opérations qui peuvent échouer, et c'est le principal type d'erreur de Rust.",
          "Tony Hoare a appelé null son « erreur à un milliard de dollars ». Rust le conçoit hors du langage : l'absence n'est pas une mine cachée dans chaque référence, c'est une valeur sur laquelle vous faites du filtrage par motifs. Le moyen sûr de gérer n'importe quelle énumération est `match`, qui est exhaustif — oubliez une variante et la compilation échoue. Pour le cas courant où exactement une variante vous intéresse, `if let Some(x) = opt` exécute son bloc avec `x` lié, en sautant la cérémonie d'un match complet."
        ],
        "heading": "Des énumérations qui portent des données — et la fin de null"
      },
      {
        "body": [
          "Les traits définissent un comportement que plusieurs types peuvent implémenter, de façon similaire aux interfaces. `trait Shape { fn area(&self) -> f64; }` s'implémente avec `impl Shape for Circle { ... }`. Les fonctions génériques acceptent n'importe quel implémenteur : `fn total<T: Shape>(shapes: &[T]) -> f64`, et le compilateur génère une copie spécialisée pour chaque type. Quand vous avez besoin d'un mélange de types dans une collection, utilisez un objet trait : `Vec<Box<dyn Shape>>`, qui dispatche à l'exécution.",
          "Beaucoup de traits courants peuvent être dérivés au lieu d'être écrits : `#[derive(Debug, Clone, PartialEq)]` donne l'affichage, la copie et la comparaison. Implémenter des traits standard comme `Display`, `From` et `Default` fait que vos types fonctionnent naturellement avec le reste du langage, par exemple en laissant `?` convertir les erreurs automatiquement via `From`."
        ],
        "heading": "Traits : comportement partagé"
      }
    ],
    "overview": [
      "Rust n'a ni classes ni null — deux omissions qui se révèlent être des fonctionnalités. Les données se modélisent avec des structures (champs nommés, comportement attaché via des blocs `impl`) et des énumérations bien plus riches que leurs homonymes en C : chaque variante peut porter ses propres données. L'absence et l'échec, les tâches que null faisait mal, sont gérés par les énumérations `Option` et `Result`, le compilateur vous forçant à affronter les deux.",
      "Cette leçon couvre les structures et les méthodes, les énumérations avec données, `Option` et `Result`, et le matching exhaustif comme moyen sûr de tout gérer."
    ]
  },
  "rust-traits-generics": {
    "cheatSheet": [
      [
        "trait",
        "Signatures de méthodes qu'un type implémente — l'interface de Rust"
      ],
      [
        "#[derive(Clone, Debug)]",
        "Impls de traits écrites par le compilateur ; évite le code répétitif"
      ],
      [
        "fn f<T: Trait>(x: T)",
        "Générique sur tout T implémentant la borne"
      ],
      [
        "where T: Clone + Debug",
        "Foyer lisible pour les longues bornes de trait"
      ],
      [
        "Monomorphisation",
        "Génériques compilés par type concret — aucun coût d'exécution"
      ],
      [
        "dyn Trait / Box<dyn Trait>",
        "Polymorphisme d'exécution via vtable (collections hétérogènes)"
      ],
      [
        "Abstraction sans surcoût",
        "Des constructions de haut niveau aussi rapides que du code écrit à la main"
      ]
    ],
    "examples": [
      {
        "code": "trait Greet {\n    fn name(&self) -> &str;\n    fn hello(&self) -> String {          // implémentation par défaut\n        format!(\"Hello, {}!\", self.name())\n    }\n}",
        "title": "Un trait avec une méthode par défaut"
      }
    ],
    "further_reading": [
      {
        "title": "Generic Types, Traits, and Lifetimes — types génériques, traits et durées de vie",
        "url": "https://doc.rust-lang.org/book/ch10-00-generics.html"
      },
      {
        "title": "Traits: Defining Shared Behavior — définir un comportement partagé",
        "url": "https://doc.rust-lang.org/book/ch10-02-traits.html"
      },
      {
        "title": "Generics — Rust by Example (génériques)",
        "url": "https://doc.rust-lang.org/rust-by-example/generics.html"
      }
    ],
    "learn": [
      {
        "body": [
          "Un trait est un ensemble de signatures de méthodes qu'un type peut implémenter — l'analogue le plus proche d'une interface, sans héritage. `impl Display for Point { ... }` donne le comportement à `Point` ; un trait peut aussi livrer des implémentations de méthodes par défaut que les implémenteurs peuvent utiliser ou remplacer, réduisant la répétition. L'attribut `derive` que vous avez déjà vu (`#[derive(Clone, Debug)]`), ce sont les traits rendus commodes : le compilateur écrit l'`impl` pour vous. Les traits quotidiens comme `Default` (une valeur zéro sensée via `::default()`), `PartialEq`/`Eq` (`==` champ par champ) et `Clone` forment le vocabulaire que les types utilisent pour interopérer."
        ],
        "heading": "Traits : les interfaces de Rust"
      },
      {
        "body": [
          "Une fonction comme `fn largest<T: PartialOrd>(list: &[T]) -> &T` accepte n'importe quel type implémentant la borne — et le compilateur génère une copie spécialisée pour chaque type concret utilisé. Cette monomorphisation explique pourquoi Rust qualifie ses abstractions de sans surcoût : le code générique, les chaînes d'itérateurs et les bornes de trait se compilent en code machine aussi rapide que les équivalents écrits à la main. Vous payez l'abstraction en temps de compilation, jamais à l'exécution. Quand les bornes s'allongent, une clause `where` (`fn f<T>(x: T) where T: Clone + Debug`) garde les signatures lisibles."
        ],
        "heading": "Des génériques sans coût d'exécution"
      },
      {
        "body": [
          "Les génériques et les arguments `impl Trait` dispatchent statiquement — le compilateur sait exactement quel code s'exécute. Mais parfois vous avez besoin de flexibilité à l'exécution, comme un `Vec` détenant différents types concrets qui partagent un comportement. C'est à cela que servent les objets traits : `Box<dyn Display>` est une valeur allouée sur le tas dont le type concret se résout via une vtable à l'exécution. Le dispatch statique est le défaut et la voie rapide ; `dyn Trait` est le choix délibéré quand l'hétérogénéité l'exige. Savoir lequel vous utilisez — et pourquoi — fait partie de l'écriture de Rust idiomatique."
        ],
        "heading": "Deux sortes de polymorphisme"
      }
    ],
    "overview": [
      "Rust n'a ni héritage ni classes de base, et pourtant il réalise certaines des abstractions les plus puissantes de tout langage système. L'astuce, ce sont deux mécanismes qui travaillent ensemble : les traits, qui définissent un comportement partagé qu'un type peut implémenter, et les génériques, qui sont monomorphisés à la compilation — si bien que l'abstraction ne coûte rien à l'exécution.",
      "Cette leçon couvre les traits et les méthodes par défaut, les génériques avec bornes de trait, les deux stratégies de dispatch, et ce que « abstraction sans surcoût » signifie réellement."
    ]
  },
  "rust-types": {
    "cheatSheet": [
      [
        "let x = 5;",
        "Liaison immuable par défaut"
      ],
      [
        "let mut x = 5;",
        "Liaison explicitement mutable"
      ],
      [
        "Masquage (shadowing)",
        "Nouveau `let` du même nom ; peut changer de type (contrairement à la mutation)"
      ],
      [
        "const MAX: u32 = 100;",
        "Toujours immuable, typée, constante de compilation"
      ],
      [
        "i8..i128, u8..u128",
        "Entiers dimensionnés ; les littéraux simples valent i32 par défaut"
      ],
      [
        "char",
        "Valeur scalaire Unicode de 4 octets (pas un octet)"
      ],
      [
        "(i32, &str)",
        "Tuple : groupe de taille fixe de types éventuellement différents"
      ],
      [
        "x as f64 / .into()",
        "Conversion explicite — Rust ne convertit jamais implicitement"
      ],
      [
        "Dépassement en débogage",
        "Panique ; en production boucle ; préférez checked_/wrapping_/saturating_"
      ]
    ],
    "examples": [
      {
        "code": "enum Payment { Card { last4: String }, Cash, Voucher(u32) }\n\nfn describe(p: &Payment) -> String {\n    match p {\n        Payment::Card { last4 } => format!(\"card ending {last4}\"),\n        Payment::Cash => \"cash\".to_string(),\n        Payment::Voucher(v) => format!(\"voucher #{v}\"),\n    }\n}",
        "explanation": "match doit couvrir chaque variante, si bien qu'ajouter un nouveau type de paiement est une erreur de compilation jusqu'à ce que chaque match le gère.",
        "title": "Énumérations et match exhaustif"
      }
    ],
    "further_reading": [
      {
        "title": "The Book — Data Types (types de données)",
        "url": "https://doc.rust-lang.org/book/ch03-02-data-types.html"
      },
      {
        "title": "Rust standard library — Primitive types (types primitifs)",
        "url": "https://doc.rust-lang.org/std/primitive.html"
      },
      {
        "title": "Rust by Example — Primitives (primitifs)",
        "url": "https://doc.rust-lang.org/rust-by-example/primitives.html"
      }
    ],
    "learn": [
      {
        "body": [
          "`let x = 5;` crée une liaison immuable — essayez de la réassigner et le compilateur vous arrête. La mutabilité est un choix délibéré et visible : `let mut x = 5;`. Parce que la mutation est toujours marquée au site de déclaration, quiconque lit le code voit d'un coup d'œil quelles variables ont le droit de changer. C'est une petite discipline qui se cumule dans toute une base de code.",
          "Le masquage y ressemble mais c'est un mécanisme différent : `let x = 5;` suivi plus loin de `let x = \"hello\";` déclare une toute nouvelle liaison qui réutilise simplement le nom. Contrairement à la mutation, le masquage peut même changer le type — un idiome courant est `let input = get_input(); let input: u32 = input.parse()...`. Et puis il y a `const` : toujours immuable, exige toujours une annotation de type explicite, toujours une constante de compilation, écrite par convention en SCREAMING_CASE. Là où `let` est une liaison d'exécution, `const` est une valeur intégrée avant le démarrage du programme."
        ],
        "heading": "Immuable jusqu'à ce que vous disiez le contraire"
      },
      {
        "body": [
          "Les entiers de Rust affichent leurs tailles ouvertement : signés de `i8` à `i128`, non signés de `u8` à `u128`, plus `isize`/`usize` dimensionnés au pointeur de la plateforme. Un littéral nu comme `5` vaut `i32` par défaut. Un `char` n'est pas un octet — c'est une valeur scalaire Unicode de quatre octets (un octet unique est `u8`). Les tuples regroupent un nombre fixe de types éventuellement différents, accessibles par position (`t.0`, `t.1`). Le compilateur infère les types avec agressivité, mais le langage reste typé statiquement et fortement : le type de chaque valeur est connu à la compilation.",
          "Ce que Rust ne fera pas, c'est deviner entre types. Il n'y a aucune conversion numérique implicite — `let f: f64 = some_int;` est une erreur de compilation, et vous convertissez explicitement avec `as` (`x as f64`) ou `.into()`. Cela semble pédant jusqu'à la première fois où cela attrape un bogue de troncature qui aurait silencieusement corrompu des données dans un langage plus laxiste."
        ],
        "heading": "Un système de types précis"
      },
      {
        "body": [
          "Le dépassement d'entier est une classe de vulnérabilité classique, et Rust le traite comme un bogue qui mérite d'être signalé. Dans les compilations de débogage, une arithmétique qui déborde panique — bruyamment, immédiatement, à la ligne exacte. Les compilations de production bouclent (wrap) par défaut pour la performance, mais le langage vous donne des outils explicites quand le comportement compte : `checked_add` renvoie `Option` (le dépassement devient `None`), `wrapping_add` boucle délibérément, et `saturating_add` plafonne au maximum du type. La règle empirique : si un dépassement serait un bogue, utilisez la variante checked et gérez-le."
        ],
        "heading": "L'arithmétique avec garde-fous"
      }
    ],
    "overview": [
      "Le système de types de Rust est strict, statique et précis — et il commence par un choix philosophique que la plupart des langages font à l'envers : les variables sont immuables sauf si vous vous en dégagez explicitement. Ce seul défaut supprime toute une catégorie de bogues du type « qui a changé ma variable ? » avant même que vous écriviez une ligne de logique.",
      "Cette leçon couvre les liaisons et la mutabilité, le masquage (shadowing), la différence entre `let` et `const`, les types numériques de Rust, et pourquoi le compilateur refuse de deviner quand vous les mélangez."
    ]
  }
};
