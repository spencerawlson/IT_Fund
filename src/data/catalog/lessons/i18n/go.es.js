// Traducción es (español neutro, registro « tú ») de las lecciones
// Go Programming (8/8: go-basics … go-stdlib-testing, completado el
// 2026-12-23) — fuente de autoría únicamente, leída por
// scripts/export-content.mjs. Nunca importar desde el código de la
// aplicación: los cuerpos premium traducidos pasan por la API de
// contenido con derecho de acceso, como el inglés. Estructura
// estrictamente paralela a ../go.js: la prueba de paridad
// src/i18n/lessonI18n.test.js lo verifica. Los comandos, el código y
// las siglas quedan en inglés; los comentarios y etiquetas se
// traducen.

/** @type {Record<string, import('../../schema').LessonContent>} */
export default {
  "go-basics": {
    "cheatSheet": [
      [
        "package main + func main()",
        "Punto de entrada de un programa ejecutable"
      ],
      [
        "go run main.go",
        "Compilar y ejecutar en un paso (no se conserva el binario)"
      ],
      [
        "go build",
        "Producir un binario reutilizable, enlazado estáticamente"
      ],
      [
        "go mod init <path>",
        "Iniciar un módulo (crea go.mod)"
      ],
      [
        "go mod tidy",
        "Añadir dependencias que faltan / retirar las no usadas"
      ],
      [
        "gofmt / go fmt",
        "El único formato canónico: sin debates"
      ],
      [
        "Importación/variable sin usar",
        "Error de compilación, no una advertencia"
      ],
      [
        "Primera letra mayúscula",
        "Exportado (público); la minúscula es privada al paquete"
      ]
    ],
    "examples": [
      {
        "code": "package main\n\nimport \"fmt\"\n\nfunc main() {\n    fmt.Println(\"Hello, cloud.\")\n}",
        "title": "El programa Go más pequeño"
      }
    ],
    "further_reading": [
      {
        "title": "A Tour of Go — recorrido guiado de Go",
        "url": "https://go.dev/tour/welcome/1"
      },
      {
        "title": "How to Write Go Code — cómo escribir código Go",
        "url": "https://go.dev/doc/code"
      },
      {
        "title": "Effective Go — Go eficaz",
        "url": "https://go.dev/doc/effective_go"
      }
    ],
    "learn": [
      {
        "body": [
          "Un programa Go empieza con `package main` y un punto de entrada `func main()`, y compila a un solo ejecutable autónomo. Esa propiedad por sí sola explica la conquista de la infraestructura por Go: el mismo binario se ejecuta en tu portátil, en CI y en un contenedor scratch sin nada más instalado. Durante el desarrollo, `go run main.go` compila y ejecuta en un paso sin conservar el binario; `go build` produce el artefacto reutilizable que realmente entregas.",
          "Imprimir es trabajo de la biblioteca estándar: `fmt.Println(\"text\")`, tras importar `\"fmt\"`. Fíjate en la mayúscula: no es estilística. En Go, una primera letra mayúscula marca un nombre como exportado (público); los nombres en minúscula son privados al paquete. El lenguaje no tiene ninguna palabra clave `public`; la visibilidad es una convención de nombres que el compilador impone."
        ],
        "heading": "Un solo binario, sin runtime"
      },
      {
        "body": [
          "El Go moderno organiza el código en módulos. `go mod init <module-path>` crea `go.mod`, que registra la ruta del módulo, la versión de Go y tus dependencias; `go.sum` fija sus hashes criptográficos. `go mod tidy` mantiene ambos archivos honestos, añadiendo lo que falta y retirando lo que no se usa, mientras que `go get` obtiene una dependencia concreta. Es una superficie pequeña y predecible, deliberadamente."
        ],
        "heading": "Módulos y el comando go"
      },
      {
        "body": [
          "Las decisiones más opinadas de Go las impone el compilador, no las sugiere una guía de estilo. `gofmt` (ejecutado como `go fmt`) reescribe tu código al único formato canónico: los debates de formato simplemente no existen en los equipos Go. Una importación sin usar o una variable local sin usar es un error de compilación, no una advertencia que puedas ignorar; el lenguaje prefiere molestarte ahora que dejar que se acumule código muerto. Pocas palabras clave, sin herencia, sin conversiones implícitas, concurrencia integrada: la tesis de diseño es que un lenguaje pequeño con una sola forma obvia de hacer las cosas escala mejor entre equipos y años que uno máximamente expresivo."
        ],
        "heading": "La vía Go: simplicidad impuesta"
      }
    ],
    "overview": [
      "Go es un lenguaje compilado construido alrededor de una idea radical: la simplicidad es una característica. Nacido en Google por frustración con la complejidad de las grandes bases de código C++ y los tiempos de construcción lentos, compila a un solo binario nativo enlazado estáticamente: sin runtime, sin intérprete, sin infierno de dependencias en la máquina destino. Deja el binario en un servidor o en un contenedor y se ejecuta.",
      "Esta lección cubre qué es Go, el sistema de módulos y el comando `go`, y la filosofía de diseño —una sola forma obvia de hacer las cosas, impuesta por la cadena de herramientas— que da forma a cada línea que escribas."
    ]
  },
  "go-collections": {
    "cheatSheet": [
      [
        "[4]int vs []int",
        "Arreglo de tamaño fijo (longitud en el tipo) frente a slice dinámico"
      ],
      [
        "s = append(s, v)",
        "Hacer crecer un slice: siempre reasigna el resultado"
      ],
      [
        "len vs cap",
        "Elementos contenidos frente a espacio del arreglo subyacente"
      ],
      [
        "make([]int, 0, 10)",
        "Slice vacío predimensionado a capacidad 10"
      ],
      [
        "v, ok := m[k]",
        "Coma-ok: distingue una clave ausente de un cero almacenado"
      ],
      [
        "delete(m, k)",
        "Eliminar una clave (sin efecto si está ausente)"
      ],
      [
        "for i, v := range s",
        "Índice + una COPIA de cada elemento"
      ],
      [
        "Orden de iteración de mapas",
        "Aleatorio: ordena las claves para determinismo"
      ]
    ],
    "examples": [
      {
        "code": "s := make([]int, 0, 4)\ns = append(s, 1, 2)          // reasigna: append puede reasignar memoria\n\ncounts := map[string]int{}\ncounts[\"go\"]++\nif v, ok := counts[\"rust\"]; ok {\n    fmt.Println(\"seen:\", v)  // ok es falso: clave ausente\n}",
        "title": "Slices, mapas y el idioma coma-ok"
      }
    ],
    "further_reading": [
      {
        "title": "A Tour of Go — más tipos: estructuras, slices y mapas",
        "url": "https://go.dev/tour/moretypes/1"
      },
      {
        "title": "Go Slices: usage and internals — el blog de Go",
        "url": "https://go.dev/blog/slices-intro"
      },
      {
        "title": "Go Maps in Action — el blog de Go",
        "url": "https://go.dev/blog/maps"
      }
    ],
    "learn": [
      {
        "body": [
          "La longitud de un arreglo es parte de su tipo —`[4]int` y `[5]int` son tipos distintos—, lo que hace los arreglos precisos pero rígidos. Los slices son lo que usas casi en todas partes: vistas dinámicas y baratas a un arreglo subyacente. Hacer crecer uno es `append`, y el detalle crítico es que `append` puede asignar un nuevo arreglo subyacente, así que debes reasignar el resultado: `s = append(s, v)`. Olvidar la asignación es el error clásico del principiante.",
          "Dos números describen un slice: `len` (elementos que contiene) y `cap` (espacio del arreglo subyacente disponible desde el inicio del slice). `make([]int, 0, 10)` crea un slice vacío predimensionado con capacidad 10: longitud cero, sin reasignaciones desperdiciadas mientras añades. Predimensionar cuando conoces el tamaño aproximado es una de las ganancias de rendimiento más baratas en Go."
        ],
        "heading": "Los arreglos son fijos; los slices son la herramienta"
      },
      {
        "body": [
          "Los mapas vienen de `make(map[string]int)` o de un literal, y leer una clave ausente devuelve el valor cero del tipo de valor en lugar de un error: cómodo, pero ambiguo cuando cero es un valor almacenado legítimo. El idioma coma-ok lo resuelve: `v, ok := m[key]` pone `ok` en verdadero solo si la clave existe. Eliminar es `delete(m, key)` (sin efecto cuando está ausente). Y una cosa más que interiorizar pronto: recorrer un mapa visita las claves en un orden deliberadamente aleatorio, así que ordena las claves siempre que importe el determinismo."
        ],
        "heading": "Mapas y el idioma coma-ok"
      },
      {
        "body": [
          "`for i, v := range s` te da el índice y una copia de cada elemento: una copia, lo que significa que asignar a `v` no cambia nada en el slice; muta a través de `s[i]` en su lugar. Sobre un mapa, `range` produce pares clave y valor. Esta semántica es simple una vez enunciada e interminablemente confusa hasta que lo es, así que enunciémosla una vez más: `v` es una copia. Indexa para mutar."
        ],
        "heading": "Range: sabe qué tienes en la mano"
      }
    ],
    "overview": [
      "Las estructuras de datos de Go son pocas y con opiniones: los arreglos son valores de tamaño fijo, los slices son las vistas dinámicas que realmente usas, y los mapas son las tablas hash integradas. El bucle `range` los une, con una semántica lo bastante precisa como para que malentenderla sea un rito de paso que vale la pena saltarse.",
      "Esta lección cubre arreglos frente a slices, crecer con `append`, `len` frente a `cap`, los mapas y el idioma coma-ok, y qué te entrega realmente `range`."
    ]
  },
  "go-concurrency": {
    "cheatSheet": [
      [
        "go f()",
        "Iniciar una goroutine (ligera, gestionada por el runtime)"
      ],
      [
        "ch <- v / v := <-ch",
        "Enviar / recibir en un canal"
      ],
      [
        "make(chan int) vs make(chan int, N)",
        "Sin búfer (cita) frente a con búfer (contiene N)"
      ],
      [
        "Compartir memoria comunicándose",
        "Prefiere canales al estado compartido bloqueado"
      ],
      [
        "select",
        "Esperar varios canales; default lo hace no bloqueante"
      ],
      [
        "sync.WaitGroup",
        "Add/Done/Wait: esperar a que terminen las goroutines"
      ],
      [
        "sync.Mutex",
        "Lock/Unlock una sección crítica (difiere el Unlock)"
      ],
      [
        "go test -race",
        "Detector de carreras: señala acceso compartido no sincronizado"
      ]
    ],
    "examples": [
      {
        "code": "var wg sync.WaitGroup\nresults := make(chan int, 3)\n\nfor i := 0; i < 3; i++ {\n    wg.Add(1)\n    go func(n int) {\n        defer wg.Done()\n        results <- n * n\n    }(i)\n}\nwg.Wait()          // las tres goroutines terminaron\nclose(results)",
        "title": "Distribuir, esperar, recoger"
      }
    ],
    "further_reading": [
      {
        "title": "A Tour of Go — concurrencia",
        "url": "https://go.dev/tour/concurrency/1"
      },
      {
        "title": "Effective Go — concurrencia",
        "url": "https://go.dev/doc/effective_go"
      },
      {
        "title": "Share Memory By Communicating — recorrido de código Go",
        "url": "https://go.dev/doc/codewalk/sharemem/"
      }
    ],
    "learn": [
      {
        "body": [
          "Una goroutine empieza con una sola palabra clave —`go someFunction()`— y cuesta aproximadamente unos pocos kilobytes de pila, multiplexada por el planificador del runtime sobre un pequeño grupo de hilos del sistema operativo. Miles pueden ejecutarse concurrentemente sin el sobrecoste que hace preciosos los hilos del sistema. Una advertencia para los recién llegados: `main` no espera. Lanza una goroutine y vuelve de `main`, y el programa termina con ella: la coordinación, cubierta abajo, es cómo evitas que eso ocurra."
        ],
        "heading": "Goroutines: hilos, sin el peso"
      },
      {
        "body": [
          "Un canal es un conducto tipado entre goroutines: `ch <- v` envía, `v := <-ch` recibe. Un canal sin búfer (`make(chan int)`) bloquea hasta que emisor y receptor se encuentran: una cita que sincroniza además de transferir. Un canal con búfer (`make(chan int, 10)`) contiene hasta N valores, dejando que el emisor continúe hasta que el búfer se llena. El lema es un principio de diseño, no un eslogan: prefiere pasar valores por canales a guardar variables compartidas con bloqueos, y categorías enteras de razonamiento sobre entrelazados simplemente desaparecen.",
          "`select` es la otra mitad del modelo: espera varias operaciones de canal y continúa con la que esté lista primero, con un caso `default` opcional que lo hace no bloqueante. Tiempos de espera, cancelación, entrada desde varios productores: `select` es la construcción detrás de todo ello."
        ],
        "heading": "Compartir memoria comunicándose"
      },
      {
        "body": [
          "Algunos problemas aún quieren las herramientas clásicas, y el paquete `sync` las proporciona. `sync.WaitGroup` cuenta las goroutines hasta cero (`Add`, `Done`, `Wait`): la forma estándar de hacer que `main` espere a sus trabajadores. `sync.Mutex` guarda una sección crítica con `Lock`/`Unlock` (difiere el desbloqueo; olvidarlo es el error clásico). Equivócate en la coordinación y conocerás el detector de interbloqueos: si cada goroutine está bloqueada sin nadie que las desbloquee, el runtime detiene el programa con «all goroutines are asleep». Y para los errores más sutiles, el detector de carreras (`go test -race`) instrumenta tu programa para señalar el acceso concurrente no sincronizado a memoria compartida: ejecútalo en CI y agradécetelo después."
        ],
        "heading": "Primitivas de coordinación"
      }
    ],
    "overview": [
      "La concurrencia es el superpoder de Go y su tarjeta de presentación. Las goroutines —hilos ligeros gestionados por el runtime— hacen barato lanzar miles de tareas concurrentes, y los canales dan a esas tareas una forma disciplinada de hablar. El lema guía invierte el instinto habitual: no te comuniques compartiendo memoria; comparte memoria comunicándote.",
      "Esta lección cubre las goroutines, los canales (con búfer y sin búfer), `select`, y las primitivas de coordinación del paquete `sync`."
    ]
  },
  "go-control-functions": {
    "cheatSheet": [
      [
        "for",
        "El único bucle: formas clásica, while e infinita"
      ],
      [
        "switch (sin condición)",
        "Actúa como una cadena if/else-if"
      ],
      [
        "Sin caída por defecto",
        "Cada caso termina automáticamente"
      ],
      [
        "(result, error)",
        "Retornos múltiples: la base del manejo de errores en Go"
      ],
      [
        "defer f.Close()",
        "Se ejecuta al devolver la función; ideal para limpieza"
      ],
      [
        "LIFO",
        "Varios defers se ejecutan en orden inverso de declaración"
      ],
      [
        "func sum(nums ...int)",
        "Variádica: número variable de argumentos"
      ],
      [
        "_",
        "Identificador en blanco: descartar visiblemente un valor"
      ]
    ],
    "examples": [
      {
        "code": "func readFirst(path string) (string, error) {\n    f, err := os.Open(path)\n    if err != nil {\n        return \"\", err\n    }\n    defer f.Close()   // se ejecuta cuando readFirst devuelve, cualquier ruta\n\n    buf := make([]byte, 64)\n    n, _ := f.Read(buf)   // _ descarta el segundo retorno\n    return string(buf[:n]), nil\n}",
        "title": "Defer y retornos múltiples"
      }
    ],
    "further_reading": [
      {
        "title": "A Tour of Go — instrucciones de control de flujo",
        "url": "https://go.dev/tour/flowcontrol/1"
      },
      {
        "title": "Defer, Panic, and Recover — el blog de Go",
        "url": "https://go.dev/blog/defer-panic-and-recover"
      },
      {
        "title": "Effective Go — funciones",
        "url": "https://go.dev/doc/effective_go"
      }
    ],
    "learn": [
      {
        "body": [
          "`for` es el único bucle, y lleva tres sombreros: el clásico `for i := 0; i < n; i++`, la forma while `for condition { ... }` (simplemente omite las cláusulas de inicio y de paso), y el infinito `for { ... }`. Una palabra clave que aprender, cero ambigüedad sobre qué construcción encaja. `switch` está igualmente racionalizado: los casos no caen al siguiente (a diferencia de C), así que el `break` que escribirías defensivamente en otro sitio es innecesario, y la rara caída intencionada usa una palabra clave explícita `fallthrough`. Un `switch` sin condición lee sus casos como expresiones booleanas, dándote una cadena if/else-if más limpia."
        ],
        "heading": "Un bucle, muchas formas"
      },
      {
        "body": [
          "Las funciones Go pueden devolver varios valores —`func div(a, b int) (int, error)`— y esa única capacidad da forma a todo el lenguaje: el segundo retorno es, por convención, el error, comprobado explícitamente por cada llamante. Los parámetros pueden nombrarse en la firma, lo que los preinicializa a valores cero y permite que un `return` desnudo devuelva su estado actual. Las funciones variádicas (`func sum(nums ...int)`) aceptan cualquier número de argumentos, recibidos dentro como un slice. Y cuando una función devuelve algo que no necesitas, el identificador en blanco `_` lo descarta visiblemente: `v, _ := f()`. Nada se abandona en silencio."
        ],
        "heading": "Funciones que dicen más"
      },
      {
        "body": [
          "`defer` programa una llamada para que se ejecute cuando la función que la rodea devuelve: `defer f.Close()` justo después de abrir un archivo, y el cierre ocurre sea cual sea la ruta de retorno que se ejecute. Es la respuesta de Go a try/finally, sin el anidamiento. Cuando varios defers se apilan, se ejecutan último en entrar, primero en salir: la llamada diferida más reciente se ejecuta primero, lo que refleja cómo deben desenrollarse los recursos anidados. Bien usado, `defer` hace las fugas de recursos estructuralmente difíciles."
        ],
        "heading": "Defer: limpieza que no puedes olvidar"
      }
    ],
    "overview": [
      "Go se toma el minimalismo en serio en el flujo de control: hay exactamente una palabra clave de bucle, `switch` no cae al siguiente caso, y las funciones pueden devolver varios valores, una característica pequeña con consecuencias enormes, porque sustenta todo el modelo de manejo de errores. Menos sintaxis que aprender, menos formas de sorprenderse.",
      "Esta lección cubre el único `for`, el `switch` expresivo, los retornos múltiples y `defer`, la elegante respuesta de Go a la limpieza."
    ]
  },
  "go-errors": {
    "cheatSheet": [
      [
        "(value, error)",
        "Errores devueltos como valores, por convención al final"
      ],
      [
        "if err != nil",
        "El patrón central de manejo explícito"
      ],
      [
        "errors.New / fmt.Errorf",
        "Crear / formatear errores"
      ],
      [
        "%w",
        "Envolver un error, manteniendo la cadena inspeccionable"
      ],
      [
        "errors.Is(err, target)",
        "Coincidir con un centinela a través de la cadena de envoltura"
      ],
      [
        "errors.As(err, &t)",
        "Extraer el primer error de un tipo dado"
      ],
      [
        "panic",
        "Solo estados irrecuperables: nunca errores ordinarios"
      ],
      [
        "recover()",
        "Detiene el desenrollado, pero solo dentro de una función diferida"
      ]
    ],
    "examples": [
      {
        "code": "if _, err := os.Open(\"app.toml\"); err != nil {\n    return fmt.Errorf(\"load config: %w\", err)\n}\n// más tarde, en el sitio de llamada:\nif errors.Is(err, os.ErrNotExist) {\n    // manejar el caso de archivo ausente específicamente\n}",
        "title": "Envolver, luego inspeccionar"
      }
    ],
    "further_reading": [
      {
        "title": "Error handling and Go — el blog de Go",
        "url": "https://go.dev/blog/error-handling-and-go"
      },
      {
        "title": "Effective Go — errores",
        "url": "https://go.dev/doc/effective_go"
      },
      {
        "title": "errors — documentación del paquete Go",
        "url": "https://pkg.go.dev/errors"
      }
    ],
    "learn": [
      {
        "body": [
          "El patrón central son tres líneas que escribirás diez mil veces: llamar, comprobar, manejar. `if err != nil { return err }`. Un error es cualquier cosa que implemente la diminuta interfaz `error` —un solo método, `Error() string`—, creada con `errors.New(\"message\")` o formateada con `fmt.Errorf`. Como los errores son solo valores, fluyen por los mismos canales que los datos: devueltos, envueltos, registrados, comparados. Y como el manejo es explícito, ignorar uno es una elección visible: `_ = f()` anuncia la decisión en lugar de esconderla. Los fallos silenciosos, advierten las tarjetas, son lo que obtienes cuando un lenguaje te deja olvidar."
        ],
        "heading": "Los errores son valores, no excepciones"
      },
      {
        "body": [
          "Los programas reales añaden contexto a medida que los errores suben, y el verbo `%w` de Go en `fmt.Errorf(\"open config: %w\", err)` envuelve el error subyacente para que la cadena siga siendo inspeccionable. Dos funciones hacen entonces el interrogatorio: `errors.Is(err, target)` pregunta si algo en la cadena coincide con un error centinela (la forma correcta de comparar, ya que la igualdad directa se rompe a través de la envoltura), y `errors.As(err, &target)` encuentra el primer error de un tipo dado y lo asigna para una inspección más cercana. Juntas reemplazan el hábito frágil de comparar mensajes de error como cadenas."
        ],
        "heading": "Envolver e inspeccionar cadenas de errores"
      },
      {
        "body": [
          "Luego está `panic`, y la disciplina a su alrededor es absoluta. Panic es para lo verdaderamente excepcional y normalmente irrecuperable: invariantes violados, errores del programador, estados imposibles. Desenrolla la pila, ejecutando las llamadas diferidas en el camino, lo que convierte a `recover()` —invocable solo dentro de una función diferida— en el mecanismo para convertir un pánico de nuevo en un error devuelto en un límite de paquete. Los fallos ordinarios y previsibles se devuelven como errores; los pánicos son para cuando las suposiciones del programa están rotas. Confundir ambos es la forma más rápida de escribir Go no idiomático."
        ],
        "heading": "Panic no es manejo de errores"
      }
    ],
    "overview": [
      "Go, famosamente, no tiene excepciones. En su lugar, las funciones que pueden fallar devuelven su error como un valor ordinario —por convención el último retorno— y los llamantes lo comprueban, explícitamente, cada vez. Es verboso por diseño: el lenguaje prefiere hacer visible el manejo de errores que dejar que los fallos se escondan tras un flujo de control invisible.",
      "Esta lección cubre el patrón del valor de error, crear y envolver errores, inspeccionar cadenas con `errors.Is`/`errors.As`, y dónde pertenece realmente `panic`."
    ]
  },
  "go-stdlib-testing": {
    "cheatSheet": [
      [
        "net/http",
        "Servidores (HandleFunc/ListenAndServe) y clientes en la stdlib"
      ],
      [
        "json.Marshal / Unmarshal",
        "Codificar/decodificar JSON"
      ],
      [
        "`json:\"name,omitempty\"`",
        "Etiqueta de estructura: correspondencia de campo (solo campos exportados)"
      ],
      [
        "context.Context",
        "Plazos, cancelación, valores con alcance de petición"
      ],
      [
        "*_test.go / TestXxx",
        "Archivos y funciones de prueba; ejecútalos con go test"
      ],
      [
        "Pruebas guiadas por tabla",
        "Slice de casos + subpruebas t.Run: el estilo idiomático"
      ],
      [
        "BenchmarkXxx / go test -bench",
        "Benchmarks con conteos de iteraciones calibrados"
      ],
      [
        "go vet",
        "Comprobación estática de código sospechoso pero legal"
      ],
      [
        "go test -cover",
        "Informe de cobertura de instrucciones"
      ]
    ],
    "examples": [
      {
        "code": "http.HandleFunc(\"/hi\", func(w http.ResponseWriter, r *http.Request) {\n    fmt.Fprintln(w, \"hello\")\n})\nhttp.ListenAndServe(\":8080\", nil)\n\nfunc TestAdd(t *testing.T) {\n    cases := []struct{ a, b, want int }{{1, 2, 3}, {-1, 1, 0}}\n    for _, c := range cases {\n        if got := c.a + c.b; got != c.want {\n            t.Errorf(\"got %d, want %d\", got, c.want)\n        }\n    }\n}",
        "title": "Un servidor y una prueba guiada por tabla"
      }
    ],
    "further_reading": [
      {
        "title": "Standard library — documentación de paquetes Go",
        "url": "https://pkg.go.dev/std"
      },
      {
        "title": "Add a test — tutorial de Go",
        "url": "https://go.dev/doc/tutorial/add-a-test"
      },
      {
        "title": "net/http — documentación del paquete Go",
        "url": "https://pkg.go.dev/net/http"
      }
    ],
    "learn": [
      {
        "body": [
          "Un servidor HTTP capaz para producción son unas pocas líneas: `http.HandleFunc` registra un manejador, `http.ListenAndServe` empieza a escuchar. La codificación JSON es `json.Marshal` y `json.Unmarshal` de `encoding/json`, con etiquetas de estructura que controlan la correspondencia: `` `json:\"name,omitempty\"` `` renombra un campo y lo omite cuando está vacío, y solo los campos exportados (mayúscula) se codifican en absoluto. Para valores con alcance de petición, plazos y cancelación, `context.Context` atraviesa los límites de API; `ctx.Done()` se cierra cuando el trabajo debe detenerse. No son API de juguete: ejecutan una fracción significativa de los servicios backend de Internet."
        ],
        "heading": "La biblioteca estándar hace el trabajo pesado"
      },
      {
        "body": [
          "Las pruebas viven en archivos `*_test.go` como `func TestXxx(t *testing.T)`, ejecutadas con `go test`. El estilo idiomático es la prueba guiada por tabla: un slice de casos entrada/esperado iterado con subpruebas mediante `t.Run`, que se lee como una especificación y crece con gracia. Los benchmarks siguen la misma forma (`func BenchmarkXxx(b *testing.B)`, en bucle hasta `b.N` mientras el framework calibra las iteraciones), y `go test -cover` informa de la cobertura de instrucciones. `go vet` añade una pasada estática para construcciones sospechosas pero legales —verbos `Printf` erróneos, código inalcanzable—, atrapando lo que el compilador permite pero un humano no."
        ],
        "heading": "Probar a la manera Go"
      },
      {
        "body": [
          "Junta las piezas y el resultado en la industria tiene sentido. Los binarios estáticos se despliegan en cualquier sitio sin runtime. Las construcciones tardan segundos, no minutos. La concurrencia es una palabra clave, no una biblioteca. La biblioteca estándar cubre la red y la codificación que los servicios necesitan. Docker, Kubernetes y Terraform están todos escritos en Go, no por coincidencia, sino porque las fortalezas del lenguaje encajan exactamente con lo que exige el software de infraestructura: rápido de construir, barato de ejecutar, fácil de operar."
        ],
        "heading": "Por qué Go ganó el cloud-native"
      }
    ],
    "overview": [
      "Go viene con una biblioteca estándar que otros ecosistemas llamarían un framework: servidores y clientes HTTP, JSON, criptografía, plantillas y una cadena de herramientas de pruebas: todo en la caja, todo documentado, todo estable. Es una estrategia deliberada: menos dependencias de terceros significa menos sorpresas de cadena de suministro y código que aún compila en cinco años.",
      "Esta lección cubre `net/http` y JSON, `context` para la cancelación, la cadena de herramientas de pruebas, y por qué esta combinación hizo de Go el lenguaje de la infraestructura cloud-native."
    ]
  },
  "go-structs-interfaces": {
    "cheatSheet": [
      [
        "struct",
        "Colección tipada de campos nombrados (sin clases)"
      ],
      [
        "func (r T) M() / func (r *T) M()",
        "Receptor por valor (copia) frente a por puntero (puede mutar)"
      ],
      [
        "Incrustación (embedding)",
        "Composición: los campos/métodos del tipo interno se promueven"
      ],
      [
        "Satisfacción implícita",
        "Sin palabra clave implements: los métodos solos califican un tipo"
      ],
      [
        "Interfaces pequeñas",
        "Prefiere interfaces de un método definidas donde se usan"
      ],
      [
        "i.(T) / switch de tipo",
        "Recuperar el tipo concreto de una interfaz"
      ],
      [
        "interface{} / any",
        "La satisface cada valor: úsala con moderación"
      ],
      [
        "nil",
        "Valor cero de interfaces y punteros"
      ]
    ],
    "examples": [
      {
        "code": "type Speaker interface { Speak() string }\n\ntype Dog struct{ Name string }\nfunc (d Dog) Speak() string { return \"woof\" }\n// Dog satisface Speaker implícitamente: no se necesita declaración\n\nfunc announce(s Speaker) { fmt.Println(s.Speak()) }",
        "title": "Interfaces implícitas en acción"
      }
    ],
    "further_reading": [
      {
        "title": "Effective Go — estructuras",
        "url": "https://go.dev/doc/effective_go#structs"
      },
      {
        "title": "A Tour of Go — métodos e interfaces",
        "url": "https://go.dev/tour/methods/1"
      },
      {
        "title": "Go specification — tipos estructura",
        "url": "https://go.dev/ref/spec#Struct_types"
      }
    ],
    "learn": [
      {
        "body": [
          "Una estructura es una colección tipada de campos nombrados: datos, nada más. El comportamiento se adjunta mediante métodos, declarados con un receptor antes del nombre de la función: `func (r Rectangle) Area() float64`. La elección del receptor importa: un receptor por valor opera sobre una copia, mientras que un receptor por puntero (`func (r *Rectangle) Grow()`) puede modificar el original y evita copiar estructuras grandes. La regla práctica es simple: si el método muta, o la estructura es grande, usa un receptor por puntero.",
          "El trabajo de la herencia lo hace la incrustación: coloca una estructura dentro de otra y sus campos y métodos se promueven, invocables como si estuvieran definidos en el tipo externo. Es composición con azúcar sintáctico: ensamblas comportamientos mayores a partir de menores en lugar de construir jerarquías de clases. Los diseñadores de Go consideraban los árboles de herencia profundos un pasivo, y el lenguaje simplemente no los ofrece."
        ],
        "heading": "Estructuras más métodos"
      },
      {
        "body": [
          "Una interfaz enumera firmas de métodos, y un tipo la satisface implícitamente: no hay palabra clave `implements`, ningún paso de registro. Si tiene los métodos, califica. Este tipado estructural mantiene las dependencias mínimas: define interfaces pequeñas (a menudo un solo método, como `io.Reader` o `io.Writer`) en el punto de uso, y cualquier tipo de cualquier paquete que coincida puede conectarse. Para recuperar un tipo concreto de un valor de interfaz, usa una aserción de tipo —`v, ok := i.(MyType)`— o un switch de tipo cuando son posibles varios casos.",
          "La interfaz vacía, `interface{}` (alias moderno `any`), la satisface cada valor. Es la salida de emergencia para datos genuinamente heterogéneos, pero el Go idiomático recurre primero a tipos concretos o genéricos: `any` en todas partes es un olor de diseño. Y fíjate en los valores cero: las interfaces y los punteros empiezan ambos en `nil`, y llamar un método sobre una interfaz nil entra en pánico. Nil es honesto sobre no ser nada; simplemente se niega a fingir lo contrario."
        ],
        "heading": "Interfaces, satisfechas por estructura"
      },
      {
        "body": [
          "Las interfaces de Go funcionan mejor cuando son pequeñas y las define el código que las usa. El `io.Reader` de la biblioteca estándar tiene un solo método, `Read(p []byte) (n int, err error)`, pero archivos, conexiones de red, búferes y cuerpos HTTP lo satisfacen todos, así que una función puede leer de cualquiera de ellos. Define una interfaz en el paquete consumidor con solo los métodos que necesita; esto mantiene las dependencias sueltas y hace fácil probar con un falso.",
          "Recuerda la regla del conjunto de métodos: un método con receptor por puntero pertenece a `*T`, no a `T`, así que un valor de tipo `T` no satisface una interfaz que lo necesita. Además, una interfaz que contiene un puntero nil tipado no es en sí nil: devolver `var p *MyErr = nil` como `error` da un error no nil. Devuelve un `nil` literal cuando no hay error."
        ],
        "heading": "Diseñar con interfaces pequeñas"
      }
    ],
    "overview": [
      "Go no tiene clases ni herencia: una omisión deliberada, no una característica ausente. Las estructuras agrupan campos nombrados, los métodos se adjuntan mediante receptores, y la reutilización viene de la composición: incrustar un tipo dentro de otro. El polimorfismo llega a través de las interfaces, satisfechas implícitamente: si tu tipo tiene los métodos, califica, sin declaración necesaria.",
      "Esta lección cubre estructuras y métodos, receptores por valor frente a por puntero, interfaces implícitas, incrustación (embedding) y la interfaz vacía."
    ]
  },
  "go-types": {
    "cheatSheet": [
      [
        "x := 5",
        "Declaración corta (solo funciones), tipo inferido"
      ],
      [
        "var x int",
        "Declaración explícita; empieza en el valor cero"
      ],
      [
        "Valores cero",
        "0, \"\", false: nunca «indefinido»"
      ],
      [
        "float64(i)",
        "Las conversiones siempre son explícitas: sin mezcla implícita"
      ],
      [
        "byte = uint8",
        "Un solo byte"
      ],
      [
        "rune = int32",
        "Un punto de código Unicode"
      ],
      [
        "const Pi = 3.14",
        "Constante de compilación (sin :=, no direccionable)"
      ],
      [
        "iota",
        "Constantes sucesivas en un bloque const (0, 1, 2…)"
      ],
      [
        "len(s)",
        "Número de bytes de una cadena, no número de runes"
      ]
    ],
    "examples": [
      {
        "code": "type Shape interface{ Area() float64 }\n\ntype Rect struct{ W, H float64 }\nfunc (r Rect) Area() float64 { return r.W * r.H }\n\nfunc total(shapes []Shape) float64 {\n    sum := 0.0\n    for _, s := range shapes { sum += s.Area() }\n    return sum\n}\n// total([]Shape{Rect{2, 3}, Rect{1, 1}}) == 7",
        "explanation": "Rect satisface Shape implícitamente al tener un método Area; Go no tiene palabra clave «implements».",
        "title": "Estructuras, métodos e interfaces"
      }
    ],
    "further_reading": [
      {
        "title": "A Tour of Go — conceptos básicos",
        "url": "https://go.dev/tour/basics/1"
      },
      {
        "title": "The Go Programming Language Specification — especificación del lenguaje Go",
        "url": "https://go.dev/ref/spec"
      },
      {
        "title": "builtin — documentación del paquete Go",
        "url": "https://pkg.go.dev/builtin"
      }
    ],
    "learn": [
      {
        "body": [
          "Dentro de las funciones, `x := 5` declara e inicializa de un solo golpe, infiriendo el tipo: la declaración corta de variable que más usarás. A nivel de paquete, o cuando quieres un tipo explícito o un valor cero, la forma `var` toma el relevo: `var x int` o `var x int = 5`. Ambas están tipadas estáticamente; Go simplemente te deja saltar lo que el compilador puede ver.",
          "Lo que Go no hará es adivinar entre tipos. Asignar un `int` donde se espera un `float64` es un error de compilación: las conversiones siempre son explícitas, como en `float64(i)`. Parece ceremonia hasta el día en que atrapa un error de precisión que un lenguaje con conversión silenciosa habría entregado."
        ],
        "heading": "Declaración en dos sabores"
      },
      {
        "body": [
          "Cada tipo de Go tiene un valor cero, y las variables sin inicializar lo contienen: `0` para los números, `\"\"` para las cadenas, `false` para los booleanos. No hay «indefinido»: `var s string` es la cadena vacía, no nil, no basura. Los tipos útiles se diseñan alrededor de esto: un `bytes.Buffer` o un `sync.Mutex` está listo para usar en el momento en que lo declaras, sin constructor. Los valores cero son una de las características de productividad más silenciosas de Go."
        ],
        "heading": "Cada tipo empieza en algún sitio: valores cero"
      },
      {
        "body": [
          "Las cadenas son secuencias inmutables de bytes: constrúyelas con `strings.Builder` o conviértelas a `[]byte` cuando necesites mutarlas. El tipo `byte` es un alias de `uint8`; un `rune` es un alias de `int32` que contiene un punto de código Unicode, que es lo que `range` produce cuando iteras una cadena. Un borde afilado: `len(s)` cuenta bytes, no runes, así que el texto UTF-8 multibyte necesita `utf8.RuneCountInString`. Las constantes se declaran con `const` (solo en compilación, sin `:=`, no se puede tomar su dirección), e `iota` genera constantes enteras sucesivas dentro de un bloque `const`: la forma idiomática de escribir enumeraciones."
        ],
        "heading": "Texto, bytes y constantes"
      }
    ],
    "overview": [
      "El sistema de tipos de Go es deliberadamente aburrido, y eso es un cumplido. Las declaraciones vienen en dos sabores, cada tipo tiene un valor cero para que nada esté nunca «sin inicializar», y el compilador se niega a convertir silenciosamente entre tipos numéricos. Aburrido, aquí, significa predecible: el código hace lo que dice, en cada máquina, cada vez.",
      "Esta lección cubre las declaraciones, los valores cero, la ausencia de conversión implícita, los tipos de texto y las constantes."
    ]
  }
};
