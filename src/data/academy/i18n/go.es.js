// Traducción es (español neutro, registro « tú ») de los mazos Go
// (8 mazos, 80 tarjetas, 3 puzzles) — tranche de tarjetas del
// 2026-12-23, que acompaña las lecciones Go traducidas (8/8).
// FUENTE DE AUTORÍA ÚNICAMENTE: leída por scripts/export-content.mjs
// vía cardsI18n.js; nunca importar desde el código de la aplicación
// (las respuestas premium no deben entrar en el bundle público).
// Regla del UUID compartido: cada traducción recubre el UUID inglés
// de la misma tarjeta (el progreso se clave por UUID), nunca un
// UUID nuevo ni un rev aumentado. Comandos, código y siglas quedan
// en inglés. Rangos de longitud de la respuesta correcta casi
// uniformes, dentro del guardarraíl 20–30 % del exportador. Títulos
// y resúmenes tomados de la tranche de catálogo.
// Authoring source only — exporter-read; shared-UUID overlays, see cardsI18n.js.
export default {
  "go-basics": {
    "cards": {
      "0e4dbc3c-ac69-4e55-bb39-7ab1f20f0fc5": {
        "a": "go mod tidy",
        "q": "¿Qué comando descarga y ordena las dependencias?",
        "wrong": [
          "go get --all",
          "go deps",
          "go install deps"
        ],
        "x": "Añade los módulos que faltan y retira los no usados en go.mod/go.sum."
      },
      "11dd86ee-8fb9-43a1-82bd-dac620c2160a": {
        "a": "fmt.Println(\"text\")",
        "q": "¿Cómo imprimes una línea en stdout?",
        "wrong": [
          "print(\"text\"), en principio",
          "console.log(\"text\"), para uso general",
          "System.out(\"text\"), en general"
        ],
        "x": "Importa primero el paquete \"fmt\"."
      },
      "19217b7e-5ecb-452b-9d69-41e4f8507366": {
        "a": "Compilado a un solo binario nativo, enlazado estáticamente por defecto, para el uso diario",
        "q": "¿Go es compilado o interpretado?",
        "wrong": [
          "Interpretado",
          "Compilado a bytecode portable que se ejecuta en una máquina virtual",
          "Ambos, vía JIT"
        ],
        "x": "Ese binario autónomo es por lo que Go es popular para el despliegue y los contenedores (cgo puede introducir enlace dinámico a la biblioteca C)."
      },
      "897b4a25-aae1-4fdc-b676-d8ad29b6a495": {
        "a": "package main",
        "q": "¿Qué paquete debe declarar un programa ejecutable?",
        "wrong": [
          "package executable",
          "package app (brevemente)",
          "package run (la forma habitual)"
        ],
        "x": "También debe contener un punto de entrada func main()."
      },
      "9d220215-e235-4aa7-bed6-73969e2012bc": {
        "a": "Con una primera letra mayúscula (p. ej. Println)",
        "q": "¿Cómo se marcan los nombres exportados (públicos) en Go?",
        "wrong": [
          "Una palabra clave export",
          "Un modificador public",
          "Un guion bajo inicial"
        ],
        "x": "los nombres en minúscula son privados al paquete."
      },
      "a599ff36-a7cf-49bd-8d8f-7f5ab7c89add": {
        "a": "No: es un error de compilación",
        "q": "¿Go permite una importación o variable local sin usar?",
        "wrong": [
          "Sí, con una advertencia (como se despliega habitualmente)",
          "Sí, en silencio (como se usa comúnmente)",
          "Solo se permiten importaciones sin usar"
        ],
        "x": "Esto mantiene el código limpio pero sorprende a los recién llegados."
      },
      "bebf8124-f239-4908-8d41-c05b15876926": {
        "a": "Compila y ejecuta el programa en un paso",
        "q": "¿Qué hace `go run main.go`?",
        "wrong": [
          "Solo compila el programa y deja el binario detrás",
          "Lo instala globalmente (para esta configuración)",
          "Formatea el código"
        ],
        "x": "go build produce en su lugar un binario reutilizable."
      },
      "e3e4bbcd-f085-435f-91e5-90ed53146039": {
        "a": "Reescribe el código al formato canónico de Go",
        "q": "¿Qué hace `gofmt` (go fmt)?",
        "wrong": [
          "Comprueba el código en busca de errores e informa advertencias de lint",
          "Ejecuta las pruebas",
          "Construye el binario (como se configura normalmente)"
        ],
        "x": "Go tiene un solo estilo oficial; los debates de formato no existen."
      },
      "e63ef3a0-03eb-4b24-9013-7aaf7abefbec": {
        "a": "go mod init <module-path> (de esta forma)",
        "q": "¿Cómo inicias un módulo nuevo?",
        "wrong": [
          "go new",
          "go init module",
          "npm init"
        ],
        "x": "Crea go.mod, que sigue las dependencias y la versión de Go."
      },
      "ec113fad-8834-438c-889f-50f815ae429b": {
        "a": "La simplicidad: un lenguaje pequeño con una sola forma obvia",
        "q": "¿Cuál es una parte clave de la filosofía de diseño de Go?",
        "wrong": [
          "Flexibilidad máxima, con muchas características para cada estilo de código",
          "Todo es un objeto (como se configura comúnmente en producción)",
          "Conversiones mágicas implícitas (para esta configuración)"
        ],
        "x": "Pocas palabras clave, sin herencia, concurrencia y formato integrados."
      }
    },
    "puzzles": {
      "4b542676-abde-4d29-8236-9fd4ad7a8fb3": {
        "prompt": "¿Cuántas palabras clave de bucle tiene Go?",
        "x": "Solo `for`: cubre los bucles estilo C, la forma while (for cond {}) y el infinito (for {})."
      },
      "61bee163-90f5-4005-a5f9-da60a2d35c01": {
        "items": [
          "go mod init example",
          "escribir package main y func main",
          "go mod tidy",
          "go build"
        ],
        "prompt": "Ordena los pasos para crear y construir un nuevo programa Go.",
        "x": "Inicializa el módulo, escribe el código, ordena las dependencias en go.mod/go.sum y luego compila el binario."
      }
    },
    "summary": "Qué es Go, los módulos y el comando go.",
    "title": "Fundamentos y herramientas"
  },
  "go-collections": {
    "cards": {
      "2b766508-85a6-49d4-9478-a70dca15c384": {
        "a": "No: range sobre un mapa visita las claves en orden aleatorio",
        "q": "¿El orden de iteración de mapas está garantizado en Go?",
        "wrong": [
          "Sí, en el orden en que las claves se insertaron primero en el mapa",
          "Sí, ordenado",
          "Solo para claves string (en condiciones operativas normales)"
        ],
        "x": "Ordena las claves si necesitas determinismo."
      },
      "59a32dd2-83a1-4ada-9c3e-44b4adf3ec90": {
        "a": "La longitud de un arreglo es fija y parte de su tipo; un slice es una vista dinámica",
        "q": "¿Arreglo frente a slice en Go?",
        "wrong": [
          "Son idénticos, en una configuración de producción convencional, para esta aplicación",
          "Un slice es fijo en tamaño una vez creado y no puede crecer más allá de su primera longitud",
          "Un arreglo puede crecer"
        ],
        "x": "Los slices son lo que usas casi en todas partes."
      },
      "6b1c2ac6-b8a4-4f6d-91cb-ce23625a51c7": {
        "a": "delete(m, key)",
        "q": "¿Cómo eliminas una clave de un mapa?",
        "wrong": [
          "m.remove(key), como tal",
          "m[key] = nil (en este sistema)",
          "unset(m, key), en este diseño"
        ],
        "x": "No tiene efecto si la clave está ausente."
      },
      "798f4a86-1dca-4149-a1e4-8a0394e7e6c7": {
        "a": "Nada: v es una copia; indexa con s[i] para mutar",
        "q": "¿Qué pasa si modificas un elemento de slice dentro de una variable de bucle range `v`?",
        "wrong": [
          "Muta el elemento del slice en el sitio a través de la copia v",
          "Entra en pánico",
          "Es un error de compilación (en una configuración de producción convencional)"
        ],
        "x": "Range copia cada elemento en v."
      },
      "9114901c-37a8-44e4-80cb-efde6af85139": {
        "a": "make(map[string]int) o un literal map[string]int{...}",
        "q": "¿Cómo creas un mapa?",
        "wrong": [
          "new(map[string]int), que devuelve un mapa listo para usar, según lo previsto",
          "[]map{}",
          "map.create(), en un entorno de producción típico, en una configuración típica"
        ],
        "x": "Leer una clave ausente devuelve el valor cero del tipo de valor."
      },
      "980e2dcc-5aef-4cf0-9118-eafdcc9d3e03": {
        "a": "Un slice de int vacío, longitud 0, capacidad 10",
        "q": "¿Qué crea `make([]int, 0, 10)`?",
        "wrong": [
          "Un slice de diez int con valor cero, listos para indexar",
          "Un arreglo de 10",
          "Un mapa"
        ],
        "x": "Predimensionar la capacidad evita reasignaciones repetidas."
      },
      "9ef08c1e-96cb-4b39-91b2-1887e697c6e0": {
        "a": "len es el conteo de elementos; cap es el tamaño del arreglo subyacente",
        "q": "¿Qué devuelven len() y cap() para un slice?",
        "wrong": [
          "Ambos devuelven el conteo de elementos, ya que cap simplemente repite el valor de len",
          "cap siempre es len",
          "len es el tamaño en bytes, en condiciones de producción típicas, en la mayoría de entornos"
        ],
        "x": "append hace crecer cap cuando se supera."
      },
      "b4e471d9-973c-4524-a357-d4f5e16b703b": {
        "a": "append(s, value), reasignando el resultado",
        "q": "¿Cómo haces crecer un slice?",
        "wrong": [
          "s.push(v), en condiciones operativas ordinarias, como cuestión de rutina",
          "s.add(v), como se implementa típicamente en la práctica, en esta arquitectura",
          "Escríbelo en s[len(s)] = v, que siempre tiene sitio"
        ],
        "x": "append puede asignar un nuevo arreglo subyacente."
      },
      "c25398e6-ddf5-4fcd-8f9e-35b5c9c0bc98": {
        "a": "El índice y una copia de cada elemento",
        "q": "¿Qué te da `range` sobre un slice?",
        "wrong": [
          "Solo el valor (en esta configuración)",
          "Un puntero a cada elemento, para que las ediciones a través de él se mantengan",
          "La capacidad (en un entorno de producción típico)"
        ],
        "x": "Sobre un mapa da clave, valor (sin orden)."
      },
      "eda427d0-87b9-4a5b-86d2-a1405e26841c": {
        "a": "v, ok := m[key]; ok es verdadero solo si la clave existe",
        "q": "¿Cuál es el idioma «coma ok» para mapas?",
        "wrong": [
          "v := m.get(key), en una configuración de producción convencional, en esta arquitectura",
          "Comprueba primero la clave con if m[key] != nil antes de usar el valor",
          "m.has(key), en condiciones de producción típicas, en despliegues típicos"
        ],
        "x": "Distingue una clave ausente de un valor cero almacenado."
      }
    },
    "summary": "Estructuras de datos principales de Go y el bucle range.",
    "title": "Slices, arreglos y mapas"
  },
  "go-concurrency": {
    "cards": {
      "100f5cfc-508c-484d-adba-70b287c18fa0": {
        "a": "Espera varias operaciones de canal, tomando la que esté lista",
        "q": "¿Qué hace `select`?",
        "wrong": [
          "Elige un caso al azar de la lista, ignorando qué canales están listos",
          "Selecciona una goroutine, como se implementa típicamente en la práctica, en esta aplicación",
          "Filtra un slice"
        ],
        "x": "Un caso default lo hace no bloqueante."
      },
      "252af9a6-86e6-419a-891e-222a45881eae": {
        "a": "Ejecuta con el detector de carreras: go test -race",
        "q": "¿Cómo encuentras carreras de datos?",
        "wrong": [
          "Solo go vet, sin ninguna instrumentación de ejecución adicional",
          "El compilador siempre las atrapa al construir, antes de ejecutar",
          "gofmt, que reescribe el código al formato canónico de Go"
        ],
        "x": "Señala el acceso concurrente no sincronizado a memoria compartida."
      },
      "388a41ba-2057-4cd7-b4bb-65e3d2f30ec8": {
        "a": "Cada goroutine está bloqueada esperando en un canal al que nadie envía",
        "q": "¿Qué causa un interbloqueo como «all goroutines are asleep»?",
        "wrong": [
          "Demasiadas goroutines ejecutándose a la vez para que el planificador siga el ritmo",
          "Una variable sin usar, como parte de la práctica operativa estándar, en esta plataforma",
          "Un mapa nil"
        ],
        "x": "El runtime lo detecta e informa."
      },
      "42d8e58c-5e80-461f-800c-7ca9ba45ab05": {
        "a": "Esperar a que terminen las goroutines: Add, Done, Wait",
        "q": "¿Para qué es sync.WaitGroup?",
        "wrong": [
          "Bloquear un recurso para que solo una goroutine pueda usarlo",
          "Un búfer de canal",
          "Limitar la tasa"
        ],
        "x": "Wait bloquea hasta que el contador vuelve a cero."
      },
      "524d7c00-790c-49a6-a960-a97fc28ef09b": {
        "a": "Un hilo ligero gestionado por el runtime de Go",
        "q": "¿Qué es una goroutine?",
        "wrong": [
          "Un hilo del sistema operativo",
          "Un proceso",
          "Una corrutina que debes reanudar manualmente tras cada punto de cesión"
        ],
        "x": "Miles pueden ejecutarse barato; el planificador las multiplexa sobre hilos del sistema operativo."
      },
      "53e96d9e-3cff-4cf6-985c-09727233efed": {
        "a": "Una sección crítica: Lock/Unlock guardan los datos compartidos del acceso concurrente",
        "q": "¿Qué protege sync.Mutex?",
        "wrong": [
          "El orden en que los valores salen de un canal",
          "El conteo de goroutines",
          "El planificador"
        ],
        "x": "Usa defer mu.Unlock() para no olvidarlo."
      },
      "5787adef-3d13-4e99-b3e6-e47f42b2d056": {
        "a": "Sin búfer bloquea hasta que emisor y receptor se encuentran; con búfer contiene hasta N valores",
        "q": "¿Canal sin búfer frente a con búfer?",
        "wrong": [
          "Son idénticos, en condiciones operativas ordinarias, en condiciones estándar",
          "Un canal con búfer nunca bloquea a un emisor, por muchos valores que se acumulen dentro del búfer",
          "Sin búfer contiene un valor, en las condiciones descritas aquí, como se configura normalmente"
        ],
        "x": "make(chan int) frente a make(chan int, N)."
      },
      "8cc272bb-5f48-45c5-8c62-93beb00cc42f": {
        "a": "Un conducto tipado para valores entre goroutines",
        "q": "¿Qué es un canal?",
        "wrong": [
          "Una variable compartida que las goroutines leen y escriben directamente",
          "Un mutex",
          "Una clase de cola"
        ],
        "x": "ch <- v envía; v := <-ch recibe."
      },
      "e828f11c-7e77-4d3f-b886-c90dbe50fe93": {
        "a": "go someFunction()",
        "q": "¿Cómo inicias una goroutine?",
        "wrong": [
          "run someFunction()",
          "async someFunction()",
          "thread someFunction()"
        ],
        "x": "Se ejecuta concurrentemente; main no la espera por defecto."
      },
      "fafded39-8519-4f3c-98a8-21b75b8302f9": {
        "a": "«No te comuniques compartiendo memoria; comparte memoria comunicándote», a fines prácticos",
        "q": "¿Cuál es el lema de concurrencia de Go?",
        "wrong": [
          "«Bloquea todo el estado compartido; prefiere mutex a canales»",
          "Un hilo por núcleo",
          "Evita la concurrencia"
        ],
        "x": "Prefiere canales para coordinar frente al estado compartido bloqueado."
      }
    },
    "puzzles": {
      "d6585cef-fc8c-4e32-a599-e5e3b8974e92": {
        "items": [
          "wg.Add(n) antes de lanzar",
          "lanzar cada goroutine con defer wg.Done()",
          "wg.Wait() bloquea hasta que el contador llega a cero"
        ],
        "prompt": "Ordena el patrón sync.WaitGroup para esperar N goroutines.",
        "x": "Añade el conteo por adelantado, cada goroutine señala Done cuando termina, y Wait bloquea hasta que todas lo han hecho."
      }
    },
    "summary": "Modelo de concurrencia de Go y sincronización.",
    "title": "Goroutines y canales"
  },
  "go-control-functions": {
    "cards": {
      "179eb3e5-fc52-44c2-8daf-9e9f0de8bb36": {
        "a": "Una: for (también cubre los bucles while e infinitos)",
        "q": "¿Cuántas palabras clave de bucle tiene Go?",
        "wrong": [
          "Tres palabras clave de bucle separadas: for, while y un bucle do-while",
          "Dos: for y while, en las condiciones descritas aquí, en una configuración típica",
          "Cero; usa recursión, como parte de la práctica operativa estándar, en la mayoría de configuraciones"
        ],
        "x": "for cond {} es un while; for {} es infinito."
      },
      "1b60a0db-e3e7-4b91-b40d-7c1e1b0d504f": {
        "a": "Sí: un switch sin condición actúa como if/else-if",
        "q": "¿Un switch de Go puede no tener condición?",
        "wrong": [
          "No",
          "Solo dentro de bucles, donde cada caso prueba el valor actual del bucle",
          "Solo con un tipo"
        ],
        "x": "Cada caso contiene una expresión booleana."
      },
      "307d0c3a-dba2-481b-9c5a-4648b2bf6895": {
        "a": "No: cada caso termina automáticamente",
        "q": "¿Los casos de switch de Go caen al siguiente por defecto?",
        "wrong": [
          "Sí, como C",
          "Solo los casos numéricos",
          "Solo con break"
        ],
        "x": "Usa la palabra clave fallthrough para continuar al siguiente caso."
      },
      "436f5f35-5443-4dc3-a46a-7ca86dc4d993": {
        "a": "Parámetros de retorno nombrados en la firma, preinicializados a cero",
        "q": "¿Qué son los «valores de retorno nombrados»?",
        "wrong": [
          "Variables globales",
          "Obligatorios en cada función, con un nombre para cada valor que devuelve, como se espera",
          "Constantes"
        ],
        "x": "Un return desnudo devuelve entonces sus valores actuales."
      },
      "4b9d6d45-8593-4bc2-bba1-b26c71f8916e": {
        "a": "Asígnale el identificador en blanco _",
        "q": "¿Cómo ignoras un valor devuelto que no necesitas?",
        "wrong": [
          "Omítelo por completo de la asignación a la izquierda",
          "Asigna a null (como se despliega típicamente)",
          "Usa void(), en una configuración de producción convencional, en muchos casos"
        ],
        "x": "p. ej. v, _ := f() descarta el segundo retorno."
      },
      "70ae6939-5000-4fb1-91e6-ade695d483d4": {
        "a": "Una que acepta un número variable de argumentos, como ...int, según lo previsto",
        "q": "¿Qué es una función variádica?",
        "wrong": [
          "Una función que no toma argumentos",
          "Una función recursiva",
          "Un método"
        ],
        "x": "Dentro, nums es un slice."
      },
      "76c51b05-d660-48aa-9c11-05634611ea6a": {
        "a": "Último en entrar, primero en salir (LIFO), en orden inverso",
        "q": "Si se ejecutan varios defers, ¿en qué orden?",
        "wrong": [
          "Primero en entrar, primero en salir, en el orden en que se declararon",
          "Aleatorio",
          "Todos a la vez"
        ],
        "x": "El último defer se ejecuta primero."
      },
      "82a46bad-40d8-47cc-ad04-9079e02c091e": {
        "a": "Varios valores, p. ej. (result, error)",
        "q": "¿Qué pueden devolver las funciones Go que muchos lenguajes no pueden?",
        "wrong": [
          "Solo un valor (en condiciones operativas normales)",
          "Solo punteros (en condiciones normales)",
          "Tuplas devueltas juntas a través de un tipo Tuple"
        ],
        "x": "Esto sustenta el manejo explícito de errores de Go."
      },
      "8fc5ba11-365b-4de2-b338-6c5c130e6a34": {
        "a": "Programa una llamada para ejecutarse cuando la función devuelve",
        "q": "¿Qué hace `defer`?",
        "wrong": [
          "Retrasa el programa, en una configuración de producción convencional, en una configuración típica",
          "Ejecuta la llamada concurrentemente en una goroutine nueva separada en su lugar",
          "Salta una instrucción"
        ],
        "x": "Ideal para limpieza: defer f.Close()."
      },
      "dbb0d46d-e6ab-4ea5-b857-1ef1c26e9716": {
        "a": "for condition { ... }, para este diseño",
        "q": "¿Cómo escribes un «while» estilo C en Go?",
        "wrong": [
          "while condition {}",
          "loop condition {}",
          "do {} while"
        ],
        "x": "Omite las cláusulas de inicio y de paso del for."
      }
    },
    "summary": "for, if, switch, retornos múltiples y defer.",
    "title": "Flujo de control y funciones"
  },
  "go-errors": {
    "cards": {
      "1be1dc3f-c3e1-4f40-aabd-37dc367ecc43": {
        "a": "Fallos silenciosos: Go hace los errores explícitos por una razón",
        "q": "¿Qué te cuesta ignorar un error devuelto?",
        "wrong": [
          "Nada; Go registra cada error ignorado por ti automáticamente en tiempo de ejecución",
          "Un error de compilación siempre, en las condiciones descritas aquí, para este fin",
          "Un pánico"
        ],
        "x": "Como mínimo regístralo; _ = f() es un ignore deliberado (visible)."
      },
      "4f86e9a5-1a95-466b-84b5-7763d1848472": {
        "a": "errors.New(\"message\") o fmt.Errorf(\"...: %v\", x)",
        "q": "¿Cómo creas un error simple?",
        "wrong": [
          "throw \"message\", como en otros lenguajes con excepciones clásicas",
          "raise Error, con la sintaxis habitual de los lenguajes dinámicos",
          "panic(\"message\"), que los llamantes comprueban con if err != nil"
        ],
        "x": "fmt.Errorf puede formatear contexto en el mensaje."
      },
      "71b6a383-ca3e-4203-a5ff-590679a7ee4f": {
        "a": "Detiene el desenrollado de un pánico, solo dentro de una función diferida",
        "q": "¿Qué hace `recover()`, y dónde?",
        "wrong": [
          "Reintenta la función, como parte de la práctica operativa estándar, en la mayoría de entornos",
          "Atrapa cualquier error devuelto por la función, como un bloque try",
          "Funciona en cualquier sitio"
        ],
        "x": "Se usa para convertir un pánico en un error devuelto en un límite."
      },
      "89b1e771-956d-426b-a148-4f421da7ce75": {
        "a": "Situaciones verdaderamente excepcionales e irrecuperables, no errores ordinarios",
        "q": "¿Para qué es `panic`?",
        "wrong": [
          "Manejo normal de errores, para errores rutinarios que se espera que el llamante compruebe",
          "Devolver temprano",
          "Registrar"
        ],
        "x": "Desenrolla la pila ejecutando las llamadas diferidas."
      },
      "8ab30f21-416c-44c3-b328-6c6988dac887": {
        "a": "Si err coincide con un error objetivo específico, desenvuelto",
        "q": "¿Qué comprueba `errors.Is(err, target)`?",
        "wrong": [
          "Si err es nil",
          "Si los dos mensajes de error son idénticos",
          "Solo el tipo de error"
        ],
        "x": "La forma correcta de comparar contra errores centinela."
      },
      "9248bef6-8ef0-4312-8e67-f57ed76b0a79": {
        "a": "Envuelve un error subyacente para desenvolverlo después",
        "q": "¿Qué hace `%w` en fmt.Errorf?",
        "wrong": [
          "Formatea el error como advertencia y descarta la causa",
          "Imprime la pila",
          "Suprime el error (como se configura comúnmente en producción)"
        ],
        "x": "p. ej. fmt.Errorf(\"open: %w\", err)."
      },
      "b717a42c-cf90-4377-8eed-8642256aae25": {
        "a": "Devolviendo un valor de error que el llamante comprueba",
        "q": "¿Cómo informa Go de la mayoría de errores?",
        "wrong": [
          "Lanzando una excepción que el llamante atrapa subiendo por la pila",
          "Solo mediante códigos de error (en condiciones operativas normales)",
          "Ignora los errores"
        ],
        "x": "if err != nil { ... } es el patrón central."
      },
      "bd2e06a4-daa5-4c51-9bf4-99fe2fc60122": {
        "a": "Una interfaz con un método, Error() string",
        "q": "¿Qué es la interfaz error?",
        "wrong": [
          "Una estructura de datos con campos nombrados y tipados",
          "Un tipo de excepción integrado lanzado cuando algo falla",
          "Un valor de pánico, como el que recover intercepta al desenrollar"
        ],
        "x": "Cualquier tipo con ese método es un error."
      },
      "e9b1eb34-d520-4189-8701-6c107c4b1ef2": {
        "a": "No: devuelve valores de error; reserva panic para errores del programador",
        "q": "¿Deberías usar panic/recover para errores ordinarios?",
        "wrong": [
          "Sí, como las excepciones en otros lenguajes, con recover actuando como catch",
          "Solo en main",
          "Siempre, es más limpio, en las condiciones descritas aquí, en estas condiciones"
        ],
        "x": "El Go idiomático maneja los errores explícitamente."
      },
      "f795149f-7be0-40c4-9beb-6ef82a8eb28a": {
        "a": "Encuentra el primer error de la cadena que coincide con el tipo de target",
        "q": "¿Qué hace `errors.As(err, &target)`?",
        "wrong": [
          "Convierte a cadena, en un entorno de producción típico, en estas condiciones",
          "Comprueba si los dos errores son exactamente iguales y devuelve un bool",
          "Entra en pánico ante la discrepancia, como parte de la práctica operativa estándar, para este despliegue"
        ],
        "x": "Úsalo para inspeccionar un tipo de error específico."
      }
    },
    "summary": "Errores explícitos, envoltura y panic/recover.",
    "title": "Errores y manejo de errores"
  },
  "go-stdlib-testing": {
    "cards": {
      "098d8e42-7474-49d4-bb8b-50cd0f609a08": {
        "a": "Llevar plazos, cancelación y valores con alcance de petición",
        "q": "¿Para qué es context.Context?",
        "wrong": [
          "Estado global",
          "Inyección de dependencias, pasando servicios a cada manejador que los necesita",
          "Envoltura de errores"
        ],
        "x": "ctx.Done() señala la cancelación."
      },
      "21d2fe81-92c5-46fe-9a1a-4303ea599c31": {
        "a": "net/http",
        "q": "¿Qué paquete construye servidores y clientes HTTP?",
        "wrong": [
          "net/web, en principio",
          "http/server",
          "go/http, en general"
        ],
        "x": "http.HandleFunc + http.ListenAndServe levantan un servidor en unas líneas."
      },
      "37a07f16-bb61-420b-94e6-69b39edbac7a": {
        "a": "Informa de construcciones sospechosas que el compilador permite (p. ej. verbos Printf erróneos)",
        "q": "¿Qué hace `go vet`?",
        "wrong": [
          "Formatea el código al estilo oficial de Go",
          "Ejecuta las pruebas",
          "Construye un binario"
        ],
        "x": "Una comprobación estática rápida más allá de la compilación."
      },
      "50d8b095-3be3-48c3-90e7-7c1d77fff516": {
        "a": "En archivos *_test.go, como func TestXxx(t *testing.T)",
        "q": "¿Dónde viven las pruebas de Go y cómo se nombran?",
        "wrong": [
          "En una carpeta /tests, bajo cualquier nombre de archivo que elijas",
          "En main.go",
          "Nombradas spec_*"
        ],
        "x": "Ejecútalas con go test."
      },
      "770ac021-f56e-466f-8c42-b9a5bcb0a74c": {
        "a": "Binarios estáticos, construcciones rápidas, concurrencia integrada",
        "q": "¿Qué hace a Go adecuado para herramientas cloud-native?",
        "wrong": [
          "Un runtime grande que viene con cada binario que construye",
          "Tipado dinámico",
          "Caja de herramientas GUI integrada, en un entorno de producción típico, para este fin"
        ],
        "x": "Docker, Kubernetes y Terraform están todos escritos en Go."
      },
      "7d04fd03-634b-4f3d-9ac1-c8fdc22435d8": {
        "a": "go test -cover (o -coverprofile para un informe), en esta aplicación",
        "q": "¿Cómo mides la cobertura de pruebas?",
        "wrong": [
          "go cover ./..., que imprime un informe",
          "go test --report",
          "Es automático"
        ],
        "x": "Muestra el porcentaje de instrucciones ejercidas."
      },
      "9126d8d1-40e4-4a14-8e06-9b9412629c1b": {
        "a": "func BenchmarkXxx(b *testing.B), en bucle hasta b.N",
        "q": "¿Cómo escribes un benchmark?",
        "wrong": [
          "func Bench(), como parte de la práctica operativa estándar, para esta plataforma",
          "Una anotación @benchmark sobre la función a medir",
          "time.Now() a mano, en un entorno de producción típico, para este sistema"
        ],
        "x": "El framework ajusta b.N para una medición estable."
      },
      "a6469c80-046a-46b0-90e0-a5af92a53306": {
        "a": "json.Marshal(v) de encoding/json",
        "q": "¿Cómo codificas una estructura a JSON?",
        "wrong": [
          "v.toJSON()",
          "json.encode(v)",
          "fmt.Sprintf"
        ],
        "x": "json.Unmarshal va en la otra dirección."
      },
      "c7bf4980-cfed-4b6a-adf1-f8981cc94f9a": {
        "a": "Etiquetas de estructura como `json:\"name,omitempty\"` y que el campo esté exportado",
        "q": "¿Qué controla qué campos de estructura aparecen en JSON?",
        "wrong": [
          "Un archivo de configuración separado que enumera qué campos debe incluir el codificador",
          "El orden de los campos",
          "Todos los campos siempre"
        ],
        "x": "Solo los campos en mayúscula (exportados) se codifican."
      },
      "ebdedb61-6cfa-4831-a594-a7cfa5774636": {
        "a": "Una prueba que recorre un slice de casos entrada/esperado",
        "q": "¿Qué es una prueba guiada por tabla?",
        "wrong": [
          "Una prueba que lee sus casos de entrada de una tabla de base de datos",
          "Un benchmark que mide el rendimiento con iteraciones calibradas",
          "Una prueba fuzz que genera entradas aleatorias para buscar fallos"
        ],
        "x": "El estilo de pruebas idiomático de Go."
      }
    },
    "summary": "net/http, json, context y la cadena de herramientas de pruebas.",
    "title": "Biblioteca estándar y pruebas"
  },
  "go-structs-interfaces": {
    "cards": {
      "0a1a7c11-fbc7-401d-ba44-15c6d0abf7c6": {
        "a": "Una colección tipada de campos nombrados",
        "q": "¿Qué es una estructura?",
        "wrong": [
          "Una clase con herencia",
          "Un mapa",
          "Una interfaz"
        ],
        "x": "Go no tiene clases; las estructuras más los métodos hacen el trabajo."
      },
      "28716695-bf60-4290-88cd-05e2a08ed84a": {
        "a": "Un tipo que cualquier valor satisface, por este medio",
        "q": "¿Qué es la interfaz vacía `interface{}` (o `any`)?",
        "wrong": [
          "Un tipo sin valores",
          "Un puntero",
          "Una clase base abstracta"
        ],
        "x": "Se usa para valores heterogéneos; prefiere tipos concretos o genéricos cuando sea posible."
      },
      "4cf96573-7bf0-4d44-a5cd-a3e833fd5534": {
        "a": "Preferir interfaces pequeñas y centradas, definidas donde se usan",
        "q": "¿Qué es idiomático sobre las interfaces pequeñas en Go?",
        "wrong": [
          "Interfaces grandes con muchos métodos, para que un solo tipo cubra cada uso",
          "Una interfaz por paquete, en condiciones de producción típicas, en esta configuración",
          "Las interfaces definen datos, como parte de la práctica operativa estándar, para esta red"
        ],
        "x": "p. ej. io.Reader, io.Writer."
      },
      "65c0dd26-cd9f-44c1-b7c1-582434c13bcf": {
        "a": "Composición mediante incrustación de estructuras",
        "q": "¿Qué usa Go en lugar de la herencia de clases?",
        "wrong": [
          "La palabra clave extends",
          "Herencia múltiple",
          "Mixins"
        ],
        "x": "Los campos y métodos de un tipo incrustado se promueven."
      },
      "802c63f5-0aca-46d7-bd0a-fc001bcdde67": {
        "a": "Un receptor por puntero (*T) modifica el receptor y evita copiar; un receptor por valor recibe una copia",
        "q": "¿Receptor por valor frente a receptor por puntero?",
        "wrong": [
          "Son idénticos",
          "Los receptores por valor pueden mutar la estructura original, ya que la copia aún apunta directamente a la estructura",
          "Los receptores por puntero copian"
        ],
        "x": "Usa receptores por puntero para mutar o para estructuras grandes."
      },
      "8c94cf61-c61a-4261-aee1-400415952621": {
        "a": "Una aserción de tipo: i.(ConcreteType)",
        "q": "¿Cómo recuperas el tipo concreto de un valor de interfaz?",
        "wrong": [
          "Un cast escrito como (ConcreteType)i antes del valor",
          "Solo reflect (para esta configuración)",
          "i.getType(), bajo los supuestos habituales"
        ],
        "x": "O un switch de tipo para muchos casos."
      },
      "92cc7121-53c2-4809-90af-3e641131feb6": {
        "a": "nil",
        "q": "¿Cuál es el valor cero de una interfaz o puntero?",
        "wrong": [
          "Una estructura vacía",
          "0",
          "Un error de compilación"
        ],
        "x": "Llamar un método sobre una interfaz nil entra en pánico."
      },
      "9cc664ef-57b0-4706-b7b1-d93e9dcd83d0": {
        "a": "Promueve su método Read, para que la estructura también satisfaga io.Reader, en términos simples",
        "q": "¿Qué hace incrustar `io.Reader` en una estructura?",
        "wrong": [
          "Nada hasta que la estructura define su propio método Read",
          "Crea una subclase",
          "Requiere sobrescribir Read"
        ],
        "x": "La composición construye comportamientos mayores a partir de pequeños."
      },
      "d20dd275-2050-4d2f-a106-5e69bdb565ef": {
        "a": "Implícitamente, al tener los métodos requeridos",
        "q": "¿Cómo satisface un tipo una interfaz en Go?",
        "wrong": [
          "Con una cláusula implements que nombra la interfaz en el tipo",
          "Heredándola",
          "Registrándola (en la mayoría de despliegues reales)"
        ],
        "x": "Tipado estructural: si tiene los métodos, satisface la interfaz."
      },
      "f7e9e456-d6cc-4558-9865-7cfa07dd42d7": {
        "a": "Un receptor antes del nombre: func (r Receiver) Name()",
        "q": "¿Cómo adjuntas un método a un tipo?",
        "wrong": [
          "Dentro del bloque de la estructura, en las condiciones descritas aquí, en uso ordinario",
          "Con una palabra clave method colocada antes del nombre de la función en la declaración",
          "Mediante un prototipo"
        ],
        "x": "El receptor puede ser un valor o un puntero."
      }
    },
    "summary": "Composición sobre herencia; interfaces implícitas.",
    "title": "Estructuras, métodos e interfaces"
  },
  "go-types": {
    "cards": {
      "15cdf4fa-bc90-449c-8680-5a79db9b9679": {
        "a": "Declara e inicializa x, infiriendo su tipo",
        "q": "¿Qué hace `x := 5`?",
        "wrong": [
          "Compara x con 5 y devuelve un resultado booleano para la condición",
          "Declara x como una constante que no puede cambiar después",
          "Crea un puntero a una variable nueva que contiene el valor cinco"
        ],
        "x": "Solo funciona dentro de funciones; usa var a nivel de paquete."
      },
      "3d38f734-c149-4c6d-ac09-3a5fa75ef560": {
        "a": "Un alias de int32, un punto de código Unicode",
        "q": "¿Qué es un `rune` en Go?",
        "wrong": [
          "Un solo byte de una cadena, que contiene una unidad UTF-8",
          "Una cadena sin procesar",
          "Un tipo puntero"
        ],
        "x": "Iterar una cadena con range produce runes."
      },
      "3e93eafe-6196-4af3-80b2-96727da4aa23": {
        "a": "Constantes enteras sin tipo sucesivas en un bloque const",
        "q": "¿Para qué se usa `iota`?",
        "wrong": [
          "Importar un paquete y todos sus nombres exportados al alcance",
          "Un contador de bucle",
          "Un número aleatorio"
        ],
        "x": "Común para enumeraciones: la primera es 0, luego 1, 2…"
      },
      "6e930c67-1bb1-43cd-9096-dfc4ca859833": {
        "a": "len(s)",
        "q": "¿Cómo obtienes el número de bytes de una cadena s?",
        "wrong": [
          "s.length",
          "size(s)",
          "count(s)"
        ],
        "x": "Nota: len cuenta bytes, no runes, para UTF-8 multibyte."
      },
      "72acdc77-462d-4697-91a1-956e51d4bad0": {
        "a": "No: las cadenas son inmutables",
        "q": "¿Las cadenas de Go son mutables?",
        "wrong": [
          "Sí",
          "Solo las ASCII",
          "Solo con punteros"
        ],
        "x": "Constrúyelas con un strings.Builder o conviértelas a []byte."
      },
      "7bbffe80-5954-405b-9072-3f384df53822": {
        "a": "const Pi = 3.14159",
        "q": "¿Cómo declaras una constante?",
        "wrong": [
          "let Pi = 3.14159 para este paquete",
          "final Pi = ... (en términos simples)",
          "var const Pi (para este diseño)"
        ],
        "x": "Las constantes son de compilación; no pueden usar := ni direccionarse."
      },
      "b208e537-90e5-4bd2-8368-5d593f263581": {
        "a": "0, \"\" (cadena vacía) y false, en este sistema",
        "q": "¿Cuál es el valor cero de un int, una string y un bool?",
        "wrong": [
          "nil para todos",
          "null, null, null",
          "Están sin inicializar"
        ],
        "x": "Cada tipo tiene un valor cero; no hay «indefinido»."
      },
      "cfa289a9-e831-4a75-a3fb-5bf1b22e19c7": {
        "a": "El valor cero, una cadena vacía \"\"",
        "q": "¿Qué da `var s string` a s antes de la asignación?",
        "wrong": [
          "nil, ya que nunca se le asignó ningún valor",
          "Un error de compilación (como se define generalmente)",
          "Datos basura (en esta configuración)"
        ],
        "x": "Sin cadenas nil: solo la cadena vacía."
      },
      "e255945a-e59c-4cd3-992a-6e29adfe906d": {
        "a": "Un alias de uint8 (la forma habitual)",
        "q": "¿Qué es un `byte` en Go?",
        "wrong": [
          "Un rune",
          "Un bool",
          "Un int de 4 bytes"
        ],
        "x": "Las cadenas son slices de bytes de solo lectura."
      },
      "f00cc623-c8bb-41cd-8f87-777cf259a095": {
        "a": "No: las conversiones deben ser explícitas: float64(i)",
        "q": "¿Go hace conversión numérica implícita, p. ej. int a float64?",
        "wrong": [
          "Sí, automáticamente",
          "Solo para ampliación, p. ej. int a int64",
          "Solo en aritmética"
        ],
        "x": "Mezclar tipos sin conversión es un error de compilación."
      }
    },
    "summary": "Declaraciones, valores cero y constantes.",
    "title": "Variables, tipos y constantes"
  }
};
