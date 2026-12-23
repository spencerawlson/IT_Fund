// Traducción es (español neutro, registro « tú ») de las lecciones
// C++ Programming (9/9: cpp-basics … cpp-safety, completado el 2026-12-22) — fuente de autoría
// únicamente, leída por scripts/export-content.mjs. Nunca importar
// desde el código de la aplicación: los cuerpos premium traducidos
// pasan por la API de contenido con derecho de acceso, como el
// inglés. Estructura estrictamente paralela a ../cpp.js: la prueba
// de paridad src/i18n/lessonI18n.test.js lo verifica. Los comandos,
// el código y las siglas quedan en inglés; los comentarios y
// etiquetas se traducen.

/** @type {Record<string, import('../../schema').LessonContent>} */
export default {
  "cpp-basics": {
    "cheatSheet": [
      [
        "Lenguaje compilado",
        "Traducido a código máquina antes de ejecutarse; rápido, pero hay que construir primero."
      ],
      [
        "Preprocesar → compilar → enlazar",
        "Las tres etapas de construcción: expandir includes, hacer archivos objeto, combinar en un ejecutable."
      ],
      [
        "main()",
        "El punto de entrada; la ejecución empieza aquí y `return 0` significa éxito."
      ],
      [
        "#include <iostream>",
        "Trae las declaraciones de E/S de consola (`std::cout`, `std::cin`)."
      ],
      [
        "std::cout << \"text\"",
        "Imprime en la consola; `<<` es el operador de inserción de flujo."
      ],
      [
        "std::",
        "Calificador de espacio de nombres para la biblioteca estándar; prefiérelo a `using namespace std;`."
      ],
      [
        ";",
        "Cada sentencia termina con punto y coma: los que faltan son un error de compilación clásico."
      ],
      [
        "g++ main.cpp -o app",
        "Compila a un ejecutable llamado `app`; añade `-std=c++20` para el estándar del lenguaje."
      ]
    ],
    "examples": [
      {
        "code": "// hello.cpp\n#include <iostream>\n#include <string>\n\nint main() {\n    std::string name;\n    std::cout << \"Name? \";\n    std::cin >> name;\n    std::cout << \"Hello, \" << name << \"!\\n\";\n    return 0;\n}\n\n$ g++ -std=c++20 -Wall -Wextra hello.cpp -o hello && ./hello",
        "explanation": "Activa las advertencias (-Wall -Wextra) desde el primer día; el compilador detecta muchos errores antes de que se conviertan en fallos.",
        "title": "Compilar y ejecutar un primer programa"
      }
    ],
    "further_reading": [
      {
        "title": "cppreference: conceptos básicos",
        "url": "https://en.cppreference.com/w/cpp/language/basic_concepts.html"
      },
      {
        "title": "isocpp.org: empezar",
        "url": "https://isocpp.org/get-started"
      },
      {
        "title": "cppreference: sentencias",
        "url": "https://en.cppreference.com/w/cpp/language/statements.html"
      }
    ],
    "learn": [
      {
        "body": [
          "Los programas en C++ no se ejecutan línea por línea. Un compilador —`g++`, `clang++` o MSVC— traduce todo tu código fuente a código máquina por adelantado y produce un ejecutable nativo. La recompensa es la velocidad bruta; el precio es que debes construir antes de poder ejecutar, y un solo punto y coma que falte detiene todo el proceso.",
          "Esa construcción ocurre en tres etapas. Primero el preprocesador expande las directivas `#include` y las macros, esencialmente cosiendo tu código fuente. Luego el compilador traduce cada archivo fuente a un archivo objeto de código máquina. Por último el enlazador combina los archivos objeto (más cualquier biblioteca) en un ejecutable. Cuando una construcción falla, saber qué etapa se quejó te dice dónde mirar."
        ],
        "heading": "Compilado, no interpretado"
      },
      {
        "body": [
          "Cada programa en C++ empieza en `main()`. La ejecución entra ahí, y `return 0;` señala éxito al sistema operativo: cualquier valor distinto de cero significa que algo salió mal. El primer programa clásico imprime una línea: `#include <iostream>` trae las declaraciones de entrada/salida, y `std::cout << \"Hello, world!\";` envía texto a la consola, donde `<<` es el operador de inserción de flujo.",
          "El prefijo `std::` es un calificador de espacio de nombres: dice «este nombre viene de la biblioteca estándar». Verás `using namespace std;` en tutoriales; trae cada nombre estándar al ámbito para que puedas escribir `cout` en lugar de `std::cout`. Conveniente, pero en proyectos reales invita a colisiones de nombres, así que prefiere la forma explícita `std::`.",
          "Para construir un solo archivo en un ejecutable llamado `app`, el comando es `g++ main.cpp -o app`. Añade `-std=c++20` para elegir el estándar del lenguaje: C++ evoluciona, y las características modernas (punteros inteligentes, `auto`, lambdas) requieren decirle al compilador en qué era del lenguaje estás escribiendo."
        ],
        "heading": "Hello, world: anatomía de un programa"
      },
      {
        "body": [
          "Llamar al compilador a mano funciona para un archivo. Los proyectos reales usan un sistema de construcción, y CMake es el estándar de facto para C++. Un `CMakeLists.txt` mínimo declara `cmake_minimum_required(VERSION 3.20)`, `project(hello CXX)`, `set(CMAKE_CXX_STANDARD 20)` y `add_executable(hello main.cpp)`. Luego `cmake -S . -B build` configura el proyecto y `cmake --build build` lo compila, usando el compilador y generador que proporcione la plataforma.",
          "Construye en dos configuraciones. Una construcción Debug (`-DCMAKE_BUILD_TYPE=Debug`) mantiene los símbolos y desactiva la optimización para que un depurador pueda recorrer el código. Una construcción Release activa la optimización para la velocidad. Añade advertencias a cada construcción, por ejemplo `target_compile_options(hello PRIVATE -Wall -Wextra -Wpedantic)` con GCC y Clang, y trata las advertencias nuevas como errores."
        ],
        "heading": "Construir proyectos reales con CMake"
      }
    ],
    "overview": [
      "C++ es un lenguaje compilado: tu código fuente se traduce a código máquina nativo antes de ejecutarse, por lo que impulsa motores de juegos, sistemas operativos y trading de alta frecuencia: dondequiera que la velocidad sea innegociable.",
      "Esta lección cubre qué significa la compilación, las tres etapas de construcción (preprocesar, compilar, enlazar), el punto de entrada `main()`, la salida básica por consola con `std::cout` y compilar tu primer programa con `g++`."
    ]
  },
  "cpp-control-functions": {
    "cheatSheet": [
      [
        "do-while",
        "Ejecuta su cuerpo al menos una vez; la condición se comprueba después."
      ],
      [
        "break / continue",
        "`break` sale del bucle; `continue` salta a la siguiente iteración."
      ],
      [
        "void",
        "Tipo de retorno que significa «no devuelve ningún valor»."
      ],
      [
        "Paso por valor",
        "La función recibe una copia; el llamador no se ve afectado."
      ],
      [
        "int& x",
        "Paso por referencia — la función puede modificar la variable del llamador."
      ],
      [
        "const T&",
        "Pasa objetos grandes de solo lectura por referencia constante para evitar copias."
      ],
      [
        "Sobrecarga",
        "Mismo nombre, listas de parámetros distintas; el compilador elige la coincidencia."
      ],
      [
        "Argumento por defecto",
        "`int f(int x, int y = 0)` — el llamador puede omitir `y`."
      ],
      [
        "switch",
        "Compara valores enteros/de enumeración exactamente; cada `case` necesita `break;`."
      ]
    ],
    "examples": [
      {
        "code": "void byValue(std::string s)        { s += \"!\"; }   // copia; llamador sin cambios\nvoid byRef(std::string& s)         { s += \"!\"; }   // modifica la cadena del llamador\nstd::size_t len(const std::string& s) { return s.size(); } // sin copia, solo lectura\n\nstd::string msg = \"hi\";\nbyValue(msg);  // msg == \"hi\"\nbyRef(msg);    // msg == \"hi!\"",
        "explanation": "Pasa objetos grandes por referencia constante para evitar copias, y usa una referencia no constante solo cuando la función deba cambiar el argumento.",
        "title": "Paso por valor, por referencia y por referencia constante"
      }
    ],
    "further_reading": [
      {
        "title": "cppreference — Sentencias",
        "url": "https://en.cppreference.com/w/cpp/language/statements.html"
      },
      {
        "title": "cppreference — Funciones",
        "url": "https://en.cppreference.com/w/cpp/language/functions.html"
      },
      {
        "title": "cppreference — Expresiones lambda",
        "url": "https://en.cppreference.com/w/cpp/language/lambda.html"
      }
    ],
    "learn": [
      {
        "body": [
          "El bucle `do { ... } while (cond);` es el raro: su condición se comprueba después del cuerpo, así que siempre se ejecuta al menos una vez. Todo otro bucle — `while`, `for`, `for` basado en rango — puede ejecutarse cero veces. Dentro de cualquier bucle, `break` sale inmediatamente del bucle más interno, mientras que `continue` salta a la siguiente iteración.",
          "`switch` compara un valor entero o de enumeración con etiquetas `case` por igualdad exacta — sin cadenas, sin rangos. Y cada `case` necesita su propio `break;`, porque sin él la ejecución cae al siguiente caso. Olvidar `break` es uno de los errores más viejos del lenguaje."
        ],
        "heading": "Decisiones y bucles"
      },
      {
        "body": [
          "Una función declarada `void` no devuelve nada — la llamas por sus efectos secundarios. Los parámetros se pasan por valor por defecto, lo que significa que la función recibe una copia; los cambios nunca llegan al llamador. Para permitir que una función modifique la variable del llamador, toma el parámetro por referencia (`void f(int& x)`) o por puntero.",
          "Para objetos grandes que no quieres modificar, el modismo es `const T&`: pasar por referencia constante. Evita una copia costosa mientras promete que la función no tocará el objeto. Esta es la forma por defecto de pasar parámetros grandes de solo lectura en C++ moderno.",
          "Dos funciones pueden compartir un nombre si sus listas de parámetros difieren — eso es sobrecarga, y el compilador elige la mejor coincidencia según los argumentos que pases. También puedes dar valores por defecto a los parámetros (`int f(int x, int y = 0)`), para que los llamadores puedan omitirlos. Y recuerda: una función debe declararse — por su definición o una declaración anticipada (prototipo) — antes de su primer uso, por eso existen los encabezados."
        ],
        "heading": "Funciones: la unidad de reutilización"
      },
      {
        "body": [
          "Las funciones pueden compartir un nombre si sus listas de parámetros difieren: `int area(int side)` y `double area(double w, double h)` son sobrecargas, y el compilador elige una según los tipos de argumentos. Los argumentos por defecto suministran valores que el llamador puede omitir: `void log(const std::string& msg, int level = 1);`. Mantén los valores por defecto en la declaración en el encabezado, no repetidos en la definición.",
          "Devuelve resultados por valor: los compiladores modernos eliden la copia, y los movimientos la hacen barata incluso cuando no pueden. Para devolver varios valores, devuelve una struct o usa enlaces estructurados con `std::pair` o `std::tuple`: `auto [min, max] = std::minmax(a, b);`. Para un valor que puede faltar, devuelve `std::optional<T>` en lugar de un número mágico como -1, para que el llamador tenga que comprobar."
        ],
        "heading": "Sobrecarga, argumentos por defecto y devolución de resultados"
      }
    ],
    "overview": [
      "Los programas son decisiones y repetición. C++ te da las estructuras de control clásicas — `if`, `switch`, `for`, `while` — y funciones para empaquetar la lógica en unidades reutilizables y comprobables.",
      "Esta lección cubre las variantes de bucles (incluido el do-while que siempre se ejecuta una vez), `break` contra `continue`, definiciones de funciones, paso por valor contra por referencia, sobrecarga y argumentos por defecto."
    ]
  },
  "cpp-modern-templates": {
    "cheatSheet": [
      [
        "Plantilla",
        "Plano de compilación que genera código por tipo usado; vive en encabezados."
      ],
      [
        "Lambda",
        "Función anónima en línea: `[](int x){ return x*2; }`."
      ],
      [
        "[&] / [=]",
        "Captura variables externas por referencia / por valor; `[&]` puede quedar colgante."
      ],
      [
        "constexpr",
        "Solicita evaluación en tiempo de compilación cuando sea posible."
      ],
      [
        "Espacio de nombres",
        "Agrupa nombres para evitar colisiones; acceso vía `ns::name`."
      ],
      [
        "Encabezado (.hpp) / fuente (.cpp)",
        "Declaración de la interfaz contra definición de la implementación."
      ],
      [
        "nullptr",
        "Verdadero tipo de puntero nulo; resolución de sobrecarga sin ambigüedad contra `NULL`/0."
      ],
      [
        "std::optional<T>",
        "Un valor que puede estar ausente — seguro en tipos, sin centinelas."
      ]
    ],
    "examples": [
      {
        "code": "#include <concepts>\ntemplate <std::integral T>\nT gcd(T a, T b) {\n    while (b != 0) { T t = a % b; a = b; b = t; }\n    return a;\n}\ngcd(12, 18);      // 6\n// gcd(1.5, 2.0); // error: double no satisface std::integral",
        "explanation": "Los conceptos expresan requisitos por adelantado, así que el mal uso produce un error corto y legible en lugar de páginas de mensajes de instanciación de plantilla.",
        "title": "Una plantilla restringida (conceptos de C++20)"
      }
    ],
    "further_reading": [
      {
        "title": "cppreference — Plantillas",
        "url": "https://en.cppreference.com/w/cpp/language/templates.html"
      },
      {
        "title": "cppreference — Restricciones y conceptos",
        "url": "https://en.cppreference.com/w/cpp/language/constraints.html"
      },
      {
        "title": "cppreference — std::move",
        "url": "https://en.cppreference.com/w/cpp/utility/move.html"
      }
    ],
    "learn": [
      {
        "body": [
          "Una plantilla es un plano: `template<typename T> T max(T a, T b)` genera una función separada para cada tipo realmente usado — en tiempo de compilación, no de ejecución. Por eso las plantillas viven sobre todo en encabezados: el compilador necesita la definición completa visible dondequiera que ocurra la instanciación.",
          "Una lambda es un objeto función anónimo en línea: `[](int x){ return x*2; }`. La lista de captura entre corchetes decide qué estado circundante puede ver — `[&]` captura todo por referencia, `[=]` por valor. Capturar por referencia es poderoso y peligroso en igual medida: si la lambda sobrevive a la variable capturada, tienes una referencia colgante."
        ],
        "heading": "Plantillas y lambdas"
      },
      {
        "body": [
          "`constexpr` pide al compilador evaluar algo en tiempo de compilación cuando sea posible, convirtiendo computación de ejecución en constantes de compilación. Los espacios de nombres agrupan nombres relacionados para evitar colisiones — `std` es solo el más famoso, accedido como `ns::name`.",
          "La división encabezado/fuente es el modelo de compilación de C++ hecho concreto: el `.h`/`.hpp` declara la interfaz para que los llamadores puedan compilar contra ella, mientras el `.cpp` define la implementación. (Las plantillas son la excepción — suelen quedarse solo en encabezados.) Dos pequeñas modernizaciones golpean por encima de su peso: `nullptr` es un verdadero tipo de puntero nulo, así que la resolución de sobrecarga no es ambigua donde `NULL`-como-cero podía elegir silenciosamente la función equivocada; y `std::optional<T>` representa «un valor que puede no estar presente» — una alternativa segura en tipos a centinelas y punteros nulos."
        ],
        "heading": "La caja de herramientas moderna"
      },
      {
        "body": [
          "Los rangos de C++20 te permiten componer operaciones sin escribir bucles ni gestionar pares de iteradores: `for (int x : v | std::views::filter([](int n) { return n % 2 == 0; }) | std::views::transform([](int n) { return n * n; }))` visita los cuadrados de los números pares perezosamente, sin crear contenedores intermedios. Los algoritmos en `std::ranges` toman todo el contenedor: `std::ranges::sort(v);`.",
          "El trabajo puede pasar de tiempo de ejecución a tiempo de compilación. Una función `constexpr` puede ser evaluada por el compilador cuando sus argumentos son constantes, y `consteval` (C++20) lo exige. `if constexpr` elige una rama en tiempo de compilación dentro de plantillas, descartando la otra. Combinados con conceptos, estos reemplazan la mayoría de los trucos de plantillas de los que dependía el código C++ antiguo."
        ],
        "heading": "Rangos y programación en tiempo de compilación"
      }
    ],
    "overview": [
      "El C++ moderno — más o menos C++11 en adelante — es casi un lenguaje distinto del C++ de los años 1990: genéricos seguros en tipos, lambdas, computación en tiempo de compilación y una biblioteca estándar que por fin se siente completa.",
      "Esta lección cubre las plantillas y cuándo se instancian, lambdas y capturas, `constexpr`, espacios de nombres, la división encabezado/fuente, `nullptr` y `std::optional`."
    ]
  },
  "cpp-oop": {
    "cheatSheet": [
      [
        "class contra struct",
        "Casi idénticas; `class` por defecto privado, `struct` por defecto público."
      ],
      [
        "Constructor",
        "Inicializa un objeto al crearlo; mismo nombre que la clase, sin tipo de retorno."
      ],
      [
        "Destructor (`~ClassName`)",
        "Limpieza al final de la vida útil; se ejecuta automáticamente."
      ],
      [
        "Lista de inicialización",
        "`ClassName() : member(value) {}` — requerida para miembros const/referencia."
      ],
      [
        "private / protected / public",
        "Solo la clase, más clases derivadas, abierto a todos."
      ],
      [
        "virtual",
        "Hace una función sobrescribible; habilita el despacho en tiempo de ejecución."
      ],
      [
        "Polimorfismo",
        "Una llamada virtual a través de un puntero base ejecuta la sobrescritura derivada."
      ],
      [
        "Destructor virtual",
        "Requerido en bases polimórficas para que se ejecuten los destructores derivados."
      ],
      [
        "Virtual pura (`= 0`)",
        "Sin cuerpo base; hace la clase abstracta."
      ],
      [
        "this",
        "Puntero al objeto actual dentro de una función miembro."
      ]
    ],
    "examples": [
      {
        "code": "struct Shape {\n    virtual ~Shape() = default;           // necesario para delete vía puntero base\n    virtual double area() const = 0;\n};\nstruct Circle : Shape {\n    double r;\n    explicit Circle(double r) : r(r) {}\n    double area() const override { return 3.14159 * r * r; }\n};\nstd::unique_ptr<Shape> s = std::make_unique<Circle>(2.0);\ns->area();   // llama a Circle::area vía despacho dinámico",
        "explanation": "override permite al compilador comprobar la firma, y el destructor virtual garantiza que el destructor de Circle se ejecute cuando se borra a través de un puntero Shape.",
        "title": "Funciones virtuales y un destructor virtual"
      }
    ],
    "further_reading": [
      {
        "title": "cppreference — Clases",
        "url": "https://en.cppreference.com/w/cpp/language/classes.html"
      },
      {
        "title": "cppreference — Funciones virtuales",
        "url": "https://en.cppreference.com/w/cpp/language/virtual.html"
      },
      {
        "title": "cppreference — Clases derivadas",
        "url": "https://en.cppreference.com/w/cpp/language/derived_class.html"
      }
    ],
    "learn": [
      {
        "body": [
          "En C++, `class` y `struct` son casi idénticas — la única diferencia es el acceso por defecto: los miembros de `class` son privados salvo que se indique lo contrario, los de `struct` son públicos. Ese valor por defecto es por qué `class` señala «abstracción encapsulada» y `struct` señala «datos simples».",
          "Un constructor es la función miembro especial que inicializa un objeto al crearlo — mismo nombre que la clase, sin tipo de retorno. Su contraparte, el destructor (`~ClassName()`), se ejecuta automáticamente cuando el objeto muere y se encarga de la limpieza: liberar recursos, cerrar descriptores. Prefiere inicializar miembros en la lista de inicialización del constructor — `ClassName() : member(value) {}` — en lugar de asignar en el cuerpo: es más eficiente, y es requerido para miembros `const` y referencias.",
          "Los especificadores de acceso son la maquinaria de encapsulación: `private` significa solo la clase, `protected` se extiende a las clases derivadas, `public` está abierto a todos. La disciplina es mantener los internos privados y exponer una interfaz pública deliberada — los clientes dependen de la interfaz, no de la implementación."
        ],
        "heading": "Clases, construcción, destrucción"
      },
      {
        "body": [
          "Declarar una función miembro `virtual` la hace sobrescribible: llamarla a través de un puntero o referencia de clase base despacha en tiempo de ejecución a la sobrescritura de la clase derivada, vía la tabla virtual. Eso es polimorfismo en tiempo de ejecución — una interfaz, muchos comportamientos, elegidos por el tipo real del objeto.",
          "Siguen dos reglas. Primero, una clase base polimórfica necesita un destructor virtual, para que borrar un objeto derivado a través de un puntero base ejecute el destructor derivado; sin él, obtienes comportamiento indefinido y probablemente una fuga. Segundo, una función virtual pura (`virtual void f() = 0;`) no tiene implementación base y hace la clase abstracta — no puede instanciarse, y las clases derivadas deben sobrescribir la función. Dentro de cualquier función miembro, `this` es un puntero al objeto actual."
        ],
        "heading": "Herencia y polimorfismo"
      },
      {
        "body": [
          "Si una clase gestiona un recurso directamente, como memoria cruda o un descriptor de archivo, necesita un destructor, y entonces casi seguro también un constructor de copia y un operador de asignación por copia (la regla de tres), más un constructor de movimiento y asignación por movimiento por eficiencia (la regla de cinco). Equivocarse en cualquiera causa dobles liberaciones o fugas.",
          "El mejor diseño es la regla de cero: mantén los recursos en miembros que ya se gestionan solos, como `std::vector`, `std::string` y `std::unique_ptr`, y no escribas ninguno de los cinco. Las versiones generadas por el compilador entonces hacen lo correcto. Marca los constructores de un argumento `explicit` para detener conversiones accidentales, y marca las funciones sobrescritas `override` y las clases no destinadas a herencia `final`."
        ],
        "heading": "La regla de cero, tres y cinco"
      }
    ],
    "overview": [
      "C++ inventó gran parte de lo que el mundo ahora llama programación orientada a objetos — y luego mantuvo las escotillas de escape. Las clases agrupan datos con las funciones que operan sobre ellos, y el sistema de acceso decide quién puede tocar qué.",
      "Esta lección cubre `class` contra `struct`, constructores y destructores, encapsulación, funciones `virtual` y polimorfismo en tiempo de ejecución, clases abstractas y listas de inicialización de constructor."
    ]
  },
  "cpp-pointers": {
    "cheatSheet": [
      [
        "Puntero",
        "Una variable que contiene una dirección de memoria; desreferencia con `*`."
      ],
      [
        "&x",
        "Operador de dirección — da la dirección de `x`."
      ],
      [
        "*p",
        "Desreferencia — accede al objeto al que apunta el puntero."
      ],
      [
        "nullptr",
        "El puntero nulo; desreferenciarlo es comportamiento indefinido."
      ],
      [
        "Referencia",
        "Un alias: debe enlazarse al crearse, no puede ser nula ni reasignarse."
      ],
      [
        "Pila",
        "Almacenamiento automático para locales; liberado cuando termina el ámbito."
      ],
      [
        "new / delete",
        "Asignación en el montón que debes liberar tú; cada `new` necesita un `delete`."
      ],
      [
        "Fuga de memoria",
        "Memoria del montón nunca liberada — perdida hasta que el programa sale."
      ],
      [
        "Puntero colgante",
        "Apunta a memoria liberada o fuera de ámbito; usarlo es UB."
      ],
      [
        "new[] / delete[]",
        "Las formas de arreglo deben emparejarse — emparejarlas mal es comportamiento indefinido."
      ]
    ],
    "examples": [
      {
        "code": "int* make() {\n    int x = 42;\n    return &x;            // ERROR: x muere cuando make() devuelve\n}\n\nstd::unique_ptr<int> makeSafe() {\n    return std::make_unique<int>(42);  // montón, poseído, liberado automáticamente\n}",
        "explanation": "Devolver la dirección de una variable local deja un puntero colgante; leerlo es comportamiento indefinido. Devuelve por valor o un puntero inteligente en su lugar.",
        "title": "Puntero colgante"
      }
    ],
    "further_reading": [
      {
        "title": "cppreference — Punteros",
        "url": "https://en.cppreference.com/w/cpp/language/pointer.html"
      },
      {
        "title": "cppreference — std::unique_ptr",
        "url": "https://en.cppreference.com/w/cpp/memory/unique_ptr.html"
      },
      {
        "title": "cppreference — std::shared_ptr",
        "url": "https://en.cppreference.com/w/cpp/memory/shared_ptr.html"
      }
    ],
    "learn": [
      {
        "body": [
          "Un puntero es una variable que almacena una dirección de memoria. `&x` te da la dirección de `x` — `int* p = &x;` hace que `p` apunte a `x` — y `*p` desreferencia el puntero, llegando al objeto al que apunta. En el lado izquierdo de una asignación, `*p = 5;` escribe a través del puntero.",
          "Un puntero que no apunta a nada debería ser `nullptr`, la constante moderna de puntero nulo. Desreferenciar `nullptr` — o un puntero salvaje, sin inicializar — es comportamiento indefinido. Una referencia, en cambio, es un alias que debe enlazarse al crearse, nunca puede ser nula y nunca puede reasignarse a otro objeto: más segura, pero menos flexible."
        ],
        "heading": "Direcciones, punteros y referencias"
      },
      {
        "body": [
          "Las variables locales viven en la pila y se liberan automáticamente cuando termina su ámbito. La memoria del montón — obtenida con `new` — es tuya para gestionar: `new` devuelve un puntero, y debes hacer `delete` de él, o la memoria se pierde hasta que el programa sale. Esa pérdida tiene un nombre: una fuga de memoria.",
          "Peor que una fuga es un puntero colgante: uno que apunta a memoria ya liberada o fuera de ámbito. Usarlo es comportamiento indefinido y una primitiva de explotación favorita. Y los arreglos asignados con `new[]` deben liberarse con `delete[]` — emparejar mal las formas es comportamiento indefinido. La respuesta moderna a todo esto son los punteros inteligentes (ver la lección RAII), pero primero debes entender la mecánica cruda, porque toda abstracción se filtra eventualmente."
        ],
        "heading": "Pila, montón y las formas en que muere la memoria"
      },
      {
        "body": [
          "Usa una referencia cuando el objeto debe existir y solo necesitas usarlo: `void print(const Order& o)`. Usa un puntero crudo cuando «nada» es un valor válido y la función no posee el objeto: `Node* find(int key)` devuelve `nullptr` cuando falta la clave. Nunca uses un puntero crudo para poseer memoria en código moderno; ese es el trabajo de `std::unique_ptr` o `std::shared_ptr`.",
          "Para una vista de un rango contiguo, `std::span<int>` (C++20) lleva un puntero y una longitud juntos, para que la función conozca el tamaño y no se le pueda entregar uno mal emparejado. De forma similar `std::string_view` ve caracteres sin copiar. Las vistas no deben sobrevivir a los datos a los que apuntan, que es el mismo riesgo colgante que un puntero crudo."
        ],
        "heading": "Elegir entre referencias, punteros y punteros inteligentes"
      }
    ],
    "overview": [
      "Los punteros son el superpoder de C++ y su trampa más notoria: acceso directo a direcciones de memoria, sin red de seguridad. Entenderlos es entender cómo funciona realmente C++.",
      "Esta lección cubre qué son los punteros, los operadores de dirección y desreferencia, `nullptr`, la pila contra el montón, `new`/`delete`, y los modos de fallo clásicos: fugas, punteros colgantes y borrados de arreglos mal emparejados."
    ]
  },
  "cpp-raii": {
    "cheatSheet": [
      [
        "RAII",
        "Ata la vida útil del recurso al ámbito del objeto; el destructor lo libera automáticamente."
      ],
      [
        "unique_ptr",
        "Propiedad exclusiva; movible pero no copiable; libera automáticamente."
      ],
      [
        "shared_ptr",
        "Propiedad compartida por conteo de referencias; libera con cero propietarios."
      ],
      [
        "weak_ptr",
        "Observador no propietario de un shared_ptr; rompe ciclos de referencias."
      ],
      [
        "make_unique",
        "Creación segura ante excepciones; prefiérela al `new` crudo."
      ],
      [
        "Semántica de movimiento",
        "Transfiere recursos sin copiar; `std::move` elige el camino de movimiento."
      ],
      [
        "Regla de cinco",
        "Define o considera los cinco miembros especiales juntos al gestionar un recurso."
      ],
      [
        "Regla de cero",
        "Deja que los tipos miembro gestionen recursos; no definas miembros especiales tú mismo."
      ],
      [
        "Excepciones + RAII",
        "El desenrollado de la pila ejecuta destructores, así que los recursos se liberan incluso al lanzar."
      ]
    ],
    "examples": [
      {
        "code": "void append(const std::string& line) {\n    std::lock_guard<std::mutex> lock(m);   // desbloqueado cuando lock sale de ámbito\n    std::ofstream out(\"log.txt\", std::ios::app); // cerrado por el destructor\n    out << line << '\\n';\n    if (line.empty()) throw std::invalid_argument(\"empty\"); // igual desbloquea y cierra\n}",
        "explanation": "Los recursos atados a vidas útiles de objetos se liberan en cada camino de salida, incluidas las excepciones, sin código de limpieza que olvidar.",
        "title": "Descriptor de archivo y bloqueo RAII"
      }
    ],
    "further_reading": [
      {
        "title": "cppreference — RAII",
        "url": "https://en.cppreference.com/w/cpp/language/raii.html"
      },
      {
        "title": "cppreference — Destructores",
        "url": "https://en.cppreference.com/w/cpp/language/destructor.html"
      },
      {
        "title": "cppreference — Regla de tres/cinco/cero",
        "url": "https://en.cppreference.com/w/cpp/language/rule_of_three.html"
      }
    ],
    "learn": [
      {
        "body": [
          "La idea es desarmantemente simple: adquiere el recurso en el constructor, libéralo en el destructor. Como los destructores se ejecutan automáticamente cuando un objeto sale de ámbito — incluido durante el desenrollado de la pila cuando se propaga una excepción — los recursos se liberan en cada camino, sin limpieza manual que olvidar. Por eso RAII vence tan completamente al `new`/`delete` manual: el comportamiento correcto es el comportamiento por defecto.",
          "`std::unique_ptr` expresa propiedad exclusiva de un objeto del montón; no puede copiarse, solo moverse, y libera el objeto cuando muere. `std::shared_ptr` expresa propiedad compartida mediante conteo de referencias — copiar incrementa el conteo, destruir lo decrementa, y el objeto se libera cuando desaparece el último propietario. Dos `shared_ptr` apuntándose nunca liberarían, por eso existe `std::weak_ptr`: observa un `shared_ptr` sin poseer, rompiendo el ciclo.",
          "Prefiere siempre `std::make_unique<T>(...)` al `new` crudo: es seguro ante excepciones (sin fuga si la construcción lanza) y nunca escribes el tipo dos veces. Después de `auto p2 = std::move(p1);`, `p1` queda vacío — propiedad transferida, no duplicada."
        ],
        "heading": "La propiedad, expresada en tipos"
      },
      {
        "body": [
          "La semántica de movimiento transfiere recursos en lugar de copiarlos: `std::move` convierte a un rvalue para que se elija el constructor de movimiento (no el de copia). Mover un vector entrega su puntero de búfer en lugar de duplicar cada elemento — la diferencia entre O(1) y O(n).",
          "La regla de cinco dice: si defines cualquiera del destructor, constructor de copia, asignación por copia, constructor de movimiento o asignación por movimiento, considera los cinco — gestionar un recurso suele significar tratarlos como un conjunto. Pero la mejor regla es la regla de cero: diseña clases para no necesitar ninguno, dejando que miembros como punteros inteligentes y vectors gestionen recursos por ti. La función miembro especial más segura es la que nunca escribes."
        ],
        "heading": "Semántica de movimiento y las reglas"
      },
      {
        "body": [
          "RAII es lo que hace el código seguro ante excepciones. Si una función adquiere dos recursos a mano y la segunda adquisición lanza, el primero se fuga a menos que cada camino lo limpie. Con cada recurso poseído por un objeto, el desenrollado de la pila ejecuta los destructores automáticamente. Apunta a la garantía fuerte donde importa: una operación tiene éxito por completo o deja el objeto sin cambios, a menudo haciendo el trabajo en una copia e intercambiándola.",
          "Los punteros inteligentes pueden gestionar recursos distintos de la memoria mediante borradores personalizados: `std::unique_ptr<FILE, decltype(&fclose)> f(fopen(\"log.txt\", \"r\"), &fclose);` cierra el archivo cuando `f` sale de ámbito. Crea objetos compartidos con `std::make_shared` y únicos con `std::make_unique`, y rompe ciclos de referencias `shared_ptr` con `std::weak_ptr`."
        ],
        "heading": "Seguridad ante excepciones y borradores personalizados"
      }
    ],
    "overview": [
      "RAII — Resource Acquisition Is Initialization — es el modismo más importante en C++: ata la vida útil de un recurso al ámbito de un objeto, y el destructor lo libera automáticamente, incluso cuando vuelan las excepciones.",
      "Esta lección cubre el principio RAII, `unique_ptr` y `shared_ptr` (y por qué existe `weak_ptr`), `make_unique`, semántica de movimiento, la regla de cinco y la regla de cero."
    ]
  },
  "cpp-safety": {
    "cheatSheet": [
      [
        "Comportamiento indefinido (UB)",
        "Sin significado definido — el compilador puede hacer cualquier cosa; nunca dependas de él."
      ],
      [
        "Desbordamiento de búfer",
        "Escribir más allá de un arreglo; corrompe memoria y es un exploit clásico. C++ no comprueba límites de `[]`."
      ],
      [
        "std::vector / std::array",
        "Alternativas seguras a arreglos crudos; prefiere bucles for basados en rango."
      ],
      [
        ".at(i) contra [i]",
        "`.at()` lanza `std::out_of_range`; `[i]` es UB sin comprobar con un índice malo."
      ],
      [
        "-Wall -Wextra (-Werror)",
        "Habilita advertencias; trátalas como errores en CI."
      ],
      [
        "AddressSanitizer",
        "`-fsanitize=address`: encuentra uso después de liberar, desbordamientos, fugas en ejecución."
      ],
      [
        "Valgrind",
        "Detecta fugas y uso inválido de memoria sin recompilar."
      ],
      [
        "Uso después de liberar",
        "Acceder a memoria liberada — UB y explotable; prefiere punteros inteligentes."
      ],
      [
        "const T&",
        "Valor por defecto para parámetros grandes de solo lectura — evita una copia."
      ]
    ],
    "examples": [
      {
        "code": "$ g++ -std=c++20 -g -fsanitize=address,undefined bug.cpp -o bug && ./bug\n==1234==ERROR: AddressSanitizer: heap-buffer-overflow on address 0x602000000014\nWRITE of size 4 at 0x602000000014 thread T0\n    #0 0x401234 in main bug.cpp:7",
        "explanation": "AddressSanitizer y UBSan convierten la corrupción silenciosa de memoria en un archivo y línea exactos. Ejecuta pruebas con ellos en CI; prefiere std::vector::at, std::span y punteros inteligentes en el código.",
        "title": "Atrapar errores de memoria con sanitizadores"
      }
    ],
    "further_reading": [
      {
        "title": "C++ Core Guidelines — GitHub",
        "url": "https://github.com/isocpp/CppCoreGuidelines"
      },
      {
        "title": "cppreference — Comportamiento indefinido",
        "url": "https://en.cppreference.com/w/cpp/language/ub.html"
      },
      {
        "title": "AddressSanitizer — Documentación de Clang",
        "url": "https://clang.llvm.org/docs/AddressSanitizer.html"
      }
    ],
    "learn": [
      {
        "body": [
          "Comportamiento indefinido (UB) significa que el estándar C++ no asigna significado a tu código — el compilador puede hacer cualquier cosa, incluido parecer funcionar hoy y explotar después de un cambio sin relación. El acceso a arreglos fuera de límites, el desbordamiento de enteros con signo y el uso después de liberar son todos UB, no «una excepción» ni «un fallo con el que puedas contar». Tratar el UB como un simple error lo subestima: anula cada suposición sobre la que descansa tu programa.",
          "El UB más consecuente es el desbordamiento de búfer: escribir más allá de un arreglo corrompe la memoria adyacente, y C++ no hace comprobación de límites en arreglos crudos u `operator[]`. Los atacantes han convertido esto en décadas de exploits. Las defensas son sencillas — usa `std::vector` o `std::array` en lugar de arreglos crudos, recorre con bucles for basados en rango, y recurre a `.at(i)` en lugar de `[i]` cuando el índice es incierto: `.at()` lanza `std::out_of_range` en lugar de invocar UB.",
          "Un uso después de liberar — acceder a memoria a través de un puntero después de liberarla — es UB con el mismo potencial de explotación. Pon los punteros a nulo después de liberar, o mejor aún punteros inteligentes que hagan la pregunta irrelevante, son la salida. Y el hábito de mayor apalancamiento en C++ moderno: nunca escribas `new`/`delete` crudo cuando RAII y los punteros inteligentes bastarán."
        ],
        "heading": "Comportamiento indefinido: el contrato que no puedes romper"
      },
      {
        "body": [
          "El compilador es tu primera línea de defensa: compila con `-Wall -Wextra` para habilitar advertencias que atrapan errores probables, y considera `-Werror` en CI para que las advertencias no puedan ignorarse hasta producción. Las advertencias son los errores más baratos que corregirás jamás.",
          "Lo que las advertencias pierden, los sanitizadores lo atrapan en tiempo de ejecución. AddressSanitizer (`-fsanitize=address`) detecta uso después de liberar, desbordamientos de búfer y fugas durante las pruebas con una ralentización modesta — ejecuta tu suite de pruebas bajo él rutinariamente. Valgrind encuentra la misma clase de errores de memoria sin recompilación, al costo de una ejecución mucho más lenta. Entre advertencias estrictas, sanitizadores, RAII y acceso con límites comprobados, el C++ moderno es mucho más seguro que su reputación — pero cada capa es opcional, y el lenguaje nunca te obligará a usarlas."
        ],
        "heading": "La red de seguridad de las herramientas"
      },
      {
        "body": [
          "Muchos errores de seguridad de memoria desaparecen con unos pocos hábitos. Prefiere contenedores y vistas (`std::vector`, `std::array`, `std::span`, `std::string_view`) a arreglos crudos y aritmética de punteros; usa `.at()` donde un índice fuera de rango sea posible; posee memoria solo a través de punteros inteligentes; e inicializa cada variable. Las C++ Core Guidelines recopilan estas reglas, y clang-tidy comprueba muchas automáticamente.",
          "Trata la salida del compilador y las herramientas como parte de la compilación. Habilita advertencias y hazlas errores en CI, ejecuta pruebas bajo AddressSanitizer y UndefinedBehaviorSanitizer, haz fuzzing al código que analiza entradas no confiables y añade análisis estático. Opciones de endurecimiento como `-D_FORTIFY_SOURCE=3`, protectores de pila y el modo endurecido de la biblioteca estándar atrapan algunos errores restantes en tiempo de ejecución."
        ],
        "heading": "Escribir C++ más seguro en el día a día"
      }
    ],
    "overview": [
      "C++ no te da barandillas: el acceso fuera de límites, el uso después de liberar y el desbordamiento con signo no son errores que el lenguaje atrape — son comportamiento indefinido, lo que significa que el compilador puede hacer literalmente cualquier cosa.",
      "Esta lección cubre qué significa el comportamiento indefinido, por qué los desbordamientos de búfer son una catástrofe de seguridad, las alternativas seguras (`vector`, `.at()`) y las herramientas que atrapan lo que el compilador no puede: advertencias, sanitizadores y Valgrind."
    ]
  },
  "cpp-stl": {
    "cheatSheet": [
      [
        "std::vector",
        "Arreglo contiguo dinámico — el contenedor por defecto; favorable a la caché."
      ],
      [
        "push_back / emplace_back",
        "Añade a un vector; `size()` cuenta, `empty()` comprueba."
      ],
      [
        "std::map / std::set",
        "Claves únicas ordenadas (map: clave→valor; set: elementos)."
      ],
      [
        "std::unordered_map/set",
        "Basados en hash; O(1) en promedio, sin orden."
      ],
      [
        "std::string",
        "Cadena redimensionable gestionada — sin terminación nula manual."
      ],
      [
        "Iterador",
        "Apunta dentro de un contenedor; `begin()`/`end()` delimitan el rango."
      ],
      [
        "for (const auto& x : c)",
        "For basado en rango; `&` evita copias, `const` es solo lectura."
      ],
      [
        "std::sort / std::find",
        "Ordena un rango; `find` devuelve `end()` cuando está ausente — comprueba siempre."
      ],
      [
        "std::pair / std::tuple",
        "Agrupa dos (o N) valores juntos."
      ]
    ],
    "examples": [
      {
        "code": "std::vector<int> v{5, 3, 8, 1, 9, 2};\nstd::ranges::sort(v);                                // 1 2 3 5 8 9\nauto it = std::ranges::find(v, 8);                   // iterador a 8\nint evens = std::ranges::count_if(v, [](int x){ return x % 2 == 0; }); // 2\nv.erase(std::remove_if(v.begin(), v.end(), [](int x){ return x > 5; }), v.end());\n// v == 1 2 3 5",
        "explanation": "Los algoritmos estándar están probados y expresan la intención claramente. El modismo erase-remove (o std::erase_if de C++20) es cómo borras elementos coincidentes de un vector.",
        "title": "Algoritmos en lugar de bucles"
      }
    ],
    "further_reading": [
      {
        "title": "cppreference — Biblioteca de contenedores",
        "url": "https://en.cppreference.com/w/cpp/container.html"
      },
      {
        "title": "cppreference — Biblioteca de algoritmos",
        "url": "https://en.cppreference.com/w/cpp/algorithm.html"
      },
      {
        "title": "cppreference — Biblioteca de iteradores",
        "url": "https://en.cppreference.com/w/cpp/iterator.html"
      }
    ],
    "learn": [
      {
        "body": [
          "`std::vector` es un arreglo dinámico y contiguo — crece según sea necesario, y porque sus elementos están uno al lado del otro en memoria es favorable a la caché y rápido de recorrer. Es el contenedor por defecto: recurre a otra cosa solo cuando necesites su comportamiento específico. Añade elementos con `push_back` (o `emplace_back`), comprueba `size()` y `empty()`.",
          "`std::map` almacena pares clave→valor ordenados y únicos; `std::set` almacena elementos únicos ordenados. Sus primos basados en hash, `std::unordered_map` y `std::unordered_set`, intercambian orden por búsqueda O(1) en promedio. Y `std::string` es una cadena gestionada y redimensionable que posee su memoria — sin terminación nula manual, sin dimensionar búferes, nada de la ansiedad de las cadenas C.",
          "`std::pair` contiene dos valores juntos (una entrada de map expone `.first` y `.second`); `std::tuple` generaliza la idea a cualquier número de valores."
        ],
        "heading": "Contenedores: vector primero, el resto bajo demanda"
      },
      {
        "body": [
          "Un iterador es un objeto que apunta dentro de un contenedor y puede avanzarse para recorrerlo — una generalización de la idea de puntero. `begin()` y `end()` delimitan el rango, y `end()` es el centinela pasado el final: `std::find` devuelve `end()` cuando el valor está ausente, así que compara siempre contra él antes de usar el resultado.",
          "La forma moderna de recorrer es el bucle for basado en rango: `for (const auto& x : container)`. El `&` evita copiar cada elemento; `const` promete solo lectura. Para todo lo demás está `<algorithm>`: `std::sort(v.begin(), v.end())` ordena ascendente por defecto (pasa un comparador para orden personalizado), y docenas de hermanos — `find`, `count`, `transform`, `any_of` — convierten bucles crudos en intención con nombre."
        ],
        "heading": "Iteradores y algoritmos"
      },
      {
        "body": [
          "Empieza con `std::vector`: sus elementos están en memoria contigua, lo que hace el recorrido rápido y favorable a la caché. Usa `std::unordered_map` para búsquedas por clave en tiempo constante promedio, `std::map` cuando necesites claves en orden, `std::deque` para inserción barata en ambos extremos, y `std::array` para un tamaño fijo conocido en tiempo de compilación. `std::list` rara vez es la mejor elección a pesar de su inserción barata en el medio.",
          "Modificar un contenedor puede invalidar iteradores, punteros y referencias a él. Un `push_back` que hace crecer un vector reasigna su almacenamiento, así que cualquier puntero a un elemento queda colgante. Borrar dentro de un bucle debe usar el iterador que devuelve `erase`: `it = v.erase(it);`. Llamar `reserve()` cuando conoces el tamaño final evita reasignaciones repetidas."
        ],
        "heading": "Elegir un contenedor y vigilar la invalidación de iteradores"
      }
    ],
    "overview": [
      "La biblioteca de plantillas estándar es la parte de C++ que usarás cada día: contenedores que gestionan su propia memoria, iteradores que los recorren y algoritmos que operan sobre rangos.",
      "Esta lección cubre `std::vector` (tu contenedor por defecto), `std::map` y `std::set`, `std::string`, iteradores, bucles for basados en rango y el encabezado `<algorithm>` — `sort`, `find` y amigos."
    ]
  },
  "cpp-types": {
    "cheatSheet": [
      [
        "int / double / char / bool",
        "Números enteros, decimales, byte/carácter único, true/false."
      ],
      [
        "const",
        "Hace una variable de solo lectura; el compilador rechaza la reasignación."
      ],
      [
        "auto",
        "Deduce el tipo del inicializador — sigue con tipado estático."
      ],
      [
        "7 / 2 == 3",
        "La división entera trunca; usa `7.0 / 2` para 3.5."
      ],
      [
        "Desbordamiento con signo",
        "Comportamiento indefinido — nunca dependas de él."
      ],
      [
        "= contra ==",
        "Asignación contra comparación; `=` dentro de un `if` es un error clásico."
      ],
      [
        "'a' contra \"a\"",
        "Comillas simples: un char. Comillas dobles: cadena terminada en nulo."
      ],
      [
        "static_cast<T>(x)",
        "Conversión explícita en tiempo de compilación; prefiérela a las conversiones de estilo C."
      ]
    ],
    "examples": [
      {
        "code": "#include <cstdint>\n#include <limits>\nstd::int32_t big = std::numeric_limits<std::int32_t>::max(); // 2147483647\n// big + 1  -> comportamiento indefinido para tipos con signo\nstd::uint8_t b = 255; b += 1;   // da la vuelta a 0 (la vuelta sin signo está definida)\ndouble d = 3.99;\nint i = static_cast<int>(d);    // 3: trunca hacia cero, explícitamente",
        "explanation": "El desbordamiento con signo es comportamiento indefinido; la aritmética sin signo da la vuelta. Usa tipos de ancho fijo cuando el tamaño importe y static_cast para hacer visibles las conversiones.",
        "title": "Desbordamiento de enteros y conversión segura"
      }
    ],
    "further_reading": [
      {
        "title": "cppreference — Tipos fundamentales",
        "url": "https://en.cppreference.com/w/cpp/language/types.html"
      },
      {
        "title": "cppreference — Operadores aritméticos",
        "url": "https://en.cppreference.com/w/cpp/language/operator_arithmetic.html"
      },
      {
        "title": "cppreference — std::string",
        "url": "https://en.cppreference.com/w/cpp/string/basic_string.html"
      }
    ],
    "learn": [
      {
        "body": [
          "Los caballos de batalla son `int` para números enteros (comúnmente 4 bytes — `sizeof(int)` te dice el tamaño real en tu plataforma), `double` para decimales, `char` para un solo byte o carácter, y `bool` para `true`/`false`. Un literal de carácter usa comillas simples (`'a'`); un literal de cadena usa comillas dobles (`\"a\"`), que en realidad es un arreglo de caracteres terminado en nulo — una bestia completamente distinta.",
          "Marca todo lo que no debería cambiar como `const`: `const int x = 5;` hace que `x` sea de solo lectura, y el compilador rechazará cualquier reasignación accidental. `const` es un seguro barato — convierte errores de ejecución en errores de compilación, que siempre es el mejor intercambio.",
          "`auto` deduce un tipo del inicializador: `auto x = 3.0;` hace que `x` sea un `double`. La variable sigue teniendo tipado estático — `auto` solo te ahorra escribirlo. No hace que C++ tenga tipado dinámico; nada lo hace."
        ],
        "heading": "Los tipos fundamentales"
      },
      {
        "body": [
          "Dos trampas atrapan a todo principiante. Primero, `7 / 2` es `3`, no `3.5` — cuando ambos operandos son enteros, C++ hace división entera y trunca. Escribe `7.0 / 2` cuando quieras el resultado decimal. Segundo, `=` asigna mientras que `==` compara; escribir `if (x = 5)` asigna 5 y siempre es verdadero, un error clásico sobre el que los compiladores ahora advierten.",
          "El desbordamiento de enteros con signo es comportamiento indefinido en C++ — no «da la vuelta», no «lanza una excepción», sino literalmente cualquier cosa. (El desbordamiento sin signo sí da la vuelta, por definición.) Nunca escribas código que dependa de lo que hace el desbordamiento con signo.",
          "Para conversiones, prefiere `static_cast<double>(x)` al viejo estilo C `(double)x`. La conversión con nombre es explícita, buscable con grep y verificada en tiempo de compilación — un pequeño hábito que mantiene honestas las conversiones."
        ],
        "heading": "Operadores, división y las trampas"
      },
      {
        "body": [
          "C++ tiene varias formas de inicializar una variable, y la inicialización con llaves es el valor por defecto más seguro: `int count{0};` o `double rate{0.05};`. Las llaves rechazan conversiones que estrechan, así que `int n{3.7};` es un error de compilación en lugar de un truncamiento silencioso a 3. Una variable local sin inicializar como `int total;` contiene un valor indeterminado, y leerla es comportamiento indefinido, así que inicializa siempre.",
          "Mezclar tipos con signo y sin signo causa resultados sorprendentes: `-1 < 1u` es falso, porque `-1` se convierte en un enorme valor sin signo. Compara tamaños con `std::ssize()` o convierte deliberadamente, y activa `-Wsign-compare`. Usa `static_cast<int>(x)` cuando quieras una conversión para que sea visible en revisión; evita conversiones de estilo C como `(int)x`, que pueden realizar silenciosamente conversiones más peligrosas."
        ],
        "heading": "Inicialización y conversiones"
      }
    ],
    "overview": [
      "C++ tiene tipado estático: cada variable tiene un tipo fijo decidido en tiempo de compilación, lo que permite al compilador atrapar toda una clase de errores antes de que tu programa se ejecute.",
      "Esta lección cubre los tipos fundamentales (`int`, `double`, `char`, `bool`), la corrección `const`, la deducción de tipos con `auto`, las trampas de la división entera y las conversiones seguras con `static_cast`."
    ]
  }
};
