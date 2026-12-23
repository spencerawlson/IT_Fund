// Traducción es (español neutro, registro « tú ») de las lecciones
// Rust Programming (8/8: rust-basics … rust-concurrency,
// completado el 2026-12-23) — fuente de autoría únicamente, leída
// por scripts/export-content.mjs. Nunca importar desde el código de
// la aplicación: los cuerpos premium traducidos pasan por la API de
// contenido con derecho de acceso, como el inglés. Estructura
// estrictamente paralela a ../rust.js: la prueba de paridad
// src/i18n/lessonI18n.test.js lo verifica. Los comandos, el código y
// las siglas quedan en inglés; los comentarios y etiquetas se
// traducen.

/** @type {Record<string, import('../../schema').LessonContent>} */
export default {
  "rust-basics": {
    "cheatSheet": [
      [
        "cargo new <name>",
        "Crear el andamiaje de un proyecto (Cargo.toml + src/main.rs)"
      ],
      [
        "cargo build / run / check / test",
        "Compilar / compilar+ejecutar / comprobación rápida de tipos / ejecutar pruebas"
      ],
      [
        "Cargo.toml",
        "Manifiesto: metadatos y dependencias"
      ],
      [
        "Cargo.lock",
        "Fija las versiones exactas de dependencias para compilaciones reproducibles"
      ],
      [
        "crates.io",
        "Registro comunitario de paquetes; se añade con cargo add"
      ],
      [
        "println!(...)",
        "Una macro (fíjate en el !), no una función"
      ],
      [
        ";",
        "Convierte una expresión en sentencia; omítelo en la última línea de un bloque para devolver su valor"
      ]
    ],
    "examples": [
      {
        "code": "// src/main.rs — creado por `cargo new hello`\nfn main() {\n    println!(\"Hello, world!\");\n}",
        "title": "Hola, Cargo"
      }
    ],
    "further_reading": [
      {
        "title": "The Rust Programming Language (The Book) — el libro de Rust",
        "url": "https://doc.rust-lang.org/book/"
      },
      {
        "title": "Get started with Rust — empieza con Rust",
        "url": "https://www.rust-lang.org/learn/get-started"
      },
      {
        "title": "Rust by Example — Rust con ejemplos",
        "url": "https://doc.rust-lang.org/rust-by-example/"
      }
    ],
    "learn": [
      {
        "body": [
          "Los errores que Rust elimina no son exóticos. Use-after-free, double-free, desbordamientos de búfer, condiciones de carrera de datos: son los fallos de seguridad de memoria detrás de una enorme parte de los CVE en bases de código C y C++, año tras año. La respuesta de Rust es el sistema de propiedad: un conjunto de reglas en tiempo de compilación sobre quién es dueño de cada trozo de memoria y cómo puede tomarse prestado. El compilador —llamado cariñosamente el borrow checker— rechaza los programas que las violarían, de modo que el binario que finalmente se ejecuta sencillamente no puede contener esos errores.",
          "El beneficio es doble. Obtienes rendimiento tipo C sin recolector de basura y, por tanto, sin pausas de GC, lo que explica por qué Rust aparece en sistemas operativos, motores de juegos, navegadores y bases de datos. Y lo obtienes sin el trato tradicional de la programación de sistemas: «sé perfecto o serás explotado». Esa combinación también explica por qué Rust encaja en el Dominio 8 de CISSP: elegir un lenguaje seguro en memoria es un control de seguridad del software."
        ],
        "heading": "Seguridad de memoria, impuesta antes de que el programa se ejecute"
      },
      {
        "body": [
          "Casi nunca invocas el compilador de Rust (`rustc`) directamente. Cargo es la herramienta de compilación, el gestor de paquetes, el ejecutor de pruebas y el generador de documentación en uno: el único punto de entrada al ecosistema. `cargo new <name>` crea el andamiaje de un proyecto con `Cargo.toml` (tu manifiesto: nombre, versión, dependencias) y `src/main.rs`. Desde ahí, los verbos diarios son pocos: `cargo build` compila, `cargo run` compila y ejecuta, `cargo test` ejecuta tus pruebas y `cargo check` comprueba tipos y préstamos sin producir un binario: el bucle de retroalimentación rápido en el que vivirás.",
          "Las dependencias vienen de crates.io, el registro de la comunidad, declaradas en `Cargo.toml` y añadidas con `cargo add <crate>`. `Cargo.lock` fija las versiones exactas elegidas, de modo que las compilaciones son reproducibles entre máquinas: súbelo al repositorio para aplicaciones, déjalo fuera para bibliotecas. Esa disciplina de manifiesto más archivo de bloqueo es lo que hace que la máquina de otra persona compile exactamente lo que compiló la tuya."
        ],
        "heading": "Cargo: la puerta de entrada"
      },
      {
        "body": [
          "Tu primer programa Rust imprime con `println!(\"text\")`, y el signo de exclamación importa. Marca una macro, no una función: código que se expande en tiempo de compilación y puede aceptar un número variable de argumentos y cadenas de formato. Encontrarás más macros (`vec!`, `format!`, `panic!`); el `!` es siempre la pista.",
          "Rust está orientado a expresiones: casi todo se evalúa como un valor. Un `if` devuelve un valor, un bloque devuelve el valor de su última expresión, y ahí es donde el punto y coma se gana su sitio. Termina una línea con `;` y tienes una sentencia, que no produce nada; omítelo en la expresión final y el bloque devuelve ese valor. Los recién llegados luchan con el compilador por puntos y coma extraviados durante una semana, y luego no vuelven a pensar en ello."
        ],
        "heading": "Macros, expresiones y el humilde punto y coma"
      }
    ],
    "overview": [
      "Rust es un lenguaje de programación de sistemas con una promesa principal: seguridad de memoria sin recolector de basura, impuesta en tiempo de compilación. Donde C te entrega potencia bruta y confía en que no abuses de ella, y donde Go y Java pagan un impuesto de ejecución por la seguridad, Rust traslada las comprobaciones al compilador: clases enteras de errores se convierten en errores de compilación en lugar de incidentes en producción.",
      "Esta lección cubre qué es Rust, la cadena de herramientas Cargo que es la puerta de entrada a todo proyecto Rust, y los pequeños detalles —macros, expresiones, puntos y coma— que hacen que el lenguaje se sienta distinto desde el primer día."
    ]
  },
  "rust-concurrency": {
    "cheatSheet": [
      [
        "thread::spawn(|| { ... })",
        "Crear un hilo; une el manejador para esperar"
      ],
      [
        "cierre move",
        "Transfiere la propiedad de las capturas al hilo"
      ],
      [
        "Arc<Mutex<T>>",
        "Estado mutable compartido seguro entre hilos"
      ],
      [
        "Arc frente a Rc",
        "Conteo de referencias atómico (seguro entre hilos) frente a un solo hilo"
      ],
      [
        "Send / Sync",
        "Traits marcadores: puede moverse / puede compartirse entre hilos"
      ],
      [
        "std::sync::mpsc",
        "Canales multiprodutor, monoconsumidor"
      ],
      [
        "unsafe",
        "Para operaciones no verificables (punteros crudos, FFI): mantenlo pequeño y auditado"
      ],
      [
        "Descarte al final del ámbito",
        "Liberación determinística (RAII): sin GC, sin pausas"
      ]
    ],
    "examples": [
      {
        "code": "use std::sync::{Arc, Mutex};\nuse std::thread;\n\nlet counter = Arc::new(Mutex::new(0));\nlet c = Arc::clone(&counter);\nthread::spawn(move || {\n    *c.lock().unwrap() += 1;   // acceso &mut, guardado por el mutex\n}).join().unwrap();",
        "title": "Compartir estado entre hilos"
      }
    ],
    "further_reading": [
      {
        "title": "The Book — Fearless Concurrency (concurrencia sin miedo)",
        "url": "https://doc.rust-lang.org/book/ch16-00-concurrency.html"
      },
      {
        "title": "Rust standard library — sync (sincronización)",
        "url": "https://doc.rust-lang.org/std/sync/"
      },
      {
        "title": "Tokio tutorial — tutorial de Tokio",
        "url": "https://tokio.rs/tokio/tutorial"
      }
    ],
    "learn": [
      {
        "body": [
          "Crear un hilo es una llamada —`thread::spawn(|| { ... })`— que devuelve un manejador al que puedes hacer `join`. Los cierres pasados a hilos suelen necesitar `move`, transfiriendo la propiedad de las variables capturadas al hilo para que los datos garantizadamente sobrevivan a cualquier préstamo a través del límite del hilo. Para comunicarse, Rust prefiere el paso de mensajes: los canales `std::sync::mpsc` dejan que los hilos se envíen valores propios (`tx.send(v)`, `rx.recv()`), y el lema captura la filosofía: no te comuniques compartiendo memoria; comparte memoria comunicándote."
        ],
        "heading": "Hilos sin condiciones de carrera"
      },
      {
        "body": [
          "A veces el estado mutable compartido es el diseño correcto, y Rust lo hace explícito: `Arc<Mutex<T>>`: conteo atómico de referencias para propiedad compartida entre hilos, más un mutex que guarda los datos. (`Rc` se parece pero es de un solo hilo; `Arc` es su hermano seguro entre hilos.) Por debajo, dos traits marcadores hacen la imposición: `Send` significa que la propiedad de un valor puede moverse a otro hilo, `Sync` significa que referencias a él pueden compartirse entre hilos. Los tipos que no son seguros entre hilos sencillamente no los implementan, y el compilador se niega a dejarlos cruzar el límite. La mayoría de las veces nunca nombras estos traits: solo disfrutas los errores que producen cuando resbalas."
        ],
        "heading": "Estado compartido, cuando de verdad lo necesitas"
      },
      {
        "body": [
          "La palabra clave `unsafe` existe para operaciones que el compilador no puede verificar: punteros crudos, interfaces de funciones foráneas, ciertos trucos de bajo nivel. No desactiva todas las comprobaciones; las estrecha, y la disciplina es mantener los bloques `unsafe` pequeños, documentados y auditados, con abstracciones seguras construidas encima. Todo lo demás permanece en Rust seguro, donde la memoria se libera determinísticamente: cada valor se descarta en el momento en que su dueño sale de ámbito, al estilo RAII, sin recolector ni pausas.",
          "Da un paso atrás y el caso de seguridad se escribe solo. Use-after-free, desbordamientos de búfer, condiciones de carrera: las clases de errores de seguridad de memoria detrás de una enorme fracción de los CVE de C/C++ se rechazan en tiempo de compilación. Para código de sistemas sensible a la seguridad, eso no es un bonito extra; es el argumento."
        ],
        "heading": "Escotillas y garantías"
      }
    ],
    "overview": [
      "La concurrencia es donde el modelo de propiedad de Rust paga su mayor dividendo. Las mismas reglas de préstamo que evitan el use-after-free también evitan las condiciones de carrera de datos, de modo que toda una clase de errores de hilos que otros lenguajes descubren en producción se convierte en un error de compilación. La comunidad Rust llama a esto concurrencia sin miedo, y no es marketing: el compilador genuinamente rechaza programas con carreras.",
      "Esta lección cubre hilos y paso de mensajes, estado compartido seguro con `Arc<Mutex<T>>`, los marcadores `Send`/`Sync`, la escotilla `unsafe` y por qué todo esto hace de Rust una historia de seguridad."
    ]
  },
  "rust-control-functions": {
    "cheatSheet": [
      [
        "let n = if c { 1 } else { 2 };",
        "if es una expresión; las ramas deben compartir tipo"
      ],
      [
        "loop / while / for",
        "Las tres formas de bucle (for itera rangos/iteradores)"
      ],
      [
        "break value;",
        "Devuelve un valor desde un bucle (loop es una expresión)"
      ],
      [
        "match",
        "Patrones exhaustivos; usa _ como atrapatodo"
      ],
      [
        "if let Some(x) = opt",
        "Match conciso de un solo patrón"
      ],
      [
        "0..5 / 0..=5",
        "Rangos de fin exclusivo / fin inclusivo"
      ],
      [
        "fn f() -> i32",
        "El tipo de retorno sigue a ->; la expresión final (sin ;) es el valor"
      ],
      [
        "()",
        "El tipo unidad: lo que devuelve una función cuando devuelve «nada»"
      ]
    ],
    "examples": [
      {
        "code": "let n = if ready { 1 } else { 2 };      // if devuelve un valor\n\nlet r = loop {                        // loop también devuelve un valor\n    break 10;\n};\n\nlet label = match code {              // exhaustivo: cada caso manejado\n    0 => \"zero\",\n    1..=9 => \"digit\",\n    _ => \"other\",\n};",
        "title": "Expresiones haciendo el trabajo"
      }
    ],
    "further_reading": [
      {
        "title": "The Book — Control Flow (flujo de control)",
        "url": "https://doc.rust-lang.org/book/ch03-05-control-flow.html"
      },
      {
        "title": "The Book — Functions (funciones)",
        "url": "https://doc.rust-lang.org/book/ch03-03-how-functions-work.html"
      },
      {
        "title": "Rust by Example — Flow of Control (flujo de control)",
        "url": "https://doc.rust-lang.org/rust-by-example/flow_control.html"
      }
    ],
    "learn": [
      {
        "body": [
          "`let n = if cond { 1 } else { 2 };` es Rust ordinario: el `if` se evalúa como un valor, y ambas ramas deben producir el mismo tipo o el compilador se queja. Un bloque pelado funciona igual —`{ let a = 1; a + 2 }` se evalúa como `3`—, lo que explica por qué la última línea del cuerpo de una función no lleva punto y coma. Las funciones mismas siguen la misma regla: la expresión final, sin punto y coma, es el valor de retorno, con `return` reservado para salidas anticipadas. El tipo de retorno declarado sigue a `->`, como en `fn add(a: i32, b: i32) -> i32`.",
          "La distinción que importa es expresión frente a sentencia. Una expresión se evalúa como un valor; una sentencia realiza una acción y no produce nada. Añadir `;` convierte una expresión en sentencia, lo que es exactamente por qué un punto y coma extraviado en la última línea de una función cambia su tipo de retorno a `()`, el tipo unidad (el `void` de Rust), y rompe la compilación. El mensaje de error del compilador te lo dirá precisamente, las primeras veces."
        ],
        "heading": "Todo es una expresión"
      },
      {
        "body": [
          "Rust tiene tres formas de bucle y no más: `loop` corre para siempre (o hasta `break`), `while` corre según una condición y `for` itera sobre rangos e iteradores (`for x in 0..5`). Como `loop` es una expresión, puede devolver un valor mediante `break`: `let r = loop { break 10; };`. Los rangos merecen un vistazo: `0..5` cubre de 0 a 4 (fin exclusivo); `0..=5` incluye el 5.",
          "`match` es la potencia de patrones de Rust, y lleva una garantía que a la mayoría de los switch les falta: la exhaustividad. Cada valor posible debe manejarse: pierde un caso y es un error de compilación, no una sorpresa en tiempo de ejecución. Un brazo `_` atrapa todo lo demás, los patrones pueden desestructurar y enlazar partes del valor (`Some(x)` enlaza `x`), y `if let` te da una forma concisa de manejar un único patrón interesante ignorando el resto."
        ],
        "heading": "Bucles, y un matching que no puede perder ningún caso"
      },
      {
        "body": [
          "Cuando solo te importa un caso, `if let` es más corto que un `match` completo: `if let Some(user) = find_user(id) { greet(&user); }`. `let ... else` enlaza un valor o sale de la función temprano: `let Some(user) = find_user(id) else { return Err(NotFound); };`. `while let` itera mientras un patrón siga coincidiendo, por ejemplo sacando elementos de una pila.",
          "Los patrones también pueden desestructurar tuplas y estructuras y añadir guardas: `match point { (0, y) => ..., (x, 0) => ..., (x, y) if x == y => ..., _ => ... }`. Los bucles pueden llevar etiquetas para que `break 'outer;` salga de un bucle anidado. Como `match` debe ser exhaustivo, el compilador te dice cada sitio que actualizar cuando añades una variante de enumeración."
        ],
        "heading": "Patrones más allá de match"
      }
    ],
    "overview": [
      "En la mayoría de los lenguajes, el flujo de control es fontanería: sentencias que dirigen la ejecución y no devuelven nada. En Rust, el flujo de control está hecho de expresiones: `if`, `loop` y `match` se evalúan como valores que puedes asignar, devolver y componer. Una vez que eso hace clic, el código Rust se lee menos como una lista de instrucciones y más como una descripción de valores.",
      "Esta lección cubre `if` como expresión, las tres formas de bucle, el `match` exhaustivo y cómo las funciones devuelven valores sin ceremonia."
    ]
  },
  "rust-errors": {
    "cheatSheet": [
      [
        "Vec<T>",
        "Arreglo creciente; .get(i) devuelve Option (seguro), v[i] entra en pánico"
      ],
      [
        "String frente a &str",
        "UTF-8 propia creciente frente a rebanada prestada; los parámetros toman &str"
      ],
      [
        "HashMap<K, V>",
        "Mapa hash; las lecturas devuelven Option"
      ],
      [
        "?",
        "Retorno temprano ante Err/None, si no desempaqueta: propagación limpia"
      ],
      [
        ".unwrap()",
        "Extraer o entrar en pánico: solo prototipos"
      ],
      [
        ".expect(\"msg\")",
        "Desempaquetar-o-pánico con tu mensaje de diagnóstico"
      ],
      [
        "panic!",
        "Solo errores/invariantes irrecuperables: nunca para errores esperados"
      ],
      [
        "Iterator (map/filter/collect)",
        "Iteración perezosa y componible"
      ]
    ],
    "examples": [
      {
        "code": "use std::fs;\n\nfn read_config() -> Result<String, std::io::Error> {\n    let text = fs::read_to_string(\"app.toml\")?;  // Err devuelve temprano\n    Ok(text.trim().to_string())\n}",
        "title": "El operador ? en acción"
      }
    ],
    "further_reading": [
      {
        "title": "The Book — Error Handling (manejo de errores)",
        "url": "https://doc.rust-lang.org/book/ch09-00-error-handling.html"
      },
      {
        "title": "Rust standard library — Result (Result)",
        "url": "https://doc.rust-lang.org/std/result/"
      },
      {
        "title": "anyhow — crate documentation (documentación de la crate)",
        "url": "https://docs.rs/anyhow"
      }
    ],
    "learn": [
      {
        "body": [
          "`Vec<T>` es el arreglo creciente al que recurrirás constantemente: `push` para añadir, y prefiere `.get(i)` —que devuelve `Option<&T>`— a indexar cuando la posición podría no existir, porque `v[i]` entra en pánico fuera de rango. `String` es una cadena UTF-8 propia y creciente; `&str` es una rebanada prestada de una, por lo que los parámetros de función suelen tomar `&str`. `HashMap<K, V>` funciona como se espera, con lecturas que devuelven `Option`. Y la iteración funciona con el trait `Iterator`: adaptadores como `map`, `filter` y `collect` se componen perezosamente, de modo que una cadena de transformaciones no cuesta asignaciones intermedias.",
          "Una sutileza relacionada con préstamos: `for x in &v` toma prestado cada elemento por referencia compartida, dejando `v` utilizable después, pero `x` es una referencia a cada elemento, y si necesitas mutar iteras `&mut v` en su lugar. El compilador, como siempre, te lo dirá en el momento en que te equivoques."
        ],
        "heading": "Las colecciones de trabajo"
      },
      {
        "body": [
          "Las operaciones que pueden fallar devuelven `Result`; `.unwrap()` extrae el valor de éxito y entra en pánico ante `Err` (o `None` para `Option`). Es perfecto para prototipos y pruebas, y un mal olor en rutas de producción: `.expect(\"config file must exist\")` es la mejora honesta, entrando en pánico con tu mensaje en lugar de uno genérico. El operador `?` es el camino intermedio idiomático: colocado tras un `Result` u `Option`, devuelve temprano con el fallo o desempaqueta el éxito, colapsando la fontanería de errores anidada en un solo carácter.",
          "`panic!` en sí está reservado para lo irrecuperable: invariantes violadas, errores del programador, estados que deberían ser imposibles. Los fallos esperados y manejables —un archivo ausente, una mala respuesta— pertenecen a `Result`, no a un pánico. La disciplina es simple de enunciar y vale la pena interiorizarla: si quien llama podría razonablemente recuperarse, devuélvelo; si las suposiciones del programa están rotas, entra en pánico."
        ],
        "heading": "Errores como valores, propagados con `?`"
      },
      {
        "body": [
          "Las bibliotecas deberían devolver errores que quien llama pueda inspeccionar. Define una enumeración con una variante por fallo, implementa `std::error::Error` y `Display`, e implementa `From` para los errores subyacentes para que `?` los convierta. La crate `thiserror` genera este código repetitivo desde atributos. Las aplicaciones que principalmente reportan errores pueden usar `anyhow`, que envuelve cualquier error y te deja añadir contexto: `.context(\"reading config file\")?`.",
          "Reserva `panic!`, `unwrap()` y `expect()` para errores de programación, no fallos esperados. Un archivo ausente o una mala entrada del usuario es un error que devolver; un índice que debería ser imposible es un error de programación. En pruebas y prototipos, `expect(\"why this cannot fail\")` es aceptable y documenta la suposición; en rutas de código de producción, propaga con `?` o maneja el error explícitamente."
        ],
        "heading": "Diseñar tipos de error"
      }
    ],
    "overview": [
      "El Rust del día a día funciona con un pequeño conjunto de colecciones —`Vec`, `String`, `HashMap`— y una filosofía de manejo de errores sin excepciones: los fallos son valores, devueltos y manejados explícitamente. El operador `?` hace que esa explicitud sea barata en lugar de ruidosa.",
      "Esta lección cubre las colecciones de trabajo, el operador `?`, los usos honestos (y abusos) de `unwrap`, y cuándo un pánico es realmente la decisión correcta."
    ]
  },
  "rust-ownership": {
    "cheatSheet": [
      [
        "Un dueño; un dueño a la vez; descartado al final del ámbito",
        "Las tres reglas de propiedad"
      ],
      [
        "let b = a; (String)",
        "La propiedad se MUEVE; a queda inutilizable después"
      ],
      [
        "Trait Copy (p. ej. enteros)",
        "Los tipos pequeños de pila se copian en lugar de moverse"
      ],
      [
        "&x",
        "Préstamo inmutable: usar sin quedarse la propiedad"
      ],
      [
        "&mut x",
        "Préstamo mutable exclusivo: solo puede existir uno"
      ],
      [
        "Un &mut O muchos &",
        "La regla de préstamo que evita condiciones de carrera"
      ],
      [
        "Borrow checker",
        "Pasada del compilador que impone propiedad/préstamos/tiempos de vida"
      ],
      [
        "'a (tiempo de vida)",
        "Región en tiempo de compilación en que una referencia es válida"
      ],
      [
        ".clone()",
        "Copia profunda explícita de datos del montón"
      ]
    ],
    "examples": [
      {
        "code": "let a = String::from(\"hi\");\nlet b = a;            // la propiedad se MUEVE; `a` ahora es inválida\n// println!(\"{}\", a); // error de compilación: uso de valor movido\n\nfn len(s: &String) -> usize { s.len() }  // toma prestado; el dueño lo conserva\nlet n = 5;\nlet m = n;            // i32 es Copy: duplicado barato, sin movimiento",
        "title": "Movimientos, préstamos y la regla del mutable único"
      }
    ],
    "further_reading": [
      {
        "title": "The Book — What is Ownership? (¿qué es la propiedad?)",
        "url": "https://doc.rust-lang.org/book/ch04-01-what-is-ownership.html"
      },
      {
        "title": "The Book — References and Borrowing (referencias y préstamos)",
        "url": "https://doc.rust-lang.org/book/ch04-02-references-and-borrowing.html"
      },
      {
        "title": "The Rustonomicon — el Rustonomicon",
        "url": "https://doc.rust-lang.org/nomicon/"
      }
    ],
    "learn": [
      {
        "body": [
          "Las reglas caben en una ficha: cada valor tiene exactamente un dueño; solo puede haber un dueño a la vez; cuando el dueño sale de ámbito, el valor se descarta (drop) y su memoria se libera. Esa es toda la estrategia de gestión de memoria. Sin conteo de referencias en segundo plano, sin recolector trazador que pause tus hilos: la liberación ocurre determinísticamente, en un punto que el compilador conoce, cada vez.",
          "Las consecuencias aparecen de inmediato en el código diario. `let b = a;` donde `a` es una `String` no copia nada: la propiedad se mueve a `b`, y usar `a` después es un error de compilación. No hay alias silencioso de datos del montón, ningún segundo dueño que libere discretamente lo que el primero aún referencia. Los enteros y otros tipos pequeños solo de pila son la excepción: implementan el trait `Copy` y se duplican barato en lugar de moverse. Cuando de verdad necesitas dos dueños de datos del montón, lo dices en voz alta con `.clone()`: las copias profundas son explícitas en Rust, nunca accidentales."
        ],
        "heading": "Tres reglas que sustituyen al recolector de basura"
      },
      {
        "body": [
          "La mayoría de las funciones no necesitan ser dueñas de sus argumentos: solo necesitan mirarlos. Tomar prestado (`&x`) crea una referencia: puedes leer (o, con `&mut x`, modificar) el valor mientras el dueño lo conserva. El borrow checker, la pasada del compilador que impone todo esto, garantiza que la referencia nunca puede sobrevivir a los datos a los que apunta, lo que hace precisamente imposibles las referencias colgantes, el error use-after-free, en Rust seguro.",
          "El contrato de préstamo tiene una cláusula famosa: en cualquier momento puedes tener o cualquier número de referencias inmutables o exactamente una referencia mutable, nunca ambas. Esa única regla, comprobada en tiempo de compilación, es lo que elimina las condiciones de carrera de datos: si dos hilos no pueden sostener simultáneamente una referencia mutable a los mismos datos, no pueden competir por ellos. Los tiempos de vida (las anotaciones `'a` que verás ocasionalmente) son la forma en que el compilador relaciona cuánto tiempo las referencias siguen válidas; la mayoría se infieren, y solo anotas cuando el compilador necesita ayuda para conectar entradas con salidas."
        ],
        "heading": "Préstamos: usarlo sin ser su dueño"
      },
      {
        "body": [
          "Cada referencia tiene un tiempo de vida, el intervalo durante el cual es válida, y la mayoría de las veces el compilador lo infiere. Solo escribes anotaciones de tiempo de vida cuando una función devuelve una referencia y el compilador no puede saber de qué entrada la toma prestada: `fn longest<'a>(a: &'a str, b: &'a str) -> &'a str` dice que el resultado no vive más que ambas entradas. Las anotaciones describen relaciones; nunca extienden cuánto viven los datos.",
          "Cuando el borrow checker rechaza código, la corrección suele ser estructural más que una batalla de anotaciones. Devuelve datos propios (`String` en lugar de `&str`) cuando quien llama debe quedárselos, clona un valor pequeño cuando compartir es incómodo, acorta un préstamo terminándolo antes de la mutación, o reestructura para que una función sea dueña de los datos. Para propiedad genuinamente compartida, `Rc<T>` (un solo hilo) o `Arc<T>` (entre hilos) cuentan referencias en tiempo de ejecución."
        ],
        "heading": "Tiempos de vida en la práctica"
      }
    ],
    "overview": [
      "La propiedad es la idea central de Rust: el mecanismo detrás de la promesa principal. Tres reglas cortas sobre quién es dueño de cada valor sustituyen por completo al recolector de basura: la memoria se libera determinísticamente, en el momento en que su dueño sale de ámbito, sin ningún runtime que pause tu programa para limpiar.",
      "Esta lección cubre las tres reglas, qué se mueve frente a qué se copia, tomar prestado sin quedarse la propiedad, y el contrato de préstamo que convierte las condiciones de carrera en un error de compilación en lugar de un incidente en producción."
    ]
  },
  "rust-structs-enums": {
    "cheatSheet": [
      [
        "impl Point { ... }",
        "Los métodos viven en bloques impl; toman self / &self / &mut self"
      ],
      [
        "enum",
        "Una de varias variantes, cada una capaz de contener datos"
      ],
      [
        "Option<T>: Some / None",
        "Sustituye a null: la ausencia es explícita en el tipo"
      ],
      [
        "Result<T, E>: Ok / Err",
        "El principal tipo de retorno de errores de Rust"
      ],
      [
        "match",
        "Manejo exhaustivo; una variante perdida es error de compilación"
      ],
      [
        "if let Some(x) = opt",
        "Manejo conciso de una sola variante"
      ],
      [
        "#[derive(Debug, Clone)]",
        "Implementar automáticamente traits comunes"
      ],
      [
        "struct Pair(i32, i32)",
        "Estructura tupla: campos posicionales"
      ]
    ],
    "examples": [
      {
        "code": "fn first(v: &Vec<i32>) -> Option<i32> {\n    v.get(0).copied()          // None si está vacío: sin null, sin pánico\n}\n\nmatch first(&v) {\n    Some(x) => println!(\"got {x}\"),\n    None    => println!(\"empty\"),\n}                               // match es exhaustivo: ambos brazos requeridos",
        "title": "Option en lugar de null"
      }
    ],
    "further_reading": [
      {
        "title": "The Book — Structs (estructuras)",
        "url": "https://doc.rust-lang.org/book/ch05-00-structs.html"
      },
      {
        "title": "The Book — Enums and Pattern Matching (enumeraciones y patrones)",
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
          "Una estructura agrupa campos nombrados; los métodos viven por separado en un bloque `impl` y toman `self`, `&self` o `&mut self` según consuman, lean o modifiquen el valor. Las estructuras tupla (`struct Pair(i32, i32)`) ofrecen campos posicionales para envoltorios ligeros. Las capacidades comunes vienen de `derive`: `#[derive(Debug, Clone)]` implementa automáticamente la impresión de depuración y la clonación en lugar de escribir código repetitivo a mano. Y como no hay null ni valor por defecto implícito, cada campo debe inicializarse: la memoria sin inicializar sencillamente no existe como concepto con el que tropezar."
        ],
        "heading": "Estructuras: datos con comportamiento adjunto"
      },
      {
        "body": [
          "Una enumeración Rust es un tipo que es una de varias variantes, donde cada variante puede contener datos: `enum Message { Quit, Move { x: i32, y: i32 }, Write(String) }`. Este único mecanismo sustituye una cantidad notable de maquinaria de otros lenguajes. `Option<T>` —o `Some(T)` o `None`— sustituye a null: un valor que podría estar ausente está visiblemente marcado en su tipo, y el compilador no te dejará usarlo sin manejar el caso `None`. `Result<T, E>` —`Ok(T)` o `Err(E)`— hace el mismo trabajo para operaciones que pueden fallar, y es el principal tipo de error de Rust.",
          "Tony Hoare llamó a null su «error de mil millones de dólares». Rust lo diseña fuera: la ausencia no es una mina escondida en cada referencia, es un valor sobre el que aplicas patrones. La forma segura de manejar cualquier enumeración es `match`, que es exhaustivo: olvida una variante y la compilación falla. Para el caso común de que te importe exactamente una variante, `if let Some(x) = opt` ejecuta su bloque con `x` enlazado, saltándose la ceremonia de un match completo."
        ],
        "heading": "Enumeraciones que llevan datos, y el fin de null"
      },
      {
        "body": [
          "Los traits definen comportamiento que varios tipos pueden implementar, parecido a las interfaces. `trait Shape { fn area(&self) -> f64; }` se implementa con `impl Shape for Circle { ... }`. Las funciones genéricas aceptan cualquier implementador: `fn total<T: Shape>(shapes: &[T]) -> f64`, y el compilador genera una copia especializada para cada tipo. Cuando necesitas una mezcla de tipos en una colección, usa un objeto trait: `Vec<Box<dyn Shape>>`, que despacha en tiempo de ejecución.",
          "Muchos traits comunes pueden derivarse en lugar de escribirse: `#[derive(Debug, Clone, PartialEq)]` da impresión, copia y comparación. Implementar traits estándar como `Display`, `From` y `Default` hace que tus tipos funcionen naturalmente con el resto del lenguaje, por ejemplo dejando que `?` convierta errores automáticamente mediante `From`."
        ],
        "heading": "Traits: comportamiento compartido"
      }
    ],
    "overview": [
      "Rust no tiene clases ni null: dos omisiones que resultan ser funcionalidades. Los datos se modelan con estructuras (campos nombrados, comportamiento adjunto mediante bloques `impl`) y enumeraciones mucho más ricas que sus homónimas en C: cada variante puede llevar sus propios datos. La ausencia y el fallo, los trabajos que null hacía mal, los manejan las enumeraciones `Option` y `Result`, con el compilador obligándote a afrontar ambas.",
      "Esta lección cubre estructuras y métodos, enumeraciones con datos, `Option` y `Result`, y el matching exhaustivo como forma segura de manejarlo todo."
    ]
  },
  "rust-traits-generics": {
    "cheatSheet": [
      [
        "trait",
        "Firmas de métodos que un tipo implementa: la interfaz de Rust"
      ],
      [
        "#[derive(Clone, Debug)]",
        "Impls de traits escritos por el compilador; evita código repetitivo"
      ],
      [
        "fn f<T: Trait>(x: T)",
        "Genérico sobre cualquier T que implemente la cota"
      ],
      [
        "where T: Clone + Debug",
        "Hogar legible para cotas de trait largas"
      ],
      [
        "Monomorfización",
        "Genéricos compilados por tipo concreto: sin costo en ejecución"
      ],
      [
        "dyn Trait / Box<dyn Trait>",
        "Polimorfismo en ejecución vía vtable (colecciones heterogéneas)"
      ],
      [
        "Abstracción sin costo",
        "Construcciones de alto nivel tan rápidas como código escrito a mano"
      ]
    ],
    "examples": [
      {
        "code": "trait Greet {\n    fn name(&self) -> &str;\n    fn hello(&self) -> String {          // implementación por defecto\n        format!(\"Hello, {}!\", self.name())\n    }\n}",
        "title": "Un trait con un método por defecto"
      }
    ],
    "further_reading": [
      {
        "title": "Generic Types, Traits, and Lifetimes — tipos genéricos, traits y tiempos de vida",
        "url": "https://doc.rust-lang.org/book/ch10-00-generics.html"
      },
      {
        "title": "Traits: Defining Shared Behavior — definir comportamiento compartido",
        "url": "https://doc.rust-lang.org/book/ch10-02-traits.html"
      },
      {
        "title": "Generics — Rust by Example (genéricos)",
        "url": "https://doc.rust-lang.org/rust-by-example/generics.html"
      }
    ],
    "learn": [
      {
        "body": [
          "Un trait es un conjunto de firmas de métodos que un tipo puede implementar: el análogo más cercano a una interfaz, sin herencia. `impl Display for Point { ... }` da el comportamiento a `Point`; un trait también puede traer implementaciones de métodos por defecto que los implementadores pueden usar o sobrescribir, reduciendo la repetición. El atributo `derive` que ya has visto (`#[derive(Clone, Debug)]`) son los traits hechos cómodos: el compilador escribe el `impl` por ti. Traits cotidianos como `Default` (un valor cero sensato mediante `::default()`), `PartialEq`/`Eq` (`==` campo a campo) y `Clone` forman el vocabulario que los tipos usan para interoperar."
        ],
        "heading": "Traits: las interfaces de Rust"
      },
      {
        "body": [
          "Una función como `fn largest<T: PartialOrd>(list: &[T]) -> &T` acepta cualquier tipo que implemente la cota, y el compilador genera una copia especializada para cada tipo concreto usado. Esa monomorfización es por qué Rust llama a sus abstracciones sin costo: el código genérico, las cadenas de iteradores y las cotas de trait se compilan a código máquina tan rápido como los equivalentes escritos a mano. Pagas la abstracción en tiempo de compilación, nunca en tiempo de ejecución. Cuando las cotas se alargan, una cláusula `where` (`fn f<T>(x: T) where T: Clone + Debug`) mantiene las firmas legibles."
        ],
        "heading": "Genéricos sin costo en tiempo de ejecución"
      },
      {
        "body": [
          "Los genéricos y los argumentos `impl Trait` despachan estáticamente: el compilador sabe exactamente qué código se ejecuta. Pero a veces necesitas flexibilidad en tiempo de ejecución, como un `Vec` que contenga distintos tipos concretos que comparten comportamiento. Para eso están los objetos trait: `Box<dyn Display>` es un valor asignado en el montón cuyo tipo concreto se resuelve mediante una vtable en tiempo de ejecución. El despacho estático es el valor por defecto y la vía rápida; `dyn Trait` es la elección deliberada cuando la heterogeneidad lo exige. Saber cuál estás usando —y por qué— es parte de escribir Rust idiomático."
        ],
        "heading": "Dos tipos de polimorfismo"
      }
    ],
    "overview": [
      "Rust no tiene herencia ni clases base, y aun así logra parte de la abstracción más potente de cualquier lenguaje de sistemas. El truco son dos mecanismos trabajando juntos: los traits, que definen comportamiento compartido que un tipo puede implementar, y los genéricos, que se monomorfizan en tiempo de compilación, de modo que la abstracción no cuesta nada en tiempo de ejecución.",
      "Esta lección cubre traits y métodos por defecto, genéricos con cotas de trait, las dos estrategias de despacho y qué significa realmente «abstracción sin costo»."
    ]
  },
  "rust-types": {
    "cheatSheet": [
      [
        "let x = 5;",
        "Enlace inmutable por defecto"
      ],
      [
        "let mut x = 5;",
        "Enlace explícitamente mutable"
      ],
      [
        "Ocultación (shadowing)",
        "Nuevo `let` con el mismo nombre; puede cambiar de tipo (a diferencia de mutar)"
      ],
      [
        "const MAX: u32 = 100;",
        "Siempre inmutable, tipada, constante en tiempo de compilación"
      ],
      [
        "i8..i128, u8..u128",
        "Enteros dimensionados; los literales simples son i32 por defecto"
      ],
      [
        "char",
        "Valor escalar Unicode de 4 bytes (no un byte)"
      ],
      [
        "(i32, &str)",
        "Tupla: grupo de tamaño fijo de tipos posiblemente distintos"
      ],
      [
        "x as f64 / .into()",
        "Conversión explícita: Rust nunca convierte implícitamente"
      ],
      [
        "Desbordamiento en depuración",
        "Entra en pánico; en producción da la vuelta; prefiere checked_/wrapping_/saturating_"
      ]
    ],
    "examples": [
      {
        "code": "enum Payment { Card { last4: String }, Cash, Voucher(u32) }\n\nfn describe(p: &Payment) -> String {\n    match p {\n        Payment::Card { last4 } => format!(\"card ending {last4}\"),\n        Payment::Cash => \"cash\".to_string(),\n        Payment::Voucher(v) => format!(\"voucher #{v}\"),\n    }\n}",
        "explanation": "match debe cubrir cada variante, de modo que añadir un nuevo tipo de pago es un error de compilación hasta que cada match lo maneje.",
        "title": "Enumeraciones y match exhaustivo"
      }
    ],
    "further_reading": [
      {
        "title": "The Book — Data Types (tipos de datos)",
        "url": "https://doc.rust-lang.org/book/ch03-02-data-types.html"
      },
      {
        "title": "Rust standard library — Primitive types (tipos primitivos)",
        "url": "https://doc.rust-lang.org/std/primitive.html"
      },
      {
        "title": "Rust by Example — Primitives (primitivos)",
        "url": "https://doc.rust-lang.org/rust-by-example/primitives.html"
      }
    ],
    "learn": [
      {
        "body": [
          "`let x = 5;` crea un enlace inmutable: intenta reasignarlo y el compilador te detiene. La mutabilidad es una elección deliberada y visible: `let mut x = 5;`. Como la mutación siempre está marcada en el sitio de declaración, cualquiera que lea el código ve de un vistazo qué variables pueden cambiar. Es una pequeña disciplina que se acumula en toda una base de código.",
          "La ocultación se parece, pero es un mecanismo distinto: `let x = 5;` seguido más tarde de `let x = \"hello\";` declara un enlace completamente nuevo que simplemente reutiliza el nombre. A diferencia de la mutación, la ocultación puede incluso cambiar el tipo: un modismo común es `let input = get_input(); let input: u32 = input.parse()...`. Y luego está `const`: siempre inmutable, siempre necesita una anotación de tipo explícita, siempre una constante en tiempo de compilación, escrita por convención en SCREAMING_CASE. Donde `let` es un enlace en tiempo de ejecución, `const` es un valor integrado antes de que el programa arranque."
        ],
        "heading": "Inmutable hasta que digas lo contrario"
      },
      {
        "body": [
          "Los enteros de Rust muestran sus tamaños abiertamente: con signo de `i8` a `i128`, sin signo de `u8` a `u128`, más `isize`/`usize` dimensionados al puntero de la plataforma. Un literal pelado como `5` es `i32` por defecto. Un `char` no es un byte: es un valor escalar Unicode de cuatro bytes (un solo byte es `u8`). Las tuplas agrupan un número fijo de tipos posiblemente distintos, accesibles por posición (`t.0`, `t.1`). El compilador infiere tipos agresivamente, pero el lenguaje sigue tipado estática y fuertemente: el tipo de cada valor se conoce en tiempo de compilación.",
          "Lo que Rust no hará es adivinar entre tipos. No hay conversiones numéricas implícitas: `let f: f64 = some_int;` es un error de compilación, y conviertes explícitamente con `as` (`x as f64`) o `.into()`. Parece pedante hasta la primera vez que atrapa un error de truncamiento que habría corrompido datos en silencio en un lenguaje más laxo."
        ],
        "heading": "Un sistema de tipos preciso"
      },
      {
        "body": [
          "El desbordamiento de enteros es una clase clásica de vulnerabilidad, y Rust lo trata como un error que merece salir a la luz. En compilaciones de depuración, la aritmética que desborda entra en pánico: ruidosamente, de inmediato, en la línea exacta. Las compilaciones de producción dan la vuelta (wrap) por defecto por rendimiento, pero el lenguaje te da herramientas explícitas cuando el comportamiento importa: `checked_add` devuelve `Option` (el desbordamiento se convierte en `None`), `wrapping_add` da la vuelta deliberadamente y `saturating_add` se satura en el máximo del tipo. La regla práctica: si un desbordamiento sería un error, usa la variante checked y manéjalo."
        ],
        "heading": "Aritmética con barandillas"
      }
    ],
    "overview": [
      "El sistema de tipos de Rust es estricto, estático y preciso, y empieza con una elección filosófica que la mayoría de los lenguajes hacen al revés: las variables son inmutables salvo que explícitamente decidas lo contrario. Ese único valor por defecto elimina toda una categoría de errores del tipo «¿quién cambió mi variable?» antes de que escribas una línea de lógica.",
      "Esta lección cubre enlaces y mutabilidad, la ocultación (shadowing), la diferencia entre `let` y `const`, los tipos numéricos de Rust y por qué el compilador se niega a adivinar cuando los mezclas."
    ]
  }
};
