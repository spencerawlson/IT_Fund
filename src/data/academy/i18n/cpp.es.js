// Traducción es (español neutro, registro « tú ») de los mazos C++
// (9 mazos, 90 tarjetas, 3 rompecabezas) — tramos de tarjetas del
// 2026-12-22, que acompañan las lecciones C++ traducidas
// (9/9). FUENTE DE AUTORÍA ÚNICAMENTE: leída por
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
  },
  "cpp-control-functions": {
    "cards": {
      "16a3e4dd-fe82-4618-99e0-028f4c8c069d": {
        "a": "La función recibe una copia; los cambios no afectan al llamador",
        "q": "¿Qué es el paso por valor?",
        "wrong": [
          "La función edita el original, así que cada cambio aparece en el llamador",
          "Pasa un puntero, en un entorno de producción típico, en este contexto",
          "Pasa una referencia, en condiciones de producción típicas, por regla general"
        ],
        "x": "Bien para tipos pequeños; copia objetos más grandes."
      },
      "26041921-903b-4871-8d61-17ef7dd244e2": {
        "a": "Sale inmediatamente del bucle más interno",
        "q": "¿Qué hace `break;` en un bucle?",
        "wrong": [
          "Salta una iteración, volviendo a probar la condición del bucle otra vez",
          "Sale de la función (en práctica estándar corriente)",
          "Reinicia el bucle desde la primera iteración otra vez"
        ],
        "x": "continue salta en cambio a la siguiente iteración."
      },
      "7bb24ffe-51d1-441d-8b17-30b929b59498": {
        "a": "Toma el parámetro por referencia: void f(int& x)",
        "q": "¿Cómo permites que una función modifique la variable del llamador?",
        "wrong": [
          "Pásala por valor para que la función trabaje en la copia del llamador",
          "Declara el parámetro const para que los cambios se escriban de vuelta",
          "Devuelve void para que el compilador escriba el resultado en el argumento"
        ],
        "x": "O por puntero: void f(int* x)."
      },
      "81124bb9-3d7d-427f-9885-d0f1a5f0a567": {
        "a": "Para evitar copiarlo mientras prometes no modificarlo",
        "q": "¿Por qué pasar un objeto grande como `const T&`?",
        "wrong": [
          "Para copiarlo más rápido",
          "Para permitir modificación, en condiciones de producción típicas, para la mayoría de cargas",
          "Es requerido para todos los parámetros, ya que las funciones no pueden tomar valores simples"
        ],
        "x": "El paso por referencia constante es el valor por defecto para parámetros grandes de solo lectura."
      },
      "be32272c-9bde-4885-9a78-87feb5cf979d": {
        "a": "La función no devuelve ningún valor",
        "q": "¿Qué significa un tipo de retorno de función `void`?",
        "wrong": [
          "Devuelve null, un valor vacío especial que el llamador puede probar",
          "Devuelve 0 (para esta aplicación)",
          "Nunca termina (para este despliegue)"
        ],
        "x": "La llamas por sus efectos secundarios."
      },
      "c508c4dd-c1ba-4cbb-bd37-b216d5c1ecf8": {
        "a": "Un valor entero/de enumeración, emparejado exactamente",
        "q": "¿Qué compara `switch` contra cada `case`?",
        "wrong": [
          "Cualquier tipo incluidas cadenas, emparejado por las etiquetas de caso en orden",
          "Rangos de punto flotante (en un entorno típico de producción)",
          "Solo condiciones booleanas (para esta configuración concreta)"
        ],
        "x": "Recuerda break; o los casos caen en cascada."
      },
      "e1448e6b-7c27-449e-aa89-a602bf61dae7": {
        "a": "Múltiples funciones con el mismo nombre pero listas de parámetros distintas",
        "q": "¿Qué es la sobrecarga de funciones?",
        "wrong": [
          "Llamar una función dos veces, en las condiciones descritas aquí, en operación rutinaria",
          "Sobrescribir una función virtual, para que una clase derivada reemplace la versión base",
          "Una llamada recursiva"
        ],
        "x": "El compilador elige la mejor coincidencia según los argumentos."
      },
      "e471692d-b7f7-4f37-a227-7c50bf9de925": {
        "a": "Antes de su primer uso — mediante una definición o una declaración anticipada (prototipo), en este caso",
        "q": "¿Dónde debe declararse una función antes de llamarla?",
        "wrong": [
          "Solo después de main, que el compilador lee primero",
          "En cualquier parte, el orden es irrelevante",
          "Solo dentro de main"
        ],
        "x": "Los encabezados proporcionan declaraciones para que los llamadores puedan verlas."
      },
      "fcfd0f86-45cb-4877-892a-1791549d32d3": {
        "a": "do { ... } while (cond);",
        "q": "¿Qué bucle ejecuta su cuerpo al menos una vez?",
        "wrong": [
          "while",
          "for",
          "for-each"
        ],
        "x": "La condición se comprueba después del cuerpo."
      },
      "feeb434d-67ed-4000-be53-848ffc8a9b52": {
        "a": "Un valor de parámetro usado cuando el llamador lo omite",
        "q": "¿Qué es un argumento por defecto?",
        "wrong": [
          "Una variable global que la función lee cuando no se da argumento",
          "El valor que una función devuelve cuando no tiene sentencia de retorno",
          "Un argumento que el llamador siempre debe suministrar, como tal"
        ],
        "x": "Por ej. int f(int x, int y = 0)."
      }
    },
    "summary": "if/switch, bucles y definición de funciones.",
    "title": "Flujo de control y funciones"
  },
  "cpp-modern-templates": {
    "cards": {
      "0dd11d9d-f3ab-422c-81f3-124b43cf0846": {
        "a": "Capturar todas las variables externas usadas por referencia",
        "q": "¿Qué significa la captura lambda `[&]`?",
        "wrong": [
          "No capturar nada",
          "Capturar por valor, copiando cada variable usada en la lambda",
          "Capturar solo this (en condiciones normales de operación)"
        ],
        "x": "[=] captura por valor; cuidado con referencias colgantes con [&]."
      },
      "2f3cabbc-e73c-46fe-894e-48d3f5fd2e7d": {
        "a": "Almacenamiento contiguo: favorable a la caché, acceso por índice y recorrido rápidos, en resumen",
        "q": "¿Cuál es la ventaja de `std::vector` que lo hace el contenedor por defecto?",
        "wrong": [
          "Inserción O(1) en cualquier parte del contenedor",
          "Nunca reasigna",
          "Es seguro para hilos por defecto"
        ],
        "x": "Recurre a list/map solo cuando necesites su comportamiento específico."
      },
      "4944ed54-cd21-4b69-b079-0776b6623f92": {
        "a": "El encabezado declara la interfaz; el .cpp la define, para que los llamadores compilen contra la declaración",
        "q": "¿Por qué dividir una clase en un encabezado (.h/.hpp) y una fuente (.cpp)?",
        "wrong": [
          "Para ejecución más rápida, porque los encabezados se compilan una vez",
          "Es requerido para main",
          "Para ocultarla del enlazador"
        ],
        "x": "Las plantillas son la excepción — suelen quedarse solo en encabezados."
      },
      "5490b434-8ffb-4039-8af6-10e9ae2da9e8": {
        "a": "Un plano que genera código para muchos tipos desde una definición, en un entorno típico",
        "q": "¿Qué es una plantilla?",
        "wrong": [
          "Un genérico de tiempo de ejecución (borrado de tipos)",
          "Una macro de preprocesador que pega código antes de compilar",
          "Una clase base"
        ],
        "x": "Por ej. template<typename T> T max(T a, T b)."
      },
      "6f47f61a-351c-467c-bf8b-65100e5aec18": {
        "a": "Un objeto función anónimo en línea, por ej. [](int x){ return x*2; }",
        "q": "¿Qué es una lambda?",
        "wrong": [
          "Una plantilla",
          "Una macro",
          "Solo un puntero a una función, que almacena la dirección de una función con nombre en otra parte"
        ],
        "x": "La lista de captura [ ] puede agarrar variables circundantes."
      },
      "7d3c2d96-1908-4a55-9d31-6348a0f38b16": {
        "a": "En tiempo de compilación, una vez por conjunto de tipos realmente usados",
        "q": "¿Cuándo se instancia una plantilla?",
        "wrong": [
          "En tiempo de ejecución en la primera llamada, cuando el programa encuentra un nuevo tipo",
          "Nunca; se interpreta (en condiciones normales de operación del programa siempre)",
          "Solo en tiempo de enlace"
        ],
        "x": "Por eso las plantillas viven sobre todo en encabezados."
      },
      "839f1d85-8a92-4380-a230-37e50b708663": {
        "a": "Agrupar nombres relacionados para evitar colisiones",
        "q": "¿Para qué es un espacio de nombres?",
        "wrong": [
          "Aislamiento de memoria",
          "Una clase con solo estáticos, agrupando funciones ayudantes bajo un nombre",
          "Un hilo separado (como se configura comúnmente en producción)"
        ],
        "x": "Accede con ns::name; std es el estándar."
      },
      "919ec7ca-10e2-4d68-ac17-5a64b161d00d": {
        "a": "Un valor que puede o no estar presente",
        "q": "¿Qué representa `std::optional<T>`?",
        "wrong": [
          "Un puntero, que puede apuntar a cualquier objeto del montón",
          "Un par",
          "Un valor siempre presente, garantizado por el tipo en todo momento"
        ],
        "x": "Una alternativa segura en tipos a un centinela o un puntero nulo."
      },
      "a067334a-abc8-424f-b915-4695168efaed": {
        "a": "Que un valor/función se evalúe en tiempo de compilación cuando sea posible, en esencia",
        "q": "¿Qué solicita `constexpr`?",
        "wrong": [
          "Solo constancia en tiempo de ejecución, fija una vez que el programa empieza y nunca cambia",
          "Un puntero const",
          "Un parámetro de plantilla, en una configuración de producción convencional, en condiciones estándar"
        ],
        "x": "Habilita constantes y computación en tiempo de compilación."
      },
      "b002e3de-6f3a-4439-ab86-121f848d8642": {
        "a": "Es un verdadero tipo de puntero nulo, así que la resolución de sobrecarga no es ambigua",
        "q": "¿Qué mejora `nullptr` sobre `NULL`/0?",
        "wrong": [
          "Es más rápido",
          "Funciona en referencias, en un entorno de producción típico, en condiciones estándar",
          "Nada; son idénticos, y el compilador los trata exactamente igual"
        ],
        "x": "NULL es solo 0 y puede elegir la sobrecarga int equivocada."
      }
    },
    "summary": "Genéricos, lambdas y características de C++11/17/20.",
    "title": "Plantillas y C++ moderno"
  },
  "cpp-oop": {
    "cards": {
      "1664d123-f033-42ee-821a-0f03853ff4e6": {
        "a": "Una función sin cuerpo base; hace la clase abstracta (no instanciable)",
        "q": "¿Qué es una función virtual pura (`= 0`), y qué hace de la clase?",
        "wrong": [
          "Una función estática llamable sin objeto",
          "Un constructor",
          "Un ayudante privado"
        ],
        "x": "Las clases derivadas deben sobrescribirla."
      },
      "3527ebf0-7bd3-44bc-997d-d9e6c8cb49e0": {
        "a": "ClassName() : member(value) { } — inicializa miembros antes de que se ejecute el cuerpo",
        "q": "¿Qué es una lista de inicialización en un constructor?",
        "wrong": [
          "Una lista de argumentos por defecto para el constructor",
          "Un literal de arreglo",
          "El cuerpo del destructor"
        ],
        "x": "Más eficiente que asignar en el cuerpo; requerida para miembros const/referencia."
      },
      "3cdaced7-2cb1-401e-bc3d-f3baee2083bb": {
        "a": "Limpieza cuando un objeto se destruye (liberar recursos, cerrar descriptores)",
        "q": "¿Para qué es un destructor?",
        "wrong": [
          "Crear el objeto",
          "Copiar el objeto, duplicando cada uno de sus miembros en una instancia completamente nueva",
          "Comparar objetos"
        ],
        "x": "Llamado ~ClassName(); se ejecuta automáticamente al final de la vida útil."
      },
      "3ecaa116-4afd-4605-9534-c06c48e1b7eb": {
        "a": "Una función miembro especial que inicializa un objeto cuando se crea",
        "q": "¿Qué es un constructor?",
        "wrong": [
          "Una función que libera memoria, soltando recursos cuando un objeto se destruye",
          "El destructor",
          "Un método estático"
        ],
        "x": "Tiene el nombre de la clase y sin tipo de retorno."
      },
      "5a3b1e23-6cc6-454b-8abc-3c48d06e0c19": {
        "a": "Llamar una función virtual a través de un puntero/referencia base despacha a la sobrescritura derivada",
        "q": "¿Qué es el polimorfismo en tiempo de ejecución en C++?",
        "wrong": [
          "Sobrecarga de funciones, donde el compilador elige una función por sus argumentos",
          "Plantillas",
          "Solo tiempo de compilación"
        ],
        "x": "Habilitado por la tabla virtual (vtable)."
      },
      "7f99a889-6868-4bce-b8ea-630dbcbdc6f6": {
        "a": "El acceso a miembros: private es solo la clase, protected añade clases derivadas, public está abierto",
        "q": "¿Qué controla `public`/`private`/`protected`?",
        "wrong": [
          "La disposición de memoria, cómo el compilador ordena, rellena y alinea los campos de cada objeto en memoria",
          "La seguridad de hilos",
          "El orden de compilación"
        ],
        "x": "La encapsulación oculta internos tras una interfaz pública."
      },
      "8fe56bdf-3e5d-4d0f-94e8-a33eb357b701": {
        "a": "Un puntero al objeto actual",
        "q": "¿A qué se refiere `this` dentro de una función miembro?",
        "wrong": [
          "La clase base (para esta red)",
          "La propia clase (estática), compartida por cada objeto de esa clase",
          "El valor de retorno (en despliegues típicos)"
        ],
        "x": "Usa this->member para desambiguar de parámetros."
      },
      "da238619-8a75-41ce-a756-7864f69a3e69": {
        "a": "Los miembros de class son privados por defecto; los de struct son públicos",
        "q": "Acceso a miembros por defecto: ¿class contra struct?",
        "wrong": [
          "Ambos privados",
          "Ambos públicos",
          "class es público, struct es privado"
        ],
        "x": "En lo demás son iguales en C++."
      },
      "f8732f67-350d-437d-97f0-7afff21048fc": {
        "a": "Para que borrar un objeto derivado vía un puntero base ejecute el destructor derivado",
        "q": "¿Por qué dar a una clase base polimórfica un destructor virtual?",
        "wrong": [
          "Para hacerla abstracta, para que la propia clase base nunca pueda instanciarse directamente",
          "Para llamadas más rápidas",
          "Nunca es necesario, en las condiciones descritas aquí, en estas condiciones concretas siempre"
        ],
        "x": "Sin él, eso es comportamiento indefinido / una fuga."
      },
      "fc0963e0-3394-428d-9e73-ab605df38dde": {
        "a": "Declararla `virtual` en la clase base",
        "q": "¿Qué hace una función sobrescribible por una clase derivada?",
        "wrong": [
          "static, para que la llamada se resuelva una vez en tiempo de compilación",
          "const",
          "inline"
        ],
        "x": "Las llamadas entonces despachan al tipo real del objeto en tiempo de ejecución."
      }
    },
    "summary": "Encapsulación, constructores, herencia y polimorfismo.",
    "title": "Clases y POO"
  },
  "cpp-pointers": {
    "cards": {
      "0fbe7372-a06b-4f34-ba18-066299ec2418": {
        "a": "Un puntero a memoria del montón que TÚ debes delete",
        "q": "¿Qué devuelve `new` y quién lo libera?",
        "wrong": [
          "Memoria de pila, liberada automáticamente en cuanto termina el ámbito envolvente",
          "Una referencia, nunca liberada (en esta arquitectura)",
          "Una copia del objeto (en la mayoría de despliegues reales)"
        ],
        "x": "Cada new necesita un delete coincidente (o usa punteros inteligentes)."
      },
      "1a0d40c4-e6b5-4e2f-a786-0e56d527d6e0": {
        "a": "La dirección de x (el operador «dirección de»)",
        "q": "¿Qué te da `&x`?",
        "wrong": [
          "El valor de x",
          "Una referencia a x, un alias que el compilador enlaza a la variable original",
          "Una desreferencia"
        ],
        "x": "Asígnasela a un puntero: int* p = &x;."
      },
      "5b4c47e7-1063-4504-ab7b-93305f183f8b": {
        "a": "Memoria del montón que nunca se libera, así que se pierde, en esta plataforma",
        "q": "¿Qué es una fuga de memoria?",
        "wrong": [
          "Un puntero nulo",
          "Un desbordamiento de pila, donde las llamadas anidadas agotan la pila de llamadas disponible",
          "Una doble liberación"
        ],
        "x": "Causada por un delete faltante o un puntero perdido."
      },
      "6cb28f96-112c-46c1-9bc3-cfc09a13fbe7": {
        "a": "Desreferencia p: accede al objeto al que apunta, en general",
        "q": "¿Qué hace `*p` cuando p es un puntero?",
        "wrong": [
          "Toma la dirección de p, devolviendo un puntero al propio puntero",
          "Multiplica p",
          "Declara un puntero, en condiciones de producción típicas, sobre esta base"
        ],
        "x": "*p a la izquierda asigna a través del puntero."
      },
      "793b2d7f-6027-4a76-a37e-1f387e281d25": {
        "a": "En la pila — liberadas automáticamente cuando termina el ámbito",
        "q": "¿Dónde viven las variables locales (automáticas)?",
        "wrong": [
          "En el montón",
          "En almacenamiento estático, mantenido vivo durante toda la ejecución del programa",
          "Solo en registros"
        ],
        "x": "La memoria del montón (new) debe liberarse manualmente."
      },
      "d9529824-5192-4437-8756-e196fd42e625": {
        "a": "delete[] (la forma de arreglo)",
        "q": "Empareja `new[]` con qué delete?",
        "wrong": [
          "delete",
          "free",
          "Nada; se libera automáticamente"
        ],
        "x": "Emparejar mal new/delete[] es comportamiento indefinido."
      },
      "dc4057cd-d6c8-48d0-b549-e662b51ae45e": {
        "a": "Un puntero a memoria que ya fue liberada o salió de ámbito",
        "q": "¿Qué es un puntero colgante?",
        "wrong": [
          "Un puntero nulo",
          "Un puntero a la pila, válido solo mientras su función propietaria sigue ejecutándose",
          "Una referencia sin inicializar, en condiciones de producción típicas, por este medio"
        ],
        "x": "Usarlo es comportamiento indefinido."
      },
      "e4cfef47-f019-4ae9-9ff5-4370ebf7b332": {
        "a": "nullptr",
        "q": "¿A qué debería ponerse un puntero sin inicializar o que «no apunta a nada»?",
        "wrong": [
          "0.0, el valor de punto flotante cero",
          "Cadena NULL",
          "void, el tipo que no contiene ningún valor"
        ],
        "x": "Desreferenciar nullptr (o un puntero salvaje) es comportamiento indefinido."
      },
      "ec52b5c2-ccb5-443e-aee5-35d07149071c": {
        "a": "Una referencia es un alias que debe enlazarse al crearse y no puede reasignarse ni ser nula",
        "q": "¿Cómo difieren punteros y referencias?",
        "wrong": [
          "Un puntero es un alias que debe enlazarse al crearse; una referencia puede ser nula y reapuntar",
          "Las referencias pueden ser nulas, como parte de la práctica operativa estándar, como se despliega habitualmente",
          "Los punteros no pueden reasignarse, como parte de la práctica operativa estándar, para uso diario"
        ],
        "x": "Los punteros pueden ser nulos y reapuntar."
      },
      "ef6ba529-03e0-4350-a5e4-bb9b9e9c450a": {
        "a": "Una variable que almacena la dirección de memoria de otro objeto",
        "q": "¿Qué es un puntero?",
        "wrong": [
          "Una copia de un valor",
          "Una referencia que no puede ser nula, enlazada una vez a su objeto al crearse",
          "Un tipo de bucle"
        ],
        "x": "Desreferéncialo con * para leer/escribir el objeto apuntado."
      }
    },
    "summary": "Direcciones, pila/montón y asignación manual.",
    "title": "Punteros, referencias y memoria"
  },
  "cpp-raii": {
    "cards": {
      "18d7cc92-01a3-4368-a565-b768b04bf6b5": {
        "a": "Diseña clases para no necesitar ningún miembro especial — deja que los miembros (por ej. punteros inteligentes) gestionen recursos",
        "q": "¿Qué es la «regla de cero»?",
        "wrong": [
          "Nunca escribas constructores; depende en cambio de la inicialización a cero de cada miembro",
          "Inicializa todo a cero",
          "No se permiten constructores"
        ],
        "x": "El valor por defecto más simple y seguro en C++ moderno."
      },
      "1b4766cd-45d7-4796-95f9-e8aba0b76cf0": {
        "a": "Si defines cualquiera del destructor, constructor de copia/movimiento o asignación por copia/movimiento, considera los cinco, bajo los supuestos habituales",
        "q": "¿Qué es la «regla de cinco»?",
        "wrong": [
          "Mantén cada clase en como máximo cinco funciones miembro por legibilidad",
          "Cinco parámetros máximo",
          "Cinco niveles de herencia"
        ],
        "x": "Gestionar un recurso suele significar definirlos o borrarlos juntos."
      },
      "33741c1e-7c2e-49c8-8623-19188588ce04": {
        "a": "Propiedad exclusiva de un objeto del montón; lo libera automáticamente",
        "q": "¿Qué expresa `std::unique_ptr`?",
        "wrong": [
          "Propiedad compartida",
          "Un alias de puntero crudo, otro nombre para la misma dirección del montón sin limpieza",
          "Un conteo de referencias"
        ],
        "x": "No puede copiarse, solo moverse."
      },
      "5a0a7030-f3e4-4c76-bf49-c87658820947": {
        "a": "Es seguro ante excepciones y nunca se fuga si la construcción lanza",
        "q": "Prefiere `std::make_unique<T>(...)` a `new` porque…",
        "wrong": [
          "Es más rápido de escribir solamente, ahorrando unas pulsaciones sobre la expresión new",
          "new es sintaxis obsoleta, en un entorno de producción típico, en este caso",
          "Asigna en la pila, en una configuración de producción convencional, para este caso"
        ],
        "x": "También evita escribir el tipo dos veces."
      },
      "639b6d93-fcd5-4054-835e-e1cdb8c80c1a": {
        "a": "El desenrollado de la pila ejecuta destructores, así que los recursos se liberan incluso cuando se propaga una excepción",
        "q": "¿Cómo interactúa RAII con las excepciones?",
        "wrong": [
          "Las excepciones saltan destructores, pasando directo al manejador y dejando recursos para limpiar a mano",
          "RAII desactiva las excepciones",
          "No están relacionados"
        ],
        "x": "Por eso RAII vence a la limpieza manual."
      },
      "6cb3b600-daf2-4398-81ab-24838efafc56": {
        "a": "Rompe ciclos de referencias observando un shared_ptr sin poseerlo",
        "q": "¿Qué problema resuelve `std::weak_ptr`?",
        "wrong": [
          "Seguridad de hilos",
          "Asignación más rápida, reduciendo el costo de crear cada nuevo objeto propietario compartido",
          "Comprobación de nulo"
        ],
        "x": "Dos shared_ptrs apuntándose nunca liberarían."
      },
      "7dcf6466-ceec-4f3e-a0fa-a836e12df2f8": {
        "a": "Transferir recursos de un objeto a otro sin copiar",
        "q": "¿Para qué es la semántica de movimiento?",
        "wrong": [
          "Copiar objetos más rápido, duplicando sus búferes con una rutina más rápida",
          "Mover archivos en disco, en condiciones de producción típicas, en una configuración típica",
          "Migración de hilos"
        ],
        "x": "std::move convierte a un rvalue para que se elija el constructor de movimiento."
      },
      "9911a912-38d7-45ca-823b-b22ac8770a8d": {
        "a": "Propiedad compartida por conteo de referencias; libera cuando muere el último propietario",
        "q": "¿Qué hace `std::shared_ptr`?",
        "wrong": [
          "Propiedad exclusiva, en condiciones de producción típicas, por regla general siempre en todo caso",
          "Solo una referencia débil, observando el objeto sin poseerlo ni liberarlo nunca jamás en absoluto",
          "Asignación en la pila"
        ],
        "x": "Copiar incrementa el conteo; destruir lo decrementa."
      },
      "b9a861e7-fc3d-4a54-afd0-82a336e3dc80": {
        "a": "Vacío (nulo) — la propiedad se movió a p2",
        "q": "Después de `auto p2 = std::move(p1);` en un unique_ptr, ¿qué es p1?",
        "wrong": [
          "Una copia de p2 (para la mayoría de cargas de producción)",
          "Un puntero colgante, todavía apuntando a la memoria que p2 ahora posee",
          "Sin cambios"
        ],
        "x": "El unique_ptr movido queda en un estado válido y nulo."
      },
      "fa12a5c2-8fa8-4576-89e1-a1f07659cdd2": {
        "a": "Resource Acquisition Is Initialization: ata la vida útil de un recurso al ámbito de un objeto",
        "q": "¿Qué es RAII?",
        "wrong": [
          "Un recolector de basura que libera objetos una vez que no quedan referencias",
          "Un patrón de diseño para hilos",
          "free() manual en todas partes"
        ],
        "x": "El destructor libera el recurso automáticamente — el modismo de memoria central de C++."
      }
    },
    "summary": "Gestión determinista de recursos y semántica de movimiento.",
    "title": "RAII y punteros inteligentes"
  },
  "cpp-safety": {
    "cards": {
      "00b03d06-ba03-4fa0-9836-07c6d765ffa2": {
        "a": "Usa RAII y punteros inteligentes en lugar de new/delete crudo, en términos simples",
        "q": "¿Mejor forma de prevenir fugas en C++ moderno?",
        "wrong": [
          "Llama delete dos veces",
          "Evita el montón por completo, en condiciones de producción típicas, en este caso",
          "Depende del sistema operativo al salir, dejando que la limpieza del proceso recupere memoria fugada"
        ],
        "x": "Deja que la propiedad sea explícita y automática."
      },
      "241f3071-929f-4b20-8ea1-0a9273b1d388": {
        "a": "Acceder a memoria a través de un puntero después de liberarla — comportamiento indefinido y explotable, en la mayoría de entornos",
        "q": "¿Qué es un «uso después de liberar»?",
        "wrong": [
          "Liberar la misma memoria dos veces, lo que corrompe el asignador",
          "Una fuga de memoria, donde la memoria asignada nunca se libera",
          "Un desbordamiento de pila causado por recursión que nunca termina"
        ],
        "x": "Pon el puntero a nulo o usa punteros inteligentes para evitarlo."
      },
      "57400cdf-ed77-4714-8051-885e600224a6": {
        "a": "Usa std::vector/std::array y for basado en rango o .at()",
        "q": "¿Cómo evitas la mayoría de errores de límites de arreglos crudos?",
        "wrong": [
          "Usa arreglos más largos",
          "Desactiva advertencias",
          "Usa punteros en todas partes, indexando arreglos crudos directamente sin comprobaciones"
        ],
        "x": ".at() lanza std::out_of_range en lugar de UB."
      },
      "7d88db55-c891-463c-bde4-006f3015a155": {
        "a": "Escribir más allá de un arreglo corrompe memoria y es una vulnerabilidad de seguridad clásica",
        "q": "¿Por qué es peligroso un desbordamiento de búfer en C++?",
        "wrong": [
          "Lanza automáticamente, en condiciones de producción típicas, en operación cotidiana",
          "Solo ralentiza el programa, añadiendo comprobaciones de límites que el hardware debe ejecutar cada vez",
          "El sistema operativo siempre lo atrapa, en las condiciones descritas aquí, para esta aplicación"
        ],
        "x": "C++ no hace comprobación de límites en arreglos crudos/[]; el programador debe hacerlo."
      },
      "ac77f6d5-3c77-4d58-be77-6faf7a4a18f2": {
        "a": "Para habilitar advertencias que atrapan errores probables antes de enviar",
        "q": "¿Por qué compilar con `-Wall -Wextra`?",
        "wrong": [
          "Para optimizar el binario, como se configura comúnmente en producción, en este despliegue",
          "Para hacerlo más pequeño, como se configura comúnmente en producción, para este propósito",
          "Son requeridas para enlazar, o la compilación se detiene antes de producir un binario"
        ],
        "x": "Trata las advertencias como errores (-Werror) en CI."
      },
      "bdbc5154-9a1d-4cec-a5a3-6cf4fbdb92ad": {
        "a": "Fugas de memoria y uso inválido de memoria en tiempo de ejecución",
        "q": "¿Qué ayuda a encontrar Valgrind?",
        "wrong": [
          "Errores de compilación",
          "Problemas de estilo de código, señalando problemas de nombres y formato en la fuente",
          "Errores de red"
        ],
        "x": "Complementa punteros inteligentes y sanitizadores."
      },
      "d74a4167-b435-4816-a36b-7ac29ff9a510": {
        "a": "Código al que el estándar no da significado — el compilador puede hacer cualquier cosa",
        "q": "¿Qué es el «comportamiento indefinido» (UB)?",
        "wrong": [
          "Una excepción de tiempo de ejecución que el programa puede atrapar",
          "Un error de compilación",
          "Definido por la implementación pero seguro"
        ],
        "x": "Ejemplos: acceso fuera de límites, desbordamiento con signo, uso después de liberar."
      },
      "f31a8caf-2dea-42ad-b0cb-d74d0a3dbe3b": {
        "a": "Por referencia constante (const T&) para evitar una copia, en la mayoría de entornos",
        "q": "¿Forma por defecto de pasar un objeto grande de solo lectura a una función?",
        "wrong": [
          "Por valor",
          "Por puntero crudo",
          "Por referencia no constante, dejando que la función cambie el objeto del llamador"
        ],
        "x": "Pasa por valor solo para tipos pequeños/baratos de copiar o cuando necesites una copia."
      },
      "f37754d1-762d-412b-a7e3-c676ee77e5e7": {
        "a": "Errores de memoria en tiempo de ejecución: uso después de liberar, desbordamientos de búfer, fugas",
        "q": "¿Qué detecta AddressSanitizer (ASan)?",
        "wrong": [
          "Errores de sintaxis",
          "Funciones lentas",
          "Solo orden de hilos, reportando carreras entre hilos que comparten los mismos datos"
        ],
        "x": "Compila con -fsanitize=address durante las pruebas."
      },
      "fce7cf3c-19dd-4530-ad14-c5faf43626aa": {
        "a": "Comprueba límites y lanza std::out_of_range con un índice malo",
        "q": "¿Qué hace `.at(i)` que `[i]` no hace en un vector?",
        "wrong": [
          "Nada distinto, ya que ambas formas leen el mismo elemento de la misma manera",
          "Devuelve una copia",
          "Redimensiona el vector, como se configura comúnmente en producción, en el caso presente"
        ],
        "x": "[i] es más rápido pero UB si está fuera de rango."
      }
    },
    "summary": "Comportamiento indefinido, seguridad de memoria y herramientas.",
    "title": "Seguridad, UB y rendimiento"
  },
  "cpp-stl": {
    "cards": {
      "0207a896-3f5c-40f3-a9ea-9503cdb6ad1f": {
        "a": "Contener dos valores juntos (por ej. el .first y .second de una entrada de map)",
        "q": "¿Para qué se usa `std::pair`?",
        "wrong": [
          "Un nodo de lista enlazada, que contiene un valor más un puntero al siguiente nodo de la cadena",
          "Un puntero inteligente",
          "Un par de hilos"
        ],
        "x": "std::tuple lo generaliza a N valores."
      },
      "28f98b53-0a46-410c-859b-5358695e6641": {
        "a": "El iterador end()",
        "q": "¿Qué devuelve `std::find` cuando el valor está ausente?",
        "wrong": [
          "nullptr, el puntero nulo moderno de C++",
          "-1, el índice centinela clásico de búsqueda",
          "Una excepción, lanzada para señalar que la búsqueda no encontró nada"
        ],
        "x": "Compara siempre el resultado contra end() antes de usarlo."
      },
      "2a0d521a-d471-4737-8c93-c18932edc308": {
        "a": "Ordena el rango en orden ascendente (por defecto <)",
        "q": "¿Qué hace `std::sort(v.begin(), v.end())`?",
        "wrong": [
          "Ordena solo vectors de int, dejando otros contenedores y tipos intactos",
          "Devuelve una copia ordenada (en una configuración de producción convencional)",
          "Invierte el rango, en un entorno de producción típico, en este sistema"
        ],
        "x": "Pasa un comparador para orden personalizado."
      },
      "3e3b108e-8b48-4d50-b373-8b9d5007b826": {
        "a": "Una cadena gestionada y redimensionable que posee su memoria",
        "q": "¿Qué te da `std::string` sobre una cadena C?",
        "wrong": [
          "Compilación más rápida, en un entorno de producción típico, en la mayoría de configuraciones",
          "Solo tamaño fijo",
          "Es lo mismo que char*, un puntero a un búfer terminado en nulo"
        ],
        "x": "Sin terminación nula manual ni dimensionar búferes."
      },
      "4c2e5d1b-bc87-4fac-8821-7869879551c4": {
        "a": "std::set",
        "q": "¿Qué contenedor mantiene elementos únicos y ordenados?",
        "wrong": [
          "std::vector",
          "std::map (la forma estándar)",
          "std::deque"
        ],
        "x": "std::unordered_set es la versión basada en hash, sin orden."
      },
      "6d028233-e566-4cbe-b950-809c92fb1664": {
        "a": "Pares clave→valor ordenados con claves únicas",
        "q": "¿Qué almacena `std::map`, y en qué orden?",
        "wrong": [
          "Una lista sin ordenar (en condiciones normales)",
          "Solo claves",
          "Claves duplicadas permitidas, con varios valores compartiendo una clave"
        ],
        "x": "std::unordered_map es un map hash (sin orden, O(1) en promedio)."
      },
      "6e44dded-2584-4b70-b1f0-0448e2845052": {
        "a": "Un objeto que apunta dentro de un contenedor y puede avanzarse para recorrerlo",
        "q": "¿Qué es un iterador?",
        "wrong": [
          "Una palabra clave de bucle",
          "Un contenedor",
          "Un puntero crudo al montón, que contiene la dirección de memoria asignada dinámicamente"
        ],
        "x": "begin()/end() delimitan el rango."
      },
      "71e84800-f963-4997-9c6b-9aabe4ea32b3": {
        "a": "std::vector",
        "q": "¿Qué contenedor es un arreglo dinámico y contiguo?",
        "wrong": [
          "std::list (en este caso)",
          "std::map (como se define generalmente)",
          "std::array, el contenedor de tamaño fijo con longitud de compilación"
        ],
        "x": "Crece según sea necesario y es el contenedor de referencia por defecto."
      },
      "a3ca5644-2ecd-4048-8587-4a2b71441166": {
        "a": "for (const auto& x : container) { ... }",
        "q": "¿Cómo recorres un contenedor con un bucle for basado en rango?",
        "wrong": [
          "for (i = 0; i < len; i++) con un índice manual",
          "foreach x in container, como en otros lenguajes",
          "container.each(x) con un método miembro siempre"
        ],
        "x": "Usa & para evitar copias; const para solo lectura."
      },
      "ccd3e349-3548-41b0-a38e-3862e623f88d": {
        "a": "v.push_back(x) (o emplace_back)",
        "q": "¿Cómo añades al final de un vector?",
        "wrong": [
          "v.add(x)",
          "v.append(x)",
          "v.insert(x)"
        ],
        "x": "size() reporta el conteo; empty() comprueba ninguno."
      }
    },
    "puzzles": {
      "34aef8d3-665d-4da0-ade7-9f245470006e": {
        "prompt": "Haces push_back de tres elementos en un std::vector vacío. ¿Qué devuelve v.size()?",
        "x": "push_back añade al final; size() reporta el conteo de elementos — aquí 3."
      }
    },
    "summary": "Contenedores, iteradores, cadenas y algoritmos.",
    "title": "La biblioteca estándar (STL)"
  },
  "cpp-types": {
    "cards": {
      "37e88205-629f-41b2-ba26-ffb94df69091": {
        "a": "Deduce el tipo del inicializador (aquí, double), en esta red",
        "q": "¿Qué hace `auto` en `auto x = 3.0;`?",
        "wrong": [
          "Hace que x tenga tipado dinámico, para que su tipo pueda cambiar con cada nueva asignación",
          "Hace que x sea un puntero",
          "Pone x a int por defecto"
        ],
        "x": "auto reduce la verbosidad; la variable sigue con tipado estático."
      },
      "6c51a1d6-df5d-492e-8da7-00b236b29215": {
        "a": "El número de bytes que ocupa un int (comúnmente 4)",
        "q": "¿Qué devuelve `sizeof(int)`?",
        "wrong": [
          "Siempre 32",
          "El valor del int, leído como el número que contiene actualmente",
          "El número de dígitos (como se configura comúnmente en producción)"
        ],
        "x": "Los tamaños están definidos por la implementación; sizeof da el tamaño real."
      },
      "6fac9749-3a09-4cac-b4b6-468db31cc704": {
        "a": "int",
        "q": "¿Qué tipo contiene un número entero?",
        "wrong": [
          "double",
          "string",
          "bool"
        ],
        "x": "double/float contienen decimales; char contiene un solo byte/carácter."
      },
      "74dadcea-6946-4f80-bcc8-8483e8605afd": {
        "a": "Convierte explícitamente x a double, con la conversión comprobada por el compilador, en esta arquitectura",
        "q": "¿Qué hace `static_cast<double>(x)`?",
        "wrong": [
          "Reinterpreta los bits de x como un double sin convertir",
          "Convierte x solo si ya es un double",
          "No hace nada en tiempo de ejecución; solo cambia el nombre del tipo"
        ],
        "x": "El compilador verifica que la conversión está permitida; el valor se convierte cuando el código se ejecuta. Prefiere conversiones con nombre a conversiones de estilo C (double)x."
      },
      "92a1ef33-b4b9-4738-8ca7-d5ec0700ce8c": {
        "a": "Es comportamiento indefinido en C++",
        "q": "¿Cuál es el riesgo de rango de valores con el desbordamiento de enteros con signo?",
        "wrong": [
          "Siempre da la vuelta al mínimo, para esta configuración",
          "Lanza una excepción (en operación rutinaria)",
          "Se satura en el máximo (como se despliega habitualmente)"
        ],
        "x": "El desbordamiento sin signo da la vuelta; el desbordamiento con signo es UB — no dependas de él."
      },
      "aa77fef2-3856-4f53-9620-e82cba7568e3": {
        "a": "Comillas simples 'a' para char, comillas dobles \"a\" para una cadena C",
        "q": "¿Cómo escribes un literal de carácter contra un literal de cadena?",
        "wrong": [
          "Ambos usan comillas dobles, y el compilador distingue char y cadena por el contexto",
          "Ambos usan comillas simples, en una configuración de producción convencional, en uso ordinario",
          "`a` acentos graves para char, como parte de la práctica operativa estándar, como se entiende comúnmente"
        ],
        "x": "'a' es un byte; \"a\" es un arreglo terminado en nulo."
      },
      "bb9294e0-5837-4f69-9da8-8c68e8f9ab26": {
        "a": "true o false",
        "q": "¿Qué almacena `bool`?",
        "wrong": [
          "0–255",
          "Cualquier entero (en uso cotidiano)",
          "Solo cadenas sí/no"
        ],
        "x": "En C++ true es 1 y false es 0 al convertirse a int."
      },
      "c90fba63-1de7-4195-b604-85cafb830567": {
        "a": "= asigna; == compara igualdad",
        "q": "En C++, ¿cómo difiere el operador `=` del operador `==`?",
        "wrong": [
          "Son idénticos, así que cualquiera puede asignar un valor o probar igualdad",
          "== asigna, = compara (con este enfoque)",
          "= es solo para números (en este flujo de trabajo)"
        ],
        "x": "Usar = dentro de un if es un error clásico."
      },
      "da7a0289-3626-426e-9891-0956aeae5c41": {
        "a": "x es un entero de solo lectura que no puede reasignarse",
        "q": "¿Qué significa `const int x = 5;`?",
        "wrong": [
          "x es un puntero",
          "x puede cambiar una vez, cuando el programa le asigna un nuevo valor después",
          "x es global"
        ],
        "x": "const atrapa mutaciones accidentales en tiempo de compilación."
      },
      "f43d3637-1c00-4ce0-975c-61ced9aeffdf": {
        "a": "int (3) — la división entera trunca",
        "q": "¿Cuál es el tipo de resultado de `7 / 2` en C++?",
        "wrong": [
          "double 3.5, porque la división siempre produce un decimal",
          "float 3.0",
          "Un error de compilación, porque dividir dos enteros está prohibido"
        ],
        "x": "Usa 7.0 / 2 para obtener un double (3.5)."
      }
    },
    "summary": "Tipos fundamentales, const, auto y operadores.",
    "title": "Tipos, variables y operadores"
  }
};
