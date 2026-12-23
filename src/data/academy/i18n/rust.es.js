// Traducción es (español neutro, registro « tú ») de los mazos Rust
// (8 mazos, 80 tarjetas, 3 puzzles) — tranche de tarjetas del
// 2026-12-23, que acompaña las lecciones Rust traducidas (8/8).
// FUENTE DE AUTORÍA ÚNICAMENTE: leída por scripts/export-content.mjs
// vía cardsI18n.js; nunca importar desde el código de la aplicación
// (las respuestas premium no deben entrar en el bundle público).
// Regla del UUID compartido: cada traducción recubre el UUID inglés
// de la misma tarjeta (el progreso se clave por UUID), nunca un
// UUID nuevo ni un rev aumentado. Comandos, código y siglas quedan
// en inglés. Rangos de longitud de la respuesta correcta uniformes
// (20/20/20/20), dentro del guardarraíl 20–30 % del exportador.
// Títulos y resúmenes tomados de la tranche de catálogo.
// Authoring source only — exporter-read; shared-UUID overlays, see cardsI18n.js.
export default {
  "rust-basics": {
    "cards": {
      "24b1fbb0-3a25-4511-aa33-5fb6eaa4aa8a": {
        "a": "Compila el proyecto y ejecuta el binario resultante, en el caso presente",
        "q": "¿Qué hace `cargo run`?",
        "wrong": [
          "Solo compila el proyecto en target/ sin ejecutarlo nunca después, en la mayoría de los proyectos y configuraciones corrientes",
          "Publica la crate",
          "Formatea el código fuente según el estilo canónico del proyecto, en la mayoría de los proyectos y configuraciones corrientes"
        ],
        "x": "cargo build solo compila; cargo check comprueba tipos rápido sin compilación completa."
      },
      "35e73a32-bcd7-4576-a550-e3998be4e511": {
        "a": "Comprobación rápida de tipos/préstamos sin producir un binario, como se esperaba",
        "q": "¿Qué te aporta `cargo check` frente a `cargo build`?",
        "wrong": [
          "Ejecuta la suite completa de pruebas e informa qué pruebas pasaron o fallaron",
          "Formatea el código",
          "Publica"
        ],
        "x": "Genial para un bucle edición-compilación ajustado."
      },
      "54d1bf02-02be-4363-9a3d-3de9f913b88a": {
        "a": "La herramienta de compilación y gestor de paquetes de Rust",
        "q": "¿Qué es Cargo?",
        "wrong": [
          "El compilador de Rust en sí, invocado directamente sin Cargo",
          "Un linter",
          "Un framework web para construir aplicaciones Rust"
        ],
        "x": "cargo new / build / run / test impulsan la mayoría de los flujos."
      },
      "7aad606e-a713-4ffe-89d3-aec1ec16a34e": {
        "a": "cargo new <name>",
        "q": "¿Cómo creas un proyecto nuevo?",
        "wrong": [
          "rustc new (la variante común)",
          "cargo init --bin solamente",
          "rust create (para esta aplicación)"
        ],
        "x": "Crea el andamiaje de Cargo.toml y src/main.rs."
      },
      "8853dde2-3b5c-4c15-880f-60b224b662a2": {
        "a": "Cargo.toml",
        "q": "¿Qué archivo lista las dependencias de un proyecto?",
        "wrong": [
          "package.json",
          "go.mod",
          "requirements.txt"
        ],
        "x": "Cargo.lock fija versiones exactas para compilaciones reproducibles."
      },
      "8a4be4ed-ff48-4712-af49-ff5ea21bb98d": {
        "a": "Seguridad de memoria sin recolector de basura, impuesta en tiempo de compilación",
        "q": "¿Cuál es la promesa principal de Rust?",
        "wrong": [
          "Solo el runtime más rápido posible, sin ninguna garantía sobre la memoria, en la mayoría de los proyectos y configuraciones corrientes",
          "Tipado dinámico con comprobaciones realizadas solo en tiempo de ejecución, en la mayoría de los proyectos y configuraciones corrientes",
          "Memoria automática vía un GC"
        ],
        "x": "El sistema de propiedad evita el use-after-free y las condiciones de carrera."
      },
      "98a03d9e-f200-4b8f-8e75-70dd774dd6fe": {
        "a": "println!(\"text\")",
        "q": "¿Cómo imprimes una línea en Rust?",
        "wrong": [
          "print(\"text\"), sobre esta base",
          "println(\"text\"), en el caso descrito",
          "console.log(\"text\")"
        ],
        "x": "println! es una macro: fíjate en el signo de exclamación."
      },
      "a4e0e93f-0a14-4dec-b368-467270d69b32": {
        "a": "Es una macro, no una función (en conjunto)",
        "q": "¿Por qué `println!` se escribe con un `!`?",
        "wrong": [
          "Devuelve un error",
          "Es unsafe",
          "Niega la salida"
        ],
        "x": "Las macros se expanden en compilación y pueden tomar argumentos variables/cadenas de formato."
      },
      "c9bf0163-c3d0-4a00-9f5a-4f450402919d": {
        "a": "Con punto y coma; la última expresión sin él es el valor del bloque",
        "q": "¿Cómo se terminan las sentencias en Rust?",
        "wrong": [
          "Con un salto de línea; los puntos y coma son opcionales",
          "Nunca",
          "Solo dentro de funciones"
        ],
        "x": "Rust está orientado a expresiones."
      },
      "df7e7a00-76b3-47ee-aec0-cf5ead9b3fb2": {
        "a": "crates.io, el registro de paquetes de Rust",
        "q": "¿De dónde vienen las crates de la comunidad?",
        "wrong": [
          "npm",
          "PyPI, el registro de paquetes del ecosistema Python",
          "Solo la biblioteca estándar, sin paquetes externos permitidos en ningún proyecto Rust"
        ],
        "x": "Añade una con cargo add <crate>."
      }
    },
    "puzzles": {
      "197b5ac4-8621-458f-82bb-355eee02f7d2": {
        "prompt": "¿Cuántos valores produce el rango 0..5?",
        "x": "0..5 excluye el fin: 0, 1, 2, 3, 4 — cinco valores. Usa 0..=5 para inclusivo."
      },
      "3a988444-4cc7-4d95-9635-427d09173e93": {
        "items": [
          "cargo new app",
          "escribir el código en src/main.rs",
          "cargo check",
          "cargo run"
        ],
        "prompt": "Ordena el flujo de trabajo de Cargo para ejecutar un nuevo programa Rust.",
        "x": "Crea el andamiaje del proyecto, escribe el código, comprueba rápido que compila/toma prestado, luego compila-y-ejecuta."
      }
    },
    "summary": "Qué es Rust, la cadena de herramientas y «hello world».",
    "title": "Fundamentos y Cargo"
  },
  "rust-concurrency": {
    "cards": {
      "01cf0620-3c9b-455a-bd84-d4ad5538f47b": {
        "a": "Para operaciones que el compilador no puede verificar (punteros crudos, FFI, algunos trucos de bajo nivel)",
        "q": "¿Cuándo se necesita la palabra clave `unsafe`?",
        "wrong": [
          "Para toda la concurrencia, ya que cada creación de hilo y cada envío por canal necesita su propio bloque unsafe",
          "Para acelerar cualquier código, como parte de la práctica operativa estándar, como se implementa típicamente",
          "Nunca utilizable"
        ],
        "x": "Estrecha, no desactiva, las comprobaciones: mantén los bloques unsafe pequeños y auditados."
      },
      "0303ce8d-9469-42cd-b4a7-ab5a105282b8": {
        "a": "Arc<Mutex<T>>: conteo atómico de referencias más un mutex",
        "q": "¿Cómo compartes estado mutable entre hilos con seguridad?",
        "wrong": [
          "Un mut static global, una única variable compartida que cada hilo lee y escribe directamente",
          "Rc<RefCell<T>>",
          "Simplemente &mut entre hilos, como se implementa típicamente en la práctica, en uso normal"
        ],
        "x": "Arc comparte la propiedad; Mutex guarda el acceso."
      },
      "2627f1be-2434-4d5a-b21a-be7fb9bf4cee": {
        "a": "Elimina clases enteras de errores (use-after-free, desbordamiento de búfer, condiciones de carrera) en compilación",
        "q": "¿Por qué Rust es atractivo para código de sistemas sensible a la seguridad?",
        "wrong": [
          "Corre en una máquina virtual aislada que bloquea el acceso inseguro a memoria",
          "Desactiva las comprobaciones de límites",
          "No tiene punteros"
        ],
        "x": "Los errores de seguridad de memoria son una enorme parte de los CVE en C/C++."
      },
      "40c9069e-f587-44ce-8b51-fc5094f83d5c": {
        "a": "thread::spawn(|| { ... })",
        "q": "¿Cómo creas un hilo?",
        "wrong": [
          "go func(), la palabra clave que lanza una goroutine ligera en segundo plano",
          "async spawn (en este sistema)",
          "new Thread(), como práctica estándar"
        ],
        "x": "Une el manejador para esperarlo."
      },
      "9e31daf6-2a12-4100-b91a-d3a078ce917e": {
        "a": "Determinísticamente vía propiedad: un valor se descarta (Drop) cuando su dueño sale de ámbito",
        "q": "¿Cómo libera Rust memoria sin un GC?",
        "wrong": [
          "Un GC en segundo plano, un hilo recolector que barre valores inalcanzables mientras el programa sigue corriendo",
          "free() manual",
          "Conteo de referencias en todas partes, en condiciones típicas de producción, en la mayoría de entornos"
        ],
        "x": "Como RAII; predecible, sin pausas."
      },
      "c44f63ee-abba-4ba6-a019-253082e0bfc2": {
        "a": "Send: la propiedad puede moverse a otro hilo; Sync: una referencia puede compartirse entre hilos",
        "q": "¿Qué significan los traits marcadores Send y Sync?",
        "wrong": [
          "Send: un valor puede serializarse; Sync: puede sincronizarse por la red",
          "Marcadores async",
          "Traits de red"
        ],
        "x": "El compilador los usa para imponer seguridad entre hilos."
      },
      "e0af9fe0-8430-4de6-9078-2420dfb4c8be": {
        "a": "Para transferir la propiedad de las variables capturadas al hilo, en una configuración típica",
        "q": "¿Por qué usar a menudo `move` con un cierre de hilo?",
        "wrong": [
          "Para copiarlas, duplicando cada variable capturada para que el hilo obtenga su propia versión",
          "Para hacerlo async",
          "Es cosmético"
        ],
        "x": "Asegura que los datos sobrevivan al préstamo entre hilos."
      },
      "e50eb6cf-ee7c-4174-9d2a-3b211986e6dd": {
        "a": "Las reglas de propiedad/préstamo rechazan condiciones de carrera en compilación",
        "q": "¿Qué significa «concurrencia sin miedo» en Rust?",
        "wrong": [
          "No hay hilos",
          "Un planificador en ejecución arregla las carreras",
          "Los bloqueos son automáticos"
        ],
        "x": "Muchos errores de concurrencia se vuelven errores de compilación."
      },
      "e6100082-2bd3-49c8-9cfd-43537bb138c1": {
        "a": "std::sync::mpsc (multiprodutor, monoconsumidor), como práctica estándar",
        "q": "¿Cuál es el tipo de canal de Rust para paso de mensajes?",
        "wrong": [
          "Canales de Go, las colas de mensajes integradas que las goroutines usan para pasar valores",
          "Pipe",
          "Queue<T>"
        ],
        "x": "tx.send(v) y rx.recv() mueven valores entre hilos."
      },
      "eddbeeb1-721b-4103-a7a4-248927a9711d": {
        "a": "Arc usa conteo atómico de referencias y es seguro entre hilos (Send + Sync); Rc no",
        "q": "¿Por qué Arc en lugar de Rc entre hilos?",
        "wrong": [
          "Rc usa conteo atómico de referencias y es seguro entre hilos; Arc es de un solo hilo",
          "Rc es más rápido y seguro",
          "Arc es de un solo hilo"
        ],
        "x": "Rc es solo para compartir en un solo hilo."
      }
    },
    "summary": "Hilos, estado compartido y ausencia de condiciones de carrera desde la compilación.",
    "title": "Concurrencia sin miedo y seguridad"
  },
  "rust-control-functions": {
    "cards": {
      "06cf464b-4db4-46d8-afc9-419a9ee819e8": {
        "a": "Sí: los patrones pueden desestructurar y enlazar, p. ej. Some(x) enlaza x",
        "q": "¿Puede `match` enlazar partes del valor coincidente?",
        "wrong": [
          "No, los patrones solo comprueban igualdad y nunca extraen valores, en la mayoría de los proyectos y configuraciones corrientes",
          "Solo literales, de modo que un patrón nunca puede extraer un valor de lo que se compara",
          "Solo con if let, nunca dentro de un match completo y exhaustivo, en la mayoría de los proyectos y configuraciones corrientes"
        ],
        "x": "Desestructuración potente y exhaustiva."
      },
      "3facc330-4797-4937-8f4b-614e8ad2618b": {
        "a": "Para patrones concisos de un solo patrón, ignorando el resto",
        "q": "¿Para qué se usa `if let`?",
        "wrong": [
          "Un ternario, la expresión corta if-else que elige uno de dos valores en una sola línea",
          "Un bucle",
          "Declarar un cierre, como se configura comúnmente en producción, como se entiende comúnmente"
        ],
        "x": "P. ej. if let Some(x) = opt { ... }."
      },
      "4bbd662c-e5b4-4ea7-ba45-192cca3feff3": {
        "a": "0, 1, 2, 3, 4 (fin exclusivo)",
        "q": "¿Qué incluye el rango `0..5`?",
        "wrong": [
          "De 0 a 5, incluyendo el valor final como último elemento del rango",
          "De 1 a 5 (en una configuración típica)",
          "Solo 0 y 5 (para este servicio)"
        ],
        "x": "Usa 0..=5 para un rango inclusivo."
      },
      "50c5a3d7-51fa-495e-9282-01435c1d0242": {
        "a": "Deben ser exhaustivos: cada caso posible manejado",
        "q": "¿Qué exige `match` de sus brazos?",
        "wrong": [
          "Solo los casos comunes, dejando los raros o inesperados para que el programa los ignore con seguridad",
          "Un defecto es opcional, en un entorno de producción típico, en este entorno",
          "Como máximo 2 brazos, como se configura comúnmente en producción, a efectos prácticos"
        ],
        "x": "Usa _ como atrapatodo."
      },
      "7a267821-66e3-4151-a035-36dbb249e241": {
        "a": "break value; — loop es una expresión",
        "q": "¿Cómo devuelves un valor desde un `loop`?",
        "wrong": [
          "return dentro de loop, que entrega el valor desde la función envolvente de una vez",
          "yield value (para la mayoría de cargas de producción)",
          "Los bucles no pueden devolver valores (en este proceso)"
        ],
        "x": "P. ej. let r = loop { break 10; };"
      },
      "9221076c-1ecb-4afb-8a51-401ba1ba86cc": {
        "a": "loop (infinito), while y for (sobre un iterador/rango), en principio",
        "q": "¿Cuáles son las tres formas de bucle de Rust?",
        "wrong": [
          "Solo for, la única forma de bucle que Rust ofrece para repetir un bloque de código",
          "for y do-while, las dos formas heredadas de los lenguajes de la familia C",
          "while y goto, para saltar directamente a una etiqueta en el código"
        ],
        "x": "for x in 0..5 itera un rango."
      },
      "ae5d89de-3205-44be-ab04-2bd098b4a3ab": {
        "a": "Sí: devuelve un valor: let n = if cond { 1 } else { 2 };",
        "q": "¿`if` es una expresión en Rust?",
        "wrong": [
          "No, solo una sentencia",
          "Solo cuando se usa dentro de un bucle",
          "Solo con return"
        ],
        "x": "Ambas ramas deben tener el mismo tipo."
      },
      "d54b923a-b1ca-43a4-be2b-21faa3cd6edf": {
        "a": "El tipo unidad () — efectivamente nada",
        "q": "¿Qué devuelve una función sin `-> Type`?",
        "wrong": [
          "`null`, como en la mayoría de lenguajes de la familia C (en este entorno)",
          "`0`, el entero por defecto (en la mayoría de configuraciones)",
          "Un error de compilación salvo que la función termine con `return`"
        ],
        "x": "Como void en otros sitios."
      },
      "df5997ad-6151-44f8-86d1-e49607d6c94a": {
        "a": "Una expresión se evalúa como un valor; una sentencia no. Añadir ; convierte una expresión en sentencia",
        "q": "¿Cuál es la diferencia entre una expresión y una sentencia?",
        "wrong": [
          "Una sentencia se evalúa como un valor; una expresión no. Añadir ; convierte una sentencia en expresión, como se esperaba",
          "Las sentencias siempre devuelven valores que se pueden asignar a una variable, en la mayoría de los proyectos y configuraciones corrientes",
          "Las expresiones siempre terminan en punto y coma, como las sentencias, en la mayoría de los proyectos y configuraciones corrientes"
        ],
        "x": "Por eso la última línea de un bloque no lleva punto y coma."
      },
      "e35d401b-61c1-45cb-8133-5ba27ffc00d7": {
        "a": "Como la expresión final sin punto y coma, o con `return` (en conjunto)",
        "q": "¿Cómo devuelve un valor una función?",
        "wrong": [
          "Solo con una sentencia return explícita",
          "Mediante un parámetro de salida",
          "Imprimiéndolo"
        ],
        "x": "El tipo de retorno sigue a -> ."
      }
    },
    "summary": "if/loop/match como expresiones, y las funciones.",
    "title": "Flujo de control y funciones"
  },
  "rust-errors": {
    "cards": {
      "0b2c63de-25a3-442d-9fd2-b2d1020be0ec": {
        "a": "Iterator (vía IntoIterator), para uso general",
        "q": "¿Qué trait impulsa `for x in collection`?",
        "wrong": [
          "Loopable, el trait marcador que un tipo implementa para funcionar en un bucle for",
          "Range",
          "Index"
        ],
        "x": "Adaptadores como map/filter/collect se componen perezosamente."
      },
      "1d79baa2-42c8-4e8f-941b-b71c7386e294": {
        "a": "Entra en pánico (se estrella): extrae el valor solo ante Ok/Some, para este servicio",
        "q": "¿Qué hace `.unwrap()` ante un Err/None?",
        "wrong": [
          "Devuelve un defecto, un valor de respaldo que el programa sigue usando cuando falta el resultado",
          "Devuelve null",
          "Registra y continúa, como parte de la práctica operativa estándar, para la mayoría de cargas"
        ],
        "x": "Bien para prototipos; prefiere ? o match en código real."
      },
      "507d3790-4af5-4787-833b-e65d350db0f0": {
        "a": "String es una cadena UTF-8 propia y creciente; &str es una rebanada de cadena prestada",
        "q": "¿Cuál es la diferencia entre String y &str?",
        "wrong": [
          "&str es una cadena UTF-8 propia y creciente; String es una rebanada de cadena prestada, en el caso presente",
          "&str es propia",
          "String es de tamaño fijo, en una configuración convencional de producción, en un entorno típico"
        ],
        "x": "Los parámetros de función suelen tomar &str."
      },
      "7e3efc19-01a5-4cb3-b638-712c9f11575e": {
        "a": "Devuelve temprano con el Err/None si un Result/Option no es Ok/Some, si no lo desempaqueta",
        "q": "¿Qué hace el operador `?`?",
        "wrong": [
          "Afirma no-nulo",
          "Atrapa un pánico",
          "Ignora el error y continúa con un valor por defecto"
        ],
        "x": "Propagación de errores limpia sin código repetitivo."
      },
      "8359394f-eb65-4d88-aa20-bac95691984b": {
        "a": "Vec<T>",
        "q": "¿Qué tipo es un arreglo creciente?",
        "wrong": [
          "Array [T; N]",
          "List<T>",
          "Slice"
        ],
        "x": "push para añadir; indexar una mala posición entra en pánico, .get devuelve Option."
      },
      "89cb327c-bbf5-4b20-bdc0-d841bdd7129b": {
        "a": "HashMap<K, V> (en la práctica estándar)",
        "q": "¿Qué tipo es un mapa hash?",
        "wrong": [
          "Dict<K, V>, el tipo diccionario genérico que Rust ofrece para almacenamiento clave-valor",
          "Map<K,V>",
          "Object"
        ],
        "x": "Leer una clave devuelve una Option."
      },
      "8aec9987-966f-422e-a0c6-8c9b73a583e7": {
        "a": "Entra en pánico con TU mensaje, haciendo el fallo más fácil de diagnosticar, en conjunto",
        "q": "¿En qué es `.expect(\"msg\")` mejor que `.unwrap()`?",
        "wrong": [
          "Nunca entra en pánico, devolviendo en su lugar un respaldo seguro cuando el valor falta",
          "Devuelve el mensaje, como se implementa típicamente en la práctica, por regla general",
          "Reintenta"
        ],
        "x": "Sigue siendo un pánico: úsalo deliberadamente."
      },
      "9b0fbb78-579e-45be-b538-e5fd59a34750": {
        "a": "Usa .get(i), que devuelve Option<&T>",
        "q": "¿Cómo indexas un Vec con seguridad sin arriesgar un pánico?",
        "wrong": [
          "v.at(i), el accesor con comprobación de límites que devuelve una opción en lugar de entrar en pánico",
          "v.index(i), en un entorno típico de producción, por este medio",
          "Simplemente v[i], como se implementa típicamente en la práctica, en la mayoría de configuraciones"
        ],
        "x": "v[i] entra en pánico fuera de rango."
      },
      "a3d2d467-3c02-472f-8f56-3e9c9f0fc574": {
        "a": "Cada elemento por referencia compartida, dejando v utilizable después, en este contexto",
        "q": "¿Qué toma prestado iterar con `for x in &v`?",
        "wrong": [
          "Mueve cada elemento, quedándose la propiedad de cada ítem fuera del vector al iterar",
          "Copia todo el Vec, como parte de la práctica operativa estándar, como se configura normalmente",
          "Consume v"
        ],
        "x": "Usa &mut v para mutar elementos."
      },
      "f5d63e89-0d9f-4a87-9385-ce506a46c511": {
        "a": "Para errores/invariantes irrecuperables, no para errores esperados y manejables",
        "q": "¿Cuándo deberías llamar a `panic!`?",
        "wrong": [
          "Para cada error, de modo que incluso fallos esperados como un archivo ausente estrellen el programa de una vez",
          "En lugar de devolver, como parte de la práctica operativa estándar, en un entorno típico",
          "Para registrar una advertencia"
        ],
        "x": "Los errores esperados deberían ser Result."
      }
    },
    "summary": "Vec, String, HashMap, Result y el operador ?.",
    "title": "Colecciones y manejo de errores"
  },
  "rust-ownership": {
    "cards": {
      "4080fce1-a8f2-4242-bc43-966562e09d81": {
        "a": "Una referencia a memoria liberada/fuera de ámbito: Rust la rechaza en compilación",
        "q": "¿Qué es una referencia colgante y Rust permite una?",
        "wrong": [
          "Permitida solo con unsafe, en las condiciones descritas aquí, sobre esta base, en la mayoría de los proyectos y configuraciones corrientes",
          "Permitida, es una advertencia, de modo que el compilador deja correr el programa y solo marca la referencia riesgosa",
          "Común y está bien en el código Rust cotidiano de la mayoría de los proyectos actuales"
        ],
        "x": "Los tiempos de vida garantizan que una referencia nunca sobrevive a sus datos."
      },
      "489bc4bb-59ba-4a4b-9c56-f03eb3df89a5": {
        "a": "Implementan el trait Copy, de modo que se copian barato, no se mueven",
        "q": "¿Por qué los enteros NO se mueven al asignarse?",
        "wrong": [
          "Son referencias, vistas prestadas a memoria propiedad de otro sitio del programa",
          "Rust copia todo, como se configura comúnmente en producción, como se configura normalmente",
          "Los enteros son inmutables, como parte de la práctica operativa estándar, para esta configuración"
        ],
        "x": "Los tipos Copy viven enteramente en la pila."
      },
      "4cd37525-2419-4f5d-b8d5-aad6c1d7f2c9": {
        "a": "Cada valor tiene un dueño; hay un dueño a la vez; cuando el dueño sale de ámbito el valor se descarta, en condiciones operativas ordinarias",
        "q": "¿Cuáles son las tres reglas de propiedad?",
        "wrong": [
          "Los valores pueden tener muchos dueños; la memoria se libera cuando el último dueño termina de usarla",
          "La memoria es manual",
          "Un GC es dueño de todo"
        ],
        "x": "Esto libera memoria determinísticamente, sin GC."
      },
      "5f737f39-4d48-477d-9202-d5d7ce4907ca": {
        "a": "En cualquier momento: o UNA referencia mutable O cualquier número de referencias inmutables, no ambas, como parte de la administración rutinaria",
        "q": "¿Cuál es la regla de préstamo sobre mutabilidad?",
        "wrong": [
          "Cualquier número de referencias mutables, mientras no existan inmutables",
          "Solo una referencia en total",
          "Sin referencias permitidas"
        ],
        "x": "Esto evita condiciones de carrera en tiempo de compilación."
      },
      "659209af-ac98-47ff-a5ff-30a50a878400": {
        "a": "Un préstamo mutable exclusivo: solo puede existir uno a la vez",
        "q": "¿Qué es `&mut x`?",
        "wrong": [
          "Una copia que puedes editar, un valor propio separado que deja intacto el enlace original",
          "Un préstamo compartido",
          "Un movimiento"
        ],
        "x": "Te deja modificar sin ser dueño."
      },
      "961f9202-e730-4e00-8270-9d0c9b066b00": {
        "a": "La pasada del compilador que impone las reglas de préstamo/tiempo de vida",
        "q": "¿Qué es el borrow checker?",
        "wrong": [
          "Un GC en ejecución, un recolector en segundo plano que libera memoria mientras el programa corre",
          "Un linter que puedes desactivar, en condiciones típicas de producción, como se configura comúnmente",
          "Un perfilador"
        ],
        "x": "Rechaza referencias colgantes y alias+mutación en tiempo de compilación."
      },
      "c1817070-ecbd-404e-b605-5cb7fc457bb3": {
        "a": "Una referencia que puedes usar sin quedarte la propiedad",
        "q": "¿Qué te da tomar prestado (`&x`)?",
        "wrong": [
          "Una copia, un segundo valor propio con los mismos datos que el enlace original",
          "La propiedad",
          "Un movimiento"
        ],
        "x": "El dueño conserva el valor; el préstamo no debe sobrevivirlo."
      },
      "cec98162-923f-4ae3-97f1-a9f0705fc591": {
        "a": "La propiedad se MUEVE a b; a ya no es utilizable",
        "q": "¿Qué pasa con `let b = a;` cuando a es una String?",
        "wrong": [
          "a se copia, de modo que ambos enlaces siguen funcionando con sus propios datos del montón independientes",
          "Ambos comparten y mutan (como se describe comúnmente)",
          "a se vuelve null, como se configura comúnmente en producción, en términos generales"
        ],
        "x": "Usar a después es un error de compilación (sin copia superficial de los datos del montón)."
      },
      "ea3c423e-75cf-4986-90e6-7ed895aa0136": {
        "a": "Una región en tiempo de compilación en que una referencia es válida; a veces anotada 'a",
        "q": "¿Qué es un tiempo de vida?",
        "wrong": [
          "Un temporizador en ejecución, una cuenta atrás que empieza al crear una referencia y la libera en cero",
          "Un hilo",
          "Una generación de GC"
        ],
        "x": "La mayoría se infieren; las anotaciones relacionan tiempos de vida de entradas/salidas."
      },
      "ee7f7b62-4f7b-46d4-9048-c3d3169f46b1": {
        "a": "Llama a .clone() explícitamente (la forma estándar)",
        "q": "¿Cómo copias profundamente datos del montón cuando de verdad necesitas dos dueños?",
        "wrong": [
          "Simplemente asígnalo, dejando que el nuevo enlace se quede la misma asignación del montón",
          "Usa &",
          "copy()"
        ],
        "x": "Clone es explícito para que las copias nunca sean ocultas/accidentales."
      }
    },
    "puzzles": {
      "c2d5b77a-d759-4533-8ecd-c863d85bdfb7": {
        "items": [
          "Cualquier número de referencias inmutables &T",
          "Exactamente una referencia mutable &mut T",
          "Nunca ambas al mismo tiempo"
        ],
        "prompt": "Ordena las reglas de préstamo de más a menos permisiva por cantidad.",
        "x": "Comparte libremente O muta exclusivamente: el compilador prohíbe alias y mutación juntos, lo que evita condiciones de carrera."
      }
    },
    "summary": "La idea central de Rust: quién es dueño de la memoria y las reglas de préstamo.",
    "title": "Propiedad y préstamos"
  },
  "rust-structs-enums": {
    "cards": {
      "0b451aad-d997-458d-8058-5e3b1470a62d": {
        "a": "Una estructura con campos posicionales sin nombre, p. ej. struct Pair(i32, i32)",
        "q": "¿Qué es una estructura tupla?",
        "wrong": [
          "Una tupla, un grupo ordenado simple de valores sin nombre de estructura envolviéndolo",
          "Una enumeración",
          "Una estructura nombrada"
        ],
        "x": "Acceso por .0, .1."
      },
      "2cb6052b-f02b-4180-8d22-d4879bb0751f": {
        "a": "Ejecuta el bloque con x enlazado solo cuando opt es Some, en muchos casos",
        "q": "¿Qué hace `if let Some(x) = opt`?",
        "wrong": [
          "Siempre se ejecuta, ejecutando el bloque contenga la opción un valor o esté vacía",
          "Declara x globalmente, en un entorno típico de producción, en la mayoría de configuraciones",
          "Entra en pánico ante None, en las condiciones descritas aquí, en este contexto"
        ],
        "x": "Una alternativa concisa a un match completo."
      },
      "2dc47bd1-b2a6-426d-b930-c873b355fd95": {
        "a": "La ausencia se modela con Option, de modo que no puedes usar accidentalmente un valor ausente",
        "q": "¿Por qué no hay null en Rust?",
        "wrong": [
          "Hay null, pero solo para tipos puntero",
          "null es solo unsafe",
          "Usa 0 en su lugar"
        ],
        "x": "El «error de mil millones de dólares» se diseña fuera."
      },
      "3cb9343b-6bc0-4de8-ae56-552528fbaea3": {
        "a": "En un bloque impl: impl Point { fn dist(&self) -> f64 { ... } }, para este servicio",
        "q": "¿Cómo añades métodos a una estructura?",
        "wrong": [
          "Dentro del cuerpo de la estructura, tras los campos",
          "Con la palabra clave method",
          "Solo como funciones libres"
        ],
        "x": "Los métodos toman self, &self o &mut self."
      },
      "71fa8daa-ee6d-4038-92aa-7dab273dc8bc": {
        "a": "match: es exhaustivo, de modo que una variante perdida es error de compilación, como se indica aquí",
        "q": "¿Cómo manejas cada variante de enumeración con seguridad?",
        "wrong": [
          "Una cadena de if, una serie de condiciones que comprueba cada variante por turno hasta que una coincide",
          "Un switch con defecto, en condiciones típicas de producción, en una configuración convencional",
          "try/catch"
        ],
        "x": "Añade brazos o un atrapatodo _."
      },
      "77515e26-182d-452d-93fd-c052477b059b": {
        "a": "Null: es Some(T) o None",
        "q": "¿Qué sustituye `Option<T>`?",
        "wrong": [
          "Una excepción, un error lanzado que quien llama atrapa cuando algo sale mal",
          "Un puntero (en este despliegue)",
          "Un Result (para este despliegue)"
        ],
        "x": "El compilador te obliga a manejar el caso None."
      },
      "82f3ea98-4a94-49e1-81e7-cf2a053c0924": {
        "a": "No: todos los campos deben inicializarse (o derivar/implementar Default), para esta plataforma",
        "q": "¿Una estructura Rust tiene automáticamente un estado null/por defecto?",
        "wrong": [
          "Sí, todos ceros, de modo que cada campo empieza en cero o su valor vacío sin configuración",
          "Sí, null",
          "Solo para números"
        ],
        "x": "Sin memoria sin inicializar."
      },
      "9eac4417-9a4c-4a00-922f-cf959cbf6ab0": {
        "a": "Formato de depuración automático para imprimir la estructura con {:?}, en términos simples",
        "q": "¿Qué obtienes al derivar `#[derive(Debug)]`?",
        "wrong": [
          "Serialización a JSON, convirtiendo la estructura en una cadena JSON lista para enviar o guardar",
          "Un constructor",
          "Seguridad entre hilos"
        ],
        "x": "Derivaciones comunes: Debug, Clone, PartialEq."
      },
      "a4159265-f36c-4fcd-bbfb-86230017f158": {
        "a": "Un tipo que es una de varias variantes, cada una capaz de contener datos",
        "q": "¿Qué modela una enumeración en Rust?",
        "wrong": [
          "Solo constantes enteras, un conjunto fijo de etiquetas numeradas sin datos en ninguna variante",
          "Una jerarquía de clases",
          "Un mapa"
        ],
        "x": "Mucho más rica que las enumeraciones de C."
      },
      "a924bc1c-7015-44fb-a16d-ef8ad9417c52": {
        "a": "Éxito Ok(T) o fallo Err(E)",
        "q": "¿Qué representa `Result<T, E>`?",
        "wrong": [
          "Un valor anulable, o un resultado real o null cuando no se produjo resultado",
          "Solo un resultado de hilo (para esta plataforma)",
          "Un booleano (como se configura normalmente)"
        ],
        "x": "El principal tipo de retorno de errores de Rust."
      }
    },
    "summary": "Modelado de datos con estructuras, enumeraciones, Option y Result.",
    "title": "Estructuras, enumeraciones y patrones"
  },
  "rust-traits-generics": {
    "cards": {
      "1b20cb5d-51a1-4f48-a13b-146e95861e53": {
        "a": "Un conjunto de firmas de métodos que un tipo puede implementar: la interfaz de Rust",
        "q": "¿Qué es un trait?",
        "wrong": [
          "Una clase base de la que los tipos heredan campos y métodos",
          "Una estructura",
          "Un módulo"
        ],
        "x": "impl Trait for Type proporciona el comportamiento."
      },
      "4a5516e3-2620-40d7-9578-1b59fc875c2a": {
        "a": "Un ::default() que produce un valor cero/vacío sensato",
        "q": "¿Qué te da el trait `Default`?",
        "wrong": [
          "Clonación, un método que hace una copia profunda del valor cuando el código la necesita",
          "Igualdad",
          "Ordenación"
        ],
        "x": "Derívalo para estructuras simples."
      },
      "4d1f6e93-3643-4649-970f-314faa82e6c8": {
        "a": "Sí: los tipos pueden usarlas o sobrescribirlas",
        "q": "¿Puede un trait proporcionar implementaciones de métodos por defecto?",
        "wrong": [
          "No, un trait solo lista firmas y cada implementador debe escribir cada método él mismo",
          "Solo para estructuras (en esta aplicación)",
          "Solo un método (en condiciones normales)"
        ],
        "x": "Reduce la repetición entre implementadores."
      },
      "5fd58eb7-4454-476c-9d65-d742599e67e2": {
        "a": "En una cláusula where: fn f<T>(x: T) where T: Trait + Clone (en el uso diario)",
        "q": "¿Dónde pueden escribirse las cotas de trait para legibilidad?",
        "wrong": [
          "Solo en línea, escritas justo tras el parámetro de tipo donde se declara la función",
          "En Cargo.toml",
          "No pueden moverse, como parte de la práctica operativa estándar, en este contexto"
        ],
        "x": "Útil cuando las cotas se alargan."
      },
      "639a421e-f60c-4f7c-a713-4d02a382dc83": {
        "a": "Las construcciones de alto nivel (genéricos, iteradores) se compilan a código tan rápido como equivalentes escritos a mano, como se implementa típicamente en la práctica",
        "q": "¿Qué es la «abstracción sin costo»?",
        "wrong": [
          "Abstracciones que no cuestan nada escribir porque el compilador las genera",
          "Sin tiempo de compilación",
          "Un optimizador en ejecución"
        ],
        "x": "No pagas nada en ejecución por la abstracción."
      },
      "655011ac-9916-4e9a-a16b-d15fd77a5cdf": {
        "a": "Implementa automáticamente esos traits para tu tipo",
        "q": "¿Qué hace `#[derive(Clone, Debug)]`?",
        "wrong": [
          "Los importa, trayendo Clone y Debug al ámbito para que el código pueda usarlos",
          "Hace genérico el tipo (en la mayoría de entornos)",
          "Añade un constructor (en un entorno típico de producción)"
        ],
        "x": "Ahorra escribir impls repetitivos."
      },
      "795ec662-a84d-49f9-9b3b-1f4391f7dbd1": {
        "a": "Los genéricos (impl/<T>) despachan estáticamente; los objetos dyn Trait despachan en ejecución vía vtable",
        "q": "¿Despacho estático frente a dinámico en Rust?",
        "wrong": [
          "Rust no tiene despacho dinámico",
          "Los objetos dyn Trait despachan estáticamente; los genéricos despachan en ejecución vía vtable",
          "dyn es en tiempo de compilación"
        ],
        "x": "El estático es más rápido; dyn permite colecciones heterogéneas."
      },
      "b48539b7-1182-4d31-b7fe-3d8107bde5e0": {
        "a": "Comparar valores con == y !=",
        "q": "¿Qué habilitan `PartialEq`/`Eq`?",
        "wrong": [
          "Ordenar, disponiendo valores de menor a mayor cuando se comparan",
          "Hashing",
          "Impresión"
        ],
        "x": "Derívalos para comparar estructuras campo a campo."
      },
      "c25c4c52-9272-482e-bc85-1a45c4005603": {
        "a": "Un objeto trait asignado en el montón para polimorfismo en ejecución",
        "q": "¿Para qué es `Box<dyn Trait>`?",
        "wrong": [
          "Una estructura genérica, un tipo con un marcador que quien llama rellena con un tipo concreto",
          "Un puntero inteligente a un número (como se configura comúnmente en producción)",
          "Un manejador de hilo, en condiciones típicas de producción, para esta red"
        ],
        "x": "Deja que un Vec contenga distintos tipos concretos que comparten un trait."
      },
      "d39d0818-1f86-4820-9660-420643a5fbe7": {
        "a": "fn f<T: Trait>(x: T) acepta cualquier T que implemente Trait (en el uso diario)",
        "q": "¿Cómo funcionan los genéricos más cotas de trait?",
        "wrong": [
          "Comprobaciones de tipo en ejecución, inspeccionando el tipo concreto mientras el programa corre para elegir el código",
          "Reflexión",
          "Despacho dinámico siempre, en las condiciones descritas aquí, en esta red"
        ],
        "x": "Monomorfizado en compilación: una abstracción sin costo."
      }
    },
    "summary": "Comportamiento compartido y abstracción sin costo.",
    "title": "Traits y genéricos"
  },
  "rust-types": {
    "cards": {
      "069750d1-9e5e-4e6c-9af3-e8abdef31a2a": {
        "a": "Un valor escalar Unicode de 4 bytes",
        "q": "¿De qué tipo es un `char` en Rust?",
        "wrong": [
          "Un byte, exactamente como un char de C que contiene un solo carácter ASCII",
          "Una cadena de C (como se despliega típicamente)",
          "Un int pequeño (en esta arquitectura)"
        ],
        "x": "No un solo byte: eso es u8."
      },
      "4f25fd0b-c9f8-4ff8-b611-8ee3d9a2608f": {
        "a": "const es siempre inmutable, requiere anotación de tipo y es constante en compilación",
        "q": "¿Cuál es la diferencia entre un enlace `let` y una `const`?",
        "wrong": [
          "Son idénticas, de modo que una const puede reasignarse y un enlace let no necesita anotación de tipo",
          "const puede ser mutable, como parte de la práctica operativa estándar, en condiciones estándar",
          "let debe llevar tipo"
        ],
        "x": "let es un enlace normal; las const usan SCREAMING_CASE."
      },
      "85e9b6c5-50db-405a-a6be-d06a6db33031": {
        "a": "Entra en pánico",
        "q": "¿Qué hace Rust si la aritmética entera desborda en una compilación de depuración?",
        "wrong": [
          "Da la vuelta en silencio siempre",
          "Devuelve null",
          "Lanza una excepción que atrapas"
        ],
        "x": "Las compilaciones de producción dan la vuelta por defecto; usa métodos checked/wrapping/saturating para ser explícito."
      },
      "97d0a5bf-3876-4595-a8c5-e1c628009684": {
        "a": "Un grupo ordenado de tamaño fijo de valores de tipos posiblemente distintos, como se pretendía",
        "q": "¿Qué es una tupla?",
        "wrong": [
          "Una lista creciente de valores que puede cambiar de longitud al añadir o quitar elementos",
          "Un mapa",
          "Una estructura con nombres, como se implementa típicamente en la práctica, en estas condiciones"
        ],
        "x": "Acceso por posición: t.0, t.1."
      },
      "9ad0a8c7-3724-4404-9db5-702ee3035c59": {
        "a": "No: debes convertir explícitamente, p. ej. `x as f64` o .into()",
        "q": "¿Rust hace conversiones numéricas implícitas?",
        "wrong": [
          "Sí, automáticamente, de modo que un i32 fluye a un f64 dondequiera que el código mezcle ambos tipos",
          "Solo ensanchamiento",
          "Solo en aritmética, en las condiciones descritas aquí, para este fin"
        ],
        "x": "Mezclar tipos es si no un error de compilación."
      },
      "a572cb19-c739-4ce2-9c1f-3568a8ad6706": {
        "a": "No: `let x = 5;` es inmutable; añade `mut` para permitir cambios (la forma estándar)",
        "q": "¿Las variables son mutables por defecto en Rust?",
        "wrong": [
          "Sí, siempre mutables, de modo que cualquier enlace puede reasignarse en cualquier punto del programa",
          "Solo los números son inmutables, en las condiciones descritas aquí, para este despliegue",
          "Solo con const"
        ],
        "x": "La inmutabilidad por defecto evita una clase de errores."
      },
      "a880b166-cae9-4ce4-a673-9f137ed541e2": {
        "a": "i8..i128 y u8..u128, más isize/usize, en el caso presente",
        "q": "¿Cómo son los tipos enteros con/sin signo de Rust?",
        "wrong": [
          "Solo int, un único tipo entero que crece o encoge para cualquier valor",
          "Solo i64",
          "Dimensionados dinámicamente"
        ],
        "x": "El tipo entero por defecto es i32."
      },
      "b16844d3-033e-4e36-bb47-83f48e788057": {
        "a": "Inferido como i32 desde el literal y el uso",
        "q": "¿Cuál es el tipo de `let x = 5;`?",
        "wrong": [
          "Tipado dinámicamente, con el tipo decidido cuando el programa se ejecuta y no al compilar",
          "Siempre i64, en las condiciones descritas aquí, en términos simples",
          "Sin tipo hasta usarse (en un entorno típico)"
        ],
        "x": "Rust infiere la mayoría de tipos pero está tipado estática y fuertemente."
      },
      "ed264a79-987c-410c-bdf1-3bd34762c04e": {
        "a": "Declarar una nueva variable con el mismo nombre usando let, sustituyendo el enlace anterior",
        "q": "¿Qué es la «ocultación» (shadowing)?",
        "wrong": [
          "Mutar la variable existente en su sitio, lo que requiere `mut`",
          "Una variable global que sustituye a una local del mismo nombre",
          "Ocultar un campo de estructura a otros módulos con un modificador privado"
        ],
        "x": "Puede incluso cambiar el tipo; distinto de mutar."
      },
      "fd967681-d6e9-4dc4-bb63-80330a033729": {
        "a": "let mut x = 5;",
        "q": "¿Cómo haces mutable una variable?",
        "wrong": [
          "var x = 5, la palabra clave que otros lenguajes usan para declarar una variable cambiante",
          "mutable x = 5 (para uso general)",
          "let x! = 5 (en la práctica)"
        ],
        "x": "Entonces x puede reasignarse."
      }
    },
    "summary": "Inmutabilidad por defecto, tipos escalares y ocultación (shadowing).",
    "title": "Variables, tipos y mutabilidad"
  }
};
