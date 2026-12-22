// Traducción es (español neutro, registro « tú ») del mazo C++
// cpp-basics (1 mazo, 10 tarjetas, 2 rompecabezas) — tramo de
// tarjetas del 2026-12-22, que acompaña la lección C++ traducida
// (1/9). FUENTE DE AUTORÍA ÚNICAMENTE: leída por
// scripts/export-content.mjs vía cardsI18n.js; nunca importar desde
// el código de la aplicación (las respuestas premium no deben
// entrar en el paquete público). Regla del UUID compartido: cada
// traducción cubre el UUID inglés de la misma tarjeta (el progreso
// se clavea por UUID), nunca un UUID nuevo ni un rev aumentado.
// Comandos, código y siglas quedan en inglés. Rangos de longitud de
// la respuesta correcta casi uniformes, dentro de la guarda
// 20–30 % del exportador. Título y resumen tomados del tramo
// catálogo.
// Authoring source only — exporter-read; shared-UUID overlays, see cardsI18n.js.
export default {
  "cpp-basics": {
    "cards": {
      "0ad1c8d6-2a30-4af7-8eed-1074ef0a3525": {
        "a": "Trae todos los nombres std al ámbito; puede causar colisiones de nombres en código más grande",
        "q": "¿Qué hace `using namespace std;`, y por qué tener cuidado?",
        "wrong": [
          "Importa los archivos de encabezado std automáticamente",
          "Desactiva la biblioteca std",
          "Es obligatorio para cout"
        ],
        "x": "Prefiere la calificación std:: en encabezados y proyectos reales."
      },
      "2ac40e4b-fc6a-4a41-bf17-41db43ac7f74": {
        "a": "Trae las declaraciones de flujo de entrada/salida estándar",
        "q": "¿Qué hace `#include <iostream>`?",
        "wrong": [
          "Ejecuta otro programa, en una configuración de producción convencional, como se configura comúnmente",
          "Importa un runtime",
          "Enlaza una biblioteca preconstruida al programa cuando empieza a ejecutarse"
        ],
        "x": "Necesario para std::cout y std::cin."
      },
      "65c11532-b42a-45d3-95c3-0b96474d5c7b": {
        "a": "g++ main.cpp -o app",
        "q": "Compila un solo archivo con g++ a un ejecutable llamado app:",
        "wrong": [
          "g++ run main.cpp (brevemente)",
          "gcc main.cpp (por regla general)",
          "g++ -c main.cpp -o app.exe únicamente"
        ],
        "x": "Añade -std=c++20 para elegir el estándar del lenguaje."
      },
      "6cb0b348-01e8-45c0-9e30-da10a3e5ff0a": {
        "a": "Compilado: el código fuente se traduce a código máquina antes de ejecutarse",
        "q": "¿C++ es compilado o interpretado?",
        "wrong": [
          "Interpretado una sentencia cada vez, en una configuración de producción convencional, en este entorno",
          "Ejecutado en una máquina virtual como Java, con bytecode traducido mientras se ejecuta",
          "Ambos, en tiempo de ejecución"
        ],
        "x": "Un compilador (p. ej. g++, clang++, MSVC) produce un ejecutable nativo."
      },
      "83e1e7b3-9d1c-40b6-af83-7dc84bbbbf41": {
        "a": "Preprocesar → compilar → enlazar",
        "q": "¿Cuáles son las tres etapas de construcción de un programa en C++?",
        "wrong": [
          "Analizar → ejecutar → gc (para este servicio)",
          "Compilar → interpretar → ejecutar",
          "Análisis léxico → bytecode → JIT (como se anotó)"
        ],
        "x": "El preprocesador expande los #includes/macros, el compilador hace archivos objeto, el enlazador los combina."
      },
      "8971f7cc-03e8-47ee-8af3-556c55f583b7": {
        "a": "El programa terminó con éxito, en operación cotidiana",
        "q": "¿Qué señala `return 0;` desde main?",
        "wrong": [
          "Falló",
          "Entra en bucle para siempre",
          "Nada; main no puede devolver"
        ],
        "x": "Un valor distinto de cero señala un error al sistema operativo."
      },
      "8e9f4455-f1c3-4313-8e06-d87f2c71f888": {
        "a": "La función main() (para el uso diario)",
        "q": "¿Cuál es el punto de entrada de un programa en C++?",
        "wrong": [
          "start()",
          "Main()",
          "El primer #include, que trae los encabezados que el programa necesita"
        ],
        "x": "La ejecución empieza en main; devolver 0 significa éxito."
      },
      "bc23cede-aa1a-40d7-9b39-570daaafd418": {
        "a": "El espacio de nombres de la biblioteca estándar, en esta aplicación",
        "q": "¿Qué es el `std` en `std::cout`?",
        "wrong": [
          "Una clase",
          "Una palabra clave",
          "El dispositivo de salida estándar"
        ],
        "x": "std:: califica nombres de la biblioteca estándar."
      },
      "dfe6fdec-6c56-42e7-97c9-12ecd01105ab": {
        "a": "Sí: las sentencias terminan con ;",
        "q": "¿C++ requiere punto y coma tras cada sentencia?",
        "wrong": [
          "No, los saltos de línea terminan las sentencias (en uso normal)",
          "Solo dentro de funciones (en esta configuración)",
          "Solo tras declaraciones (de esta forma)"
        ],
        "x": "Los puntos y coma que faltan son un error de compilación muy común."
      },
      "fe86047b-fd7b-45a7-8194-3103421261c3": {
        "a": "std::cout << \"text\"",
        "q": "¿Cómo imprimes en la consola?",
        "wrong": [
          "print(\"text\"), en línea con la práctica estándar",
          "System.out(\"text\"), en esta plataforma",
          "console.log(\"text\"), en general"
        ],
        "x": "<< es el operador de inserción de flujo; std::endl o \"\\n\" termina la línea."
      }
    },
    "puzzles": {
      "0d430e19-4e9b-4389-a06b-b605e6739e87": {
        "items": [
          "Preprocesar (#include, macros)",
          "Compilar a código objeto",
          "Enlazar objetos y bibliotecas",
          "Ejecutar el ejecutable"
        ],
        "prompt": "Pon el pipeline de construcción de C++ en orden, del código fuente al programa en ejecución.",
        "x": "El preprocesador expande includes y macros, el compilador produce archivos objeto, el enlazador los combina en un ejecutable y luego el sistema operativo lo ejecuta."
      },
      "4123705c-31eb-4a9f-8831-b1419eaccabb": {
        "prompt": "¿A qué se evalúa la expresión 7 / 2 en C++ cuando ambos operandos son int?",
        "x": "La división entera trunca hacia cero: 7 / 2 es 3. Usa 7.0 / 2 para obtener 3.5."
      }
    },
    "summary": "Qué es C++, cómo se construye un programa y «hello world».",
    "title": "Fundamentos y modelo de compilación"
  }
};
