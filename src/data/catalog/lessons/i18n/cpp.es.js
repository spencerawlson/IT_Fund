// Traducción es (español neutro, registro « tú ») de las lecciones
// C++ Programming (1/9: cpp-basics en orden de lecciones, añadida el
// 2026-12-22; cpp-types … cpp-safety quedan) — fuente de autoría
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
  }
};
