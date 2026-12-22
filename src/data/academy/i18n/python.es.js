// Traducción es (español neutro, registro « tú ») de los mazos de
// Python py-flow … py-security-tools (8 mazos, 85 tarjetas,
// 7 puzles) — tramos de tarjetas del 2026-12-19/20, que acompañan
// a las 9 lecciones de Python traducidas (py-basics, mazo gratuito,
// ya estaba traducido en free-decks.es.js; recorrido completo).
// SOLO FUENTE DE AUTORÍA: la lee
// scripts/export-content.mjs vía cardsI18n.js; nunca importar desde
// el código de la aplicación (las respuestas premium no deben entrar
// en el paquete público). Regla del UUID compartido: cada traducción
// cubre el UUID inglés de la misma tarjeta/puzle (el progreso se
// clave por UUID), nunca un UUID nuevo ni un rev aumentado.
// Comandos, código y siglas quedan en inglés
// (docs/LOCALIZATION-GLOSSARY.md); las opciones de código cortas
// llevan una glosa traducida para el equilibrio de longitud: la
// respuesta correcta nunca es la más larga y la más corta es al
// menos el 80 % de la más larga. Títulos/resúmenes tomados del tramo
// de catálogo.
// Authoring source only — exporter-read; shared-UUID overlays, see cardsI18n.js.
export default {
  "py-flow": {
    "title": "Control de flujo y funciones",
    "summary": "if/elif/else, bucles y definición de funciones.",
    "cards": {
      "017a5e42-1311-4108-b84b-b0e09828c387": {
        "a": "`None`, el valor que significa «nada aquí» siempre (en este diseño)",
        "q": "¿Qué devuelve una función sin instrucción return?",
        "wrong": [
          "`0`, el número cero, como en el lenguaje C antiguo",
          "`False`, el valor booleano falso por defecto siempre",
          "Una cadena vacía, `''`, sin ningún carácter dentro"
        ],
        "x": "Toda función de Python devuelve algo; por defecto es None."
      },
      "0af8118d-9a89-4cf7-a12d-56c754f5994b": {
        "a": "`def`, seguido del nombre y los parámetros",
        "q": "¿Qué palabra clave define una función?",
        "wrong": [
          "`function`, como en JavaScript o en PHP moderno",
          "`fn`, la forma corta usada en Rust",
          "`func`, la forma usada en Go y en Swift también"
        ],
        "x": "def name(params): seguido de un cuerpo con sangría."
      },
      "26a9d82e-31a0-4502-91c9-f9db91220172": {
        "a": "El valor usado si quien llama omite el argumento",
        "q": "¿Qué es un valor de parámetro por defecto?",
        "wrong": [
          "Una variable global que cada llamada comparte siempre",
          "El primer argumento pasado a la función llamada",
          "Una anotación de tipo para el parámetro en cuestión"
        ],
        "x": "def greet(name=\"world\"). Nunca uses un valor por defecto mutable como [] o {}."
      },
      "33f20498-f6cc-410b-9a2e-a5e24bb48906": {
        "a": "`elif`, la forma contraída propia de Python",
        "q": "¿Qué palabra clave abre una rama «else if» en Python?",
        "wrong": [
          "`elseif`, la forma usada en otros lenguajes conocidos",
          "`else if`, escrito en dos palabras separadas aquí",
          "`orif`, una contracción que Python no reconoce"
        ],
        "x": "Python usa elif, no «else if» ni «elseif»."
      },
      "552ba506-1609-48e5-8ba3-2b8d2e88638a": {
        "a": "`==` compara valores; `is` compara la identidad (por este medio)",
        "q": "¿Qué compara `==`, frente a `is`?",
        "wrong": [
          "Son idénticos e intercambiables en todas partes siempre",
          "`is` compara valores; `==` compara la identidad",
          "`==` solo funciona con números enteros de Python"
        ],
        "x": "Usa `is` solo para singletons como None: `if x is None`."
      },
      "8ad9c695-6de1-4900-966c-f3ace8239911": {
        "a": "0, 1, 2 — tres valores empezando en cero siempre",
        "q": "¿Qué produce `range(3)`?",
        "wrong": [
          "1, 2, 3 — tres valores empezando en uno siempre",
          "0, 1, 2, 3 — cuatro valores, final incluido también",
          "3 — un solo valor, el del límite final indicado"
        ],
        "x": "range(stop) empieza en 0 y excluye el valor final."
      },
      "8cb00c21-a969-465c-8f21-4812079523b8": {
        "a": "Nada: es un marcador de posición sin efecto, como se indica",
        "q": "¿Qué hace la instrucción `pass`?",
        "wrong": [
          "Salta el resto del bucle que se está ejecutando",
          "Sale de la función y devuelve el control al llamador, en la implementación habitual",
          "Lanza un error en cuanto se llega a ejecutar"
        ],
        "x": "Usa pass donde la sintaxis necesita una instrucción pero aún no tienes código."
      },
      "99892165-278f-4854-9656-5717ec09a75d": {
        "a": "`break`, que sale del bucle más interno al instante",
        "q": "¿Qué palabra clave sale de un bucle de inmediato?",
        "wrong": [
          "`continue`, que salta simplemente a la siguiente vuelta",
          "`exit`, que termina todo el programa en ejecución",
          "`return`, que sale de la función completa al instante"
        ],
        "x": "break sale del bucle más interno; continue pasa a la siguiente iteración."
      },
      "a1b6ff2b-bb79-4f4c-9669-7062e580efd7": {
        "a": "Con sangría, cuatro espacios por cada nivel",
        "q": "En Python, ¿cómo se delimitan los bloques de código?",
        "wrong": [
          "Con llaves, como en C, Java o JavaScript moderno",
          "Con las palabras begin y end",
          "Con puntos y coma al final de cada línea escrita"
        ],
        "x": "PEP 8 recomienda 4 espacios por nivel. Mezclar tabuladores y espacios causa errores."
      },
      "b542abc5-c4c2-42c5-ad9b-ffd66a454231": {
        "a": "`continue`, que salta el resto de esta vuelta",
        "q": "¿Qué palabra clave salta a la siguiente iteración del bucle?",
        "wrong": [
          "`break`, que sale del bucle por completo",
          "`pass`, que no hace nada y deja seguir la vuelta",
          "`next`, una palabra clave que no existe en Python"
        ],
        "x": "El resto del cuerpo del bucle se salta solo en esta pasada."
      },
      "cfd3601e-be91-4243-afc5-d55ea5db2ca6": {
        "a": "False, None, 0, \"\" y todas las colecciones vacías",
        "q": "¿Qué valores son «falsy» en Python?",
        "wrong": [
          "Solo False, el valor booleano falso por sí solo",
          "False y None, y absolutamente nada más en absoluto",
          "Cualquier número negativo, sea cual sea, sin excepción"
        ],
        "x": "Todo lo demás es truthy, así que `if items:` comprueba una lista no vacía."
      }
    },
    "puzzles": {
      "5add7f62-963a-420a-aa8b-0b0661ac52ca": {
        "prompt": "¿Cuántas veces se repite el bucle `for i in range(2, 10, 3):`?",
        "x": "range(start, stop, step) produce 2, 5, 8. El siguiente valor, 11, supera el límite."
      },
      "5f5fac8f-51a9-491f-82c6-3c75c15a4068": {
        "items": [
          "for i in range(5):",
          "    if i % 2 == 0:",
          "        print(i)"
        ],
        "prompt": "Ordena las líneas para que el programa imprima los números pares del 0 al 4.",
        "x": "El bucle va primero, la condición va con sangría dentro de él, y print va con sangría dentro de la condición. La sangría define los bloques."
      }
    }
  },
  "py-collections": {
    "title": "Listas, diccionarios, conjuntos y tuplas",
    "summary": "Estructuras de datos esenciales y cuándo usar cada una.",
    "cards": {
      "05a6f567-6a6b-4b27-9834-b27fd1f5d55c": {
        "a": "`my_list.append(x)`, añade un elemento al final (en la práctica)",
        "q": "¿Cómo añades un elemento al final de una lista?",
        "wrong": [
          "`my_list.add(x)`, el método de los sets en Python",
          "`my_list.push(x)`, el método de los arrays de JavaScript (según la definición habitual)",
          "`my_list.insert(x)`, sin posición indicada aquí"
        ],
        "x": "append añade un elemento; extend añade cada elemento de otro iterable."
      },
      "08d70436-9727-48a8-a058-4cc490fcd390": {
        "a": "Devuelve d[\"k\"], o 0 si falta la clave «k»",
        "q": "¿Qué hace `d.get(\"k\", 0)`?",
        "wrong": [
          "Pone d[\"k\"] a 0, añadiendo la clave si falta",
          "Elimina la clave «k» del diccionario en cuestión",
          "Lanza KeyError en cuanto no encuentra la clave"
        ],
        "x": "get() evita un KeyError, a diferencia de d[\"k\"]."
      },
      "1ece34a6-26f5-4391-a8bf-c19f30bafe56": {
        "a": "Pares (índice, elemento) en cada vuelta dada",
        "q": "¿Qué te da `enumerate(items)` en un bucle?",
        "wrong": [
          "Solo los índices, sin los elementos en sí mismos",
          "Los elementos ordenados, en orden creciente completo",
          "Una lista invertida, del último elemento al primero"
        ],
        "x": "Úsalo en lugar de range(len(items))."
      },
      "2628e107-22f9-464b-9c71-f8cf4b51791b": {
        "a": "[0, 2, 4], cada valor duplicado una sola vez, en muchos casos",
        "q": "¿Qué produce `[x * 2 for x in range(3)]`?",
        "wrong": [
          "[2, 4, 6], empezando en uno en lugar de cero",
          "[0, 1, 2], los valores de range sin duplicarlos",
          "[0, 2, 4, 6], con el límite final incluido también"
        ],
        "x": "Una comprensión de lista construye una lista desde una expresión y un bucle."
      },
      "41152b26-4eee-4a26-a64c-9734c1c901eb": {
        "a": "`for k, v in d.items():`, por pares clave-valor",
        "q": "¿Cómo recorres a la vez las claves y los valores de un dict?",
        "wrong": [
          "`for k, v in d:`, directamente sobre el diccionario",
          "`for k, v in d.pairs():`, un método imaginario",
          "`for k, v in enumerate(d):`, con los índices dados"
        ],
        "x": "items() produce pares (clave, valor); keys() y values() dan un solo lado."
      },
      "661871cf-0f30-453d-b093-ca3bd620077b": {
        "a": "`list`, la lista ordenada y modificable de Python",
        "q": "¿Qué colección es ordenada y mutable?",
        "wrong": [
          "`tuple`, ordenada pero fija tras su creación inicial",
          "`set`, sin orden y sin duplicados posibles nunca",
          "`frozenset`, la versión fija y hashable del set"
        ],
        "x": "Las listas conservan el orden de inserción y admiten append, insert y remove."
      },
      "6ef30723-dc79-47bb-bb57-c461e76c107a": {
        "a": "[20, 30], solo los índices 1 y 2 de la lista, en este diseño",
        "q": "¿Qué devuelve `nums[1:3]` para nums = [10, 20, 30, 40]?",
        "wrong": [
          "[10, 20, 30], los tres primeros elementos de la lista, según la práctica habitual",
          "[20, 30, 40], desde el índice 1 hasta el final",
          "[10, 20], los dos primeros elementos de la lista"
        ],
        "x": "Los cortes incluyen el índice inicial y excluyen el final."
      },
      "a82bbaff-3ff3-4d0a-809f-338016d2226c": {
        "a": "Es mutable y, por tanto, no es hashable nunca, sobre esta base",
        "q": "¿Por qué una lista NO puede ser clave de un dict?",
        "wrong": [
          "Las listas son demasiado grandes para ser claves",
          "Las claves deben ser siempre cadenas de texto",
          "Las listas no tienen ningún orden definido aquí"
        ],
        "x": "Las claves de dict deben ser hashables; usa una tupla en su lugar."
      },
      "b0e49d4d-141e-4f02-983d-241aa8f07c30": {
        "a": "`dict`, el diccionario que asigna claves a valores",
        "q": "¿Qué colección asigna claves a valores?",
        "wrong": [
          "`set`, el conjunto de elementos únicos sin valores (la variante habitual)",
          "`list`, la secuencia ordenada y mutable básica",
          "`tuple`, la secuencia ordenada pero inmutable y fija"
        ],
        "x": "Los dicts conservan el orden de inserción desde Python 3.7."
      },
      "cf5bf84f-fabe-4ad1-ab78-85cec1c9cc35": {
        "a": "`set`, conjunto de elementos únicos sin duplicar (en este modelo)",
        "q": "¿Qué colección contiene solo elementos únicos?",
        "wrong": [
          "`list`, que acepta duplicados sin ningún problema",
          "`tuple`, que también conserva los valores repetidos",
          "`str`, la cadena de caracteres inmutable de Python"
        ],
        "x": "Añadir un duplicado a un set no tiene efecto. Las pruebas de pertenencia son O(1)."
      },
      "e8026460-f1e5-4b85-a5cd-bf7951963d40": {
        "a": "`tuple`, ordenada pero inmutable tras su creación (en uso normal)",
        "q": "¿Qué colección es ordenada pero inmutable?",
        "wrong": [
          "`list`, que puede crecer, encogerse y cambiar libremente (según la definición habitual)",
          "`set`, sin orden pero modificable en cualquier momento",
          "`dict`, la correspondencia de claves a valores dada"
        ],
        "x": "Las tuplas quedan fijas tras crearse, así que pueden ser claves de dict."
      }
    },
    "puzzles": {
      "5c9ee6d7-ecce-4c8c-92e6-ec0546484e26": {
        "prompt": "¿Cuánto vale `[10, 20, 30, 40][-2]`?",
        "x": "Los índices negativos cuentan desde el final: -1 es 40, así que -2 es 30."
      },
      "d506bc05-6a51-4c3b-95be-8179d52a53ac": {
        "prompt": "¿Cuánto vale `len({1, 2, 2, 3, 3, 3})`?",
        "x": "Un set conserva solo los valores únicos: {1, 2, 3}."
      }
    }
  },
  "py-files-errors": {
    "title": "Archivos, errores y módulos",
    "summary": "Lectura y escritura de archivos, excepciones, importaciones y entornos virtuales.",
    "cards": {
      "1a6e8cfb-b6f7-4bb4-9655-295babcddd08": {
        "a": "Al deserializar puede ejecutar código arbitrario, por lo general",
        "q": "¿Por qué es peligroso `pickle.load` con datos no confiables?",
        "wrong": [
          "Es lento, sobre todo con archivos binarios enormes",
          "Corrompe los archivos leídos de forma irreversible",
          "Solo funciona en Linux, nunca en Windows ni macOS"
        ],
        "x": "Usa JSON para datos de fuentes no confiables. Es un riesgo de deserialización insegura."
      },
      "7bc4f462-9fb2-4969-b8fa-4a3bfb5ba011": {
        "a": "`FileNotFoundError`, una subclase de OSError",
        "q": "¿Qué excepción se lanza al abrir un archivo ausente?",
        "wrong": [
          "`IOError` solamente, sin ninguna subclase precisa",
          "`KeyError`, el error de claves de diccionario ausentes",
          "`ValueError`, el error de conversiones inválidas"
        ],
        "x": "Es una subclase de OSError."
      },
      "8394372b-6f7e-48f0-ab6b-20081757cb9e": {
        "a": "`raise ValueError(\"message\")`, con la palabra raise",
        "q": "¿Cómo lanzas tu propio error?",
        "wrong": [
          "`throw ValueError()`, como en Java o JavaScript moderno",
          "`error(\"message\")`, una función que no existe aquí",
          "`except ValueError`, que captura en lugar de lanzar (la forma estándar)"
        ],
        "x": "Lanza la excepción integrada más específica o una subclase propia."
      },
      "8474522b-d527-48b4-aa58-98d356ca591f": {
        "a": "`requirements.txt`, el archivo de dependencias (de esta manera)",
        "q": "¿Qué archivo enumera convencionalmente las dependencias de pip?",
        "wrong": [
          "`package.json`, el manifiesto de dependencias de Node.js (la variante habitual)",
          "`setup.cfg` solamente, sin ningún otro archivo",
          "`deps.py`, un módulo de dependencias hecho a mano"
        ],
        "x": "pip install -r requirements.txt; fija las versiones para compilaciones reproducibles."
      },
      "94a14944-d294-4ecf-bfe8-2269a79e0705": {
        "a": "`pathlib`, con la clase Path orientada a objetos (en la práctica)",
        "q": "¿Qué módulo ofrece rutas de archivo orientadas a objetos modernas?",
        "wrong": [
          "`os.file`, un submódulo que no existe en absoluto",
          "`filepath`, un nombre plausible pero inventado por completo (para el uso diario)",
          "`sys.path`, la lista de rutas de búsqueda de módulos"
        ],
        "x": "Path(\"logs\") / \"app.log\" funciona en todos los sistemas operativos."
      },
      "a8ab637d-b00c-4fc3-ad90-bccdf28a4b72": {
        "a": "El archivo se cierra solo, incluso con error",
        "q": "¿Por qué abrir archivos con `with open(path) as f:`?",
        "wrong": [
          "La lectura es más rápida gracias al búfer interno",
          "El archivo queda bloqueado para los demás usuarios",
          "Es obligatorio para todos los archivos de texto"
        ],
        "x": "with usa un administrador de contexto que garantiza la limpieza."
      },
      "bd76e6ab-4483-4210-8555-d2bbbec6b84a": {
        "a": "Siempre se ejecuta, haya error o no lo haya",
        "q": "¿Qué hace un bloque `finally`?",
        "wrong": [
          "Solo se ejecuta si todo salió bien",
          "Solo se ejecuta si ocurrió un error antes de él",
          "Relanza la excepción hacia quien llamó a la función"
        ],
        "x": "Úsalo para la limpieza, como cerrar conexiones."
      },
      "c0b3962b-b15a-480a-b200-6d71f52cc412": {
        "a": "Se traga todo, incluso KeyboardInterrupt (Ctrl+C)",
        "q": "¿Por qué un `except:` desnudo es mala práctica?",
        "wrong": [
          "Es más lento, porque cada tipo se comprueba por turno",
          "Es un error de sintaxis que Python rechaza siempre",
          "Solo captura un error cada vez"
        ],
        "x": "Captura las excepciones concretas que esperas, como ValueError."
      },
      "ec182803-8ff6-4d8e-a5cc-2c144caf6b5a": {
        "a": "`json`, con loads y dumps para texto JSON dado",
        "q": "¿Qué módulo estándar maneja JSON?",
        "wrong": [
          "`pickle`, el formato binario propio de Python mismo",
          "`yaml`, que no está en la biblioteca estándar",
          "`marshal`, el formato interno de los archivos .pyc"
        ],
        "x": "json.loads analiza una cadena; json.dumps serializa un objeto de Python."
      },
      "f5cc6f44-1423-4af1-9d59-6e04c7cd8b88": {
        "a": "El código que solo corre en ejecución directa, en este entorno",
        "q": "¿Qué protege `if __name__ == \"__main__\":`?",
        "wrong": [
          "El código que corre en cada importación del módulo",
          "Las funciones privadas del módulo, ocultas a otros",
          "Solo los casos de prueba, nunca el código real"
        ],
        "x": "Importar el módulo no ejecutará ese bloque."
      },
      "fa0c51f7-8b68-4fb2-b987-ed2b1b096867": {
        "a": "Aislar las dependencias del proyecto del resto, por lo general",
        "q": "¿Para qué sirve un entorno virtual (venv)?",
        "wrong": [
          "Ejecutar Python en una máquina virtual completa",
          "Acelerar el código compilándolo por adelantado siempre, para este fin",
          "Cifrar el código fuente completo del proyecto dado"
        ],
        "x": "python -m venv .venv y luego actívalo; los pip install van ahí."
      }
    },
    "puzzles": {
      "2d8d9454-6743-427c-91ff-3bd1face2faf": {
        "items": [
          "try:",
          "except ValueError:",
          "else:",
          "finally:"
        ],
        "prompt": "Pon los bloques de manejo de excepciones en el orden que exige Python.",
        "x": "try ejecuta el código arriesgado, except maneja los errores, else solo se ejecuta si no ocurrió ningún error, y finally siempre se ejecuta al final."
      }
    }
  },
  "py-oop": {
    "title": "OOP y código pythonic",
    "summary": "Clases, métodos dunder, generadores y decoradores.",
    "cards": {
      "26cc3ba0-4584-496f-a3b7-f113d0d48e1b": {
        "a": "Documentación y control estático, sin efecto al ejecutar",
        "q": "¿Para qué sirven anotaciones como `def f(x: int) -> str:`?",
        "wrong": [
          "Aplicar los tipos en tiempo de ejecución, con rigor",
          "Aplicar los tipos al ejecutar y lanzar TypeError si difieren",
          "Una sintaxis obligatoria en todo código Python moderno"
        ],
        "x": "Herramientas como mypy y los IDE las usan para detectar errores pronto."
      },
      "2870ab51-c9ff-42cb-8367-7969ebbadb0b": {
        "a": "`yield`, que produce los valores uno a uno",
        "q": "¿Qué usa una función generadora en lugar de return?",
        "wrong": [
          "`emit`, la palabra de eventos en otros lenguajes",
          "`give`, una palabra inglesa sin papel en Python",
          "`await`, que espera una corrutina en asyncio dado"
        ],
        "x": "Los generadores producen valores de forma perezosa, uno a uno, ahorrando memoria."
      },
      "2f8fb8c3-521b-4714-978c-74e37e40b0ad": {
        "a": "Inicializa los atributos de una instancia nueva, en este sistema",
        "q": "¿Qué hace `__init__`?",
        "wrong": [
          "Elimina el objeto y libera la memoria que ocupaba",
          "Define una constante de clase compartida en todas partes, tal como se describe aquí",
          "Importa un módulo al principio del archivo dado"
        ],
        "x": "Se ejecuta después de que __new__ crea el objeto."
      },
      "362c2cfe-2e8b-4b7e-bcb5-d64a8e9f3caa": {
        "a": "El método no recibe ni self ni cls como parámetro",
        "q": "¿Qué significa `@staticmethod`?",
        "wrong": [
          "Solo puede llamarse desde dentro de su propia clase",
          "Es privado y queda oculto a las demás clases",
          "Se ejecuta al importar el módulo que lo contiene"
        ],
        "x": "@classmethod recibe la clase (cls) en su lugar."
      },
      "733820cb-d6c1-4a14-80f2-506b8d5d5f60": {
        "a": "Una clase que reutiliza y extiende otra clase",
        "q": "¿Qué es la herencia?",
        "wrong": [
          "Copiar una variable de un nombre a otro, tal cual",
          "Importar un módulo en el archivo que se escribe",
          "Ejecutar dos hilos en paralelo en la máquina dada"
        ],
        "x": "class Admin(User): obtiene los métodos de User; super() llama al padre."
      },
      "7a2fd301-00d7-4630-ad92-8b99dbcd095a": {
        "a": "Una función anónima de una sola expresión",
        "q": "¿Qué crea `lambda x: x * 2`?",
        "wrong": [
          "Un bucle que repite la expresión varias veces",
          "Una clase anónima creada al vuelo en memoria",
          "Un generador perezoso que produce valores dados"
        ],
        "x": "Útil como clave de ordenación: sorted(users, key=lambda u: u.age)."
      },
      "95799446-cc93-41af-87ee-2cf40de9f1bb": {
        "a": "`snake_case`, minúsculas separadas por guion bajo (de esta manera)",
        "q": "¿Qué usa la convención PEP 8 para funciones y variables?",
        "wrong": [
          "`camelCase`, con mayúscula en cada palabra siguiente",
          "`PascalCase`, reservado a los nombres de clase aquí",
          "`kebab-case`, con guiones entre las palabras del nombre"
        ],
        "x": "Las clases usan CapWords (PascalCase); las constantes, UPPER_CASE."
      },
      "983a3acd-d20b-420d-b14c-16bc3e074104": {
        "a": "`__repr__`, la representación precisa e inequívoca",
        "q": "¿Qué dunder controla cómo se imprime un objeto para desarrolladores?",
        "wrong": [
          "`__print__`, un método que no existe en Python",
          "`__show__`, un nombre plausible pero inventado aquí",
          "`__init__`, que inicializa la instancia recién creada"
        ],
        "x": "__str__ es para usuarios finales; __repr__ debe ser inequívoco."
      },
      "ab2e0eab-7727-4953-9db7-23539169e586": {
        "a": "__init__, __repr__ y __eq__ desde los campos",
        "q": "¿Qué genera `@dataclass` por ti?",
        "wrong": [
          "Una tabla de base de datos y un modelo ORM completo",
          "Una API REST completa con todas sus rutas expuestas",
          "Pruebas unitarias para cada método de la clase dada"
        ],
        "x": "Usa dataclasses para clases que solo contienen datos."
      },
      "bdde6533-c56c-46ef-95b6-db0a03f1f569": {
        "a": "Una función que envuelve otra y añade conducta",
        "q": "¿Qué es un decorador?",
        "wrong": [
          "Un atributo de clase que guarda metadatos diversos",
          "Una anotación de tipo puesta en un parámetro dado",
          "Un estilo de comentario decorativo sobre el código"
        ],
        "x": "@login_required encima de un def lo envuelve sin editar su cuerpo."
      },
      "dd8d95fe-cb70-4a6d-a9f2-5af3eb51d67b": {
        "a": "La instancia sobre la que se llamó al método",
        "q": "¿Qué es `self` en un método?",
        "wrong": [
          "La propia clase, y no una instancia concreta dada",
          "Una variable global reservada por el lenguaje Python",
          "La clase padre de la que hereda la clase actual"
        ],
        "x": "Python lo pasa explícitamente como primer parámetro."
      }
    }
  },
  "py-automation": {
    "title": "Automatización y API",
    "summary": "Scripts para el sistema operativo, API HTTP, regex y análisis de archivos CSV y registros.",
    "cards": {
      "1095b8c6-4a7a-4d33-8836-e57e8a2a1676": {
        "a": "4xx, los errores del lado del cliente aquí",
        "q": "¿Qué rango de códigos de estado HTTP señala un error del cliente?",
        "wrong": [
          "2xx, las respuestas de éxito del servidor contactado",
          "3xx, las redirecciones a otra dirección URL dada",
          "5xx, los errores del lado del servidor recibidos"
        ],
        "x": "2xx éxito, 3xx redirección, 4xx error del cliente, 5xx error del servidor."
      },
      "27b6754e-b175-41e2-9943-1a2db3ab6f9d": {
        "a": "`requests`, biblioteca HTTP de referencia de facto",
        "q": "¿Qué biblioteca de terceros es el estándar de facto para solicitudes HTTP?",
        "wrong": [
          "`urllib3` solamente, sin la API de alto nivel dada (brevemente)",
          "`httpd`, el nombre del servidor web Apache conocido",
          "`socketserver`, el módulo de servidores estándar"
        ],
        "x": "requests.get(url, timeout=5).json(). Define siempre un timeout."
      },
      "548bd448-9231-44d4-8e1f-961bd49e9800": {
        "a": "`logging`, con sus niveles y manejadores dados",
        "q": "¿Qué módulo debe sustituir a print() para un diagnóstico real?",
        "wrong": [
          "`sys`, el módulo de parámetros propios del intérprete",
          "`warnings`, el módulo de avisos en tiempo de ejecución",
          "`traceback`, el módulo que muestra pilas de llamadas"
        ],
        "x": "Los niveles (DEBUG, INFO, WARNING, ERROR) y los manejadores hacen los registros filtrables."
      },
      "62609849-4d78-4b8b-a468-9a896019519a": {
        "a": "En el entorno o en un administrador de secretos",
        "q": "¿Dónde debe vivir una clave de API usada por un script?",
        "wrong": [
          "Codificada directamente dentro del script del proyecto",
          "En un comentario al principio del script en cuestión",
          "En la ruta de la URL que llama el script dado"
        ],
        "x": "Léela con os.environ[\"API_KEY\"]; las claves en el historial de git deben rotarse."
      },
      "6ec97c7f-7d15-4ea2-946e-81c175e6513b": {
        "a": "Análisis de argumentos CLI con --help automático, como se indica",
        "q": "¿Qué ofrece `argparse`?",
        "wrong": [
          "Comprobación de tipos de argumentos al compilar el código, en los supuestos habituales",
          "Análisis de las solicitudes HTTP entrantes del servidor",
          "Registro por niveles, como el módulo logging dado"
        ],
        "x": "Convierte un script único en una herramienta reutilizable."
      },
      "7a3ed6cc-cef1-4cea-86f0-f64038f77abf": {
        "a": "`csv`, con DictReader y DictWriter para las filas (en este diseño)",
        "q": "¿Qué módulo lee y escribe archivos CSV?",
        "wrong": [
          "`xls`, el formato de los libros antiguos de Excel",
          "`table`, un nombre plausible pero inventado por completo",
          "`pandas` solamente, sin ningún módulo estándar dedicado"
        ],
        "x": "csv.DictReader da cada fila como un dict indexado por el encabezado."
      },
      "86598fca-3bc0-4415-9885-621c35abad3d": {
        "a": "`paramiko`, o netmiko para equipos de red dados (por este medio)",
        "q": "¿Qué biblioteca automatiza SSH a equipos de red y servidores?",
        "wrong": [
          "`requests`, con su adaptador SSH integrado imaginario",
          "`flask`, el microframework web conocido de Python",
          "`numpy`, la biblioteca de cálculo numérico vectorial"
        ],
        "x": "netmiko se construye sobre paramiko con manejo específico de cada fabricante."
      },
      "88a7cde6-0e5c-41d4-a5ae-83733431d684": {
        "a": "`re`, el módulo estándar de expresiones regulares",
        "q": "¿Qué módulo ofrece expresiones regulares?",
        "wrong": [
          "`regex`, un paquete de terceros más rico que el estándar",
          "`pattern`, un nombre plausible pero inventado aquí",
          "`match`, que es un método y no un módulo dado"
        ],
        "x": "re.findall(r\"\\d+\\.\\d+\\.\\d+\\.\\d+\", log) extrae cadenas tipo IPv4."
      },
      "92199676-07df-4690-bfea-6debdf915f9a": {
        "a": "Permite inyectar comandos arbitrarios en el shell, en este proceso",
        "q": "¿Por qué es arriesgado `subprocess.run(cmd, shell=True)` con entrada del usuario?",
        "wrong": [
          "Es más lento que la forma de lista de argumentos",
          "No puede devolver salida, todo se lo traga siempre",
          "Solo funciona en Windows, nunca en otros sistemas"
        ],
        "x": "Un valor como «; rm -rf /» pasa a formar parte del comando de shell."
      },
      "94dc0265-0f6e-4843-ba14-de854b9a5e35": {
        "a": "Las barras invertidas no son secuencias de escape",
        "q": "¿Por qué usar una cadena cruda como `r\"\\d+\"` en regex?",
        "wrong": [
          "Va más rápido, al saltarse el proceso de escapes dado",
          "Hace el patrón insensible a mayúsculas y minúsculas",
          "Compila el patrón una vez para siempre al inicio"
        ],
        "x": "Sin r, «\\d» podría interpretarlo Python antes de que re lo vea."
      },
      "c6f0d12a-4cab-4d1e-8530-94935f8398c6": {
        "a": "`subprocess`, con los argumentos como lista",
        "q": "¿Qué módulo estándar ejecuta comandos de shell de forma segura?",
        "wrong": [
          "`os.system`, la forma más rápida de lanzar un shell",
          "`shutil`, el módulo de operaciones con archivos dado",
          "`commands`, un módulo antiguo eliminado de Python 3"
        ],
        "x": "Pasa los argumentos como lista y evita shell=True con entrada del usuario."
      }
    },
    "puzzles": {
      "5d7b0e7c-4119-4681-935b-441352c596b2": {
        "prompt": "Tu script solicita una página que no existe. ¿Qué código de estado HTTP vuelve?",
        "x": "404 Not Found es un error del cliente 4xx. Los códigos 5xx significan que el servidor falló."
      }
    }
  },
  "py-concurrency": {
    "title": "Concurrencia y rendimiento",
    "summary": "Hilos, procesos, asyncio, el GIL y perfilado.",
    "cards": {
      "21faa84b-5d51-48ae-bc73-c9f6af25df71": {
        "a": "Un bloqueo: un solo hilo ejecuta bytecode a la vez, en este modelo",
        "q": "¿Qué es el GIL?",
        "wrong": [
          "Un recolector de basura que libera memoria ya inútil",
          "Un administrador de paquetes para instalar bibliotecas",
          "Un comprobador de tipos estático para código Python"
        ],
        "x": "CPython 3.13 añadió una compilación experimental sin GIL (free-threaded); Python 3.14 la hizo oficialmente compatible, aunque la compilación por defecto todavía tiene el GIL."
      },
      "5730c74a-8e65-48db-b233-2be8f90d1328": {
        "a": "El resultado depende del orden de los accesos",
        "q": "¿Qué es una condición de carrera?",
        "wrong": [
          "Un bucle más lento de lo esperado bajo carga alta",
          "Un error de sintaxis detectado antes de ejecutar",
          "Una fuga de memoria que crece con el tiempo dado"
        ],
        "x": "Protege el estado compartido con bloqueos o evita compartirlo."
      },
      "6b02eb80-9dad-461e-91e6-5b69fc4339f7": {
        "a": "`cProfile`, el perfilador integrado de CPython",
        "q": "¿Qué módulo estándar perfila dónde se gasta el tiempo?",
        "wrong": [
          "`timeit` solamente, para cronometrar fragmentos pequeños",
          "`pdb`, el depurador interactivo de la biblioteca estándar",
          "`trace`, el módulo de seguimiento línea por línea"
        ],
        "x": "python -m cProfile -s cumtime script.py. Mide antes de optimizar."
      },
      "7f2f5d5e-582f-468b-b15d-6845732b9778": {
        "a": "`multiprocessing`, un proceso por cada núcleo usado",
        "q": "¿Qué es mejor para trabajo ligado a la CPU en CPython?",
        "wrong": [
          "`threading`, que ejecutaría el trabajo en paralelo",
          "`asyncio`, el bucle de eventos en un solo hilo",
          "`time.sleep`, que simplemente pausa el programa dado"
        ],
        "x": "Los procesos separados tienen cada uno su GIL, así que usan varios núcleos."
      },
      "8c884264-6a77-421e-a416-10d0e45be883": {
        "a": "`asyncio` o los hilos, adecuados para esperar E/S",
        "q": "¿Qué es mejor para muchas solicitudes de red simultáneas?",
        "wrong": [
          "`multiprocessing` solo, incluso para solicitudes simples",
          "La recursión, llamándose a sí misma cada vez más",
          "Un procesador más grande y rápido que el actual"
        ],
        "x": "Las tareas ligadas a E/S pasan el tiempo esperando, así que el GIL no es el cuello de botella."
      },
      "b43828df-d7c8-44ff-917d-e1520ca7f87a": {
        "a": "Procesan línea por línea, sin cargar todo en memoria",
        "q": "¿Por qué preferir generadores para procesar un registro de 10 GB?",
        "wrong": [
          "Siempre son más rápidos, sea cual sea el tamaño del archivo",
          "Comprimen los datos a medida que los van procesando",
          "Usan varios núcleos del procesador en paralelo dado"
        ],
        "x": "Iterar sobre un objeto de archivo ya es perezoso."
      },
      "b88b6309-d3c9-420b-8612-4d35ca6a7629": {
        "a": "Memoriza los resultados de argumentos repetidos",
        "q": "¿Qué hace `functools.lru_cache`?",
        "wrong": [
          "Libera la memoria que una función ya no necesita",
          "Guarda archivos en caché en el disco duro local, para este diseño",
          "Ejecuta la función en paralelo en los núcleos"
        ],
        "x": "Bueno para funciones puras costosas."
      },
      "d7a98482-32b7-4002-964d-1e576db0f31a": {
        "a": "O(1) en promedio, gracias al hash de elementos",
        "q": "¿Cuál es la complejidad temporal de `x in my_set`?",
        "wrong": [
          "O(n), recorriendo cada elemento uno tras otro dado",
          "O(log n), como una búsqueda binaria clásica dada",
          "O(n²), cuadrática en el número de elementos guardados"
        ],
        "x": "Las listas son O(n) para la pertenencia, así que convierte a set para búsquedas repetidas."
      },
      "f108c972-3737-4cbf-a7f0-137cda184798": {
        "a": "Suspende la corrutina hasta que termina la tarea",
        "q": "¿Qué hace `await` dentro de un `async def`?",
        "wrong": [
          "Bloquea todo el programa hasta la respuesta final",
          "Inicia un hilo nuevo del sistema operativo dado",
          "Crea un proceso separado para la llamada en cuestión"
        ],
        "x": "El bucle de eventos ejecuta otras tareas mientras tanto."
      },
      "f47f735d-770b-4994-91d8-8eaf5071e7b9": {
        "a": "Un grupo de hilos con una API submit/map simple, por lo general",
        "q": "¿Qué ofrece `concurrent.futures.ThreadPoolExecutor`?",
        "wrong": [
          "Un grupo de conexiones reutilizables a una base de datos, en este despliegue",
          "Un bucle de eventos asíncrono como el de asyncio",
          "Un programador de tareas cron para el sistema dado"
        ],
        "x": "ProcessPoolExecutor ofrece la misma API con procesos."
      }
    }
  },
  "py-testing-packaging": {
    "title": "Pruebas, empaquetado y calidad",
    "summary": "pytest, mocks, empaquetado y seguridad de dependencias.",
    "cards": {
      "281172dd-7706-4913-a738-2b82a34490d6": {
        "a": "Preparación reutilizable inyectada por pytest",
        "q": "¿Qué es una fixture de pytest?",
        "wrong": [
          "Una prueba marcada para fallar siempre por ahora",
          "Un archivo de configuración leído al iniciar pruebas",
          "Un decorador reservado solo a las clases de prueba"
        ],
        "x": "Las fixtures pueden hacer yield para ejecutar la limpieza después de la prueba."
      },
      "4b9bcbb4-4864-484c-a658-940ca8824dd0": {
        "a": "`pytest`, con assert, fixtures y parametrize",
        "q": "¿Cuál es el marco de pruebas de Python más popular?",
        "wrong": [
          "`unittest2`, un antiguo port abandonado hace tiempo",
          "`nose`, un lanzador de pruebas histórico de Python 2",
          "`jest`, el marco de pruebas del ecosistema JavaScript"
        ],
        "x": "Instrucciones assert simples, más fixtures y parametrización."
      },
      "4bf49a2b-b1d6-49e0-8229-b1e4de4ed3e0": {
        "a": "`pyproject.toml`, el estándar de PEP 517/518/621",
        "q": "¿Cuál es el archivo estándar moderno para metadatos de paquetes?",
        "wrong": [
          "`setup.cfg` solamente, sin ningún otro archivo moderno",
          "`package.json`, el manifiesto de paquetes de Node.js",
          "`Pipfile`, el archivo de la antigua herramienta Pipenv"
        ],
        "x": "Definido por PEP 517/518/621; sustituye la mayoría de los usos de setup.py."
      },
      "4cc91ca2-ecab-426a-a40e-741df2a876c7": {
        "a": "Fijar las versiones exactas de cada dependencia",
        "q": "¿Para qué sirve un «archivo de bloqueo» (lock file)?",
        "wrong": [
          "Cifrar el código fuente antes de publicarlo en línea",
          "Impedir cualquier edición de los archivos del proyecto",
          "Resolver los conflictos de fusión en el repo de git"
        ],
        "x": "Herramientas como uv, poetry y pip-tools los generan."
      },
      "6a55a6d2-58c1-4e01-b4b0-3c0d1f8eb1ab": {
        "a": "Cambia una dependencia real por un falso controlable, en este esquema",
        "q": "¿Qué hace el mocking en las pruebas?",
        "wrong": [
          "Acelera el código de producción en condiciones reales",
          "Elimina el código muerto que las pruebas nunca alcanzan",
          "Mide la cobertura de líneas por parte de las pruebas"
        ],
        "x": "unittest.mock.patch evita que las pruebas llamen a API o bases de datos reales."
      },
      "81c33e4f-4c6b-4b8d-a973-200c56df953d": {
        "a": "Ejecuta el código arbitrario que da el usuario",
        "q": "¿Por qué es peligroso `eval(user_input)`?",
        "wrong": [
          "Es lento, sobre todo con entradas de texto largas",
          "Solo funciona con números enteros simples dados aquí",
          "Está obsoleto y se retirará en una versión futura"
        ],
        "x": "Usa ast.literal_eval para analizar literales de Python de forma segura."
      },
      "872b827f-19f3-4d69-b60d-1a6a955069c2": {
        "a": "Patrones inseguros: eval, shell=True, secretos fijos",
        "q": "¿Qué encuentra un linter de seguridad estático como Bandit?",
        "wrong": [
          "Fugas de memoria y funciones lentas halladas al perfilar",
          "Caídas de red que afectan a servicios en producción",
          "Problemas de formato y de estilo en el código dado"
        ],
        "x": "SAST para Python; ejecútalo en CI."
      },
      "9d1d505f-29b4-4486-9360-5204268461f6": {
        "a": "Qué líneas o ramas ejecutaron las pruebas dadas, en este entorno",
        "q": "¿Qué mide la cobertura de pruebas?",
        "wrong": [
          "La velocidad de las pruebas, de principio a fin",
          "El número de errores presentes en el código dado",
          "Una nota global de calidad del código fuente dado"
        ],
        "x": "Una cobertura alta no demuestra corrección, pero una baja muestra los puntos ciegos."
      },
      "a539fa2d-b81a-4c49-af0f-c35aa34bd55d": {
        "a": "Paquetes maliciosos con nombres casi populares",
        "q": "¿Qué es el typosquatting en PyPI?",
        "wrong": [
          "Un linter que marca nombres de paquetes mal escritos",
          "Un espejo de paquetes que copia el índice oficial",
          "Un marco de pruebas para paquetes publicados en PyPI"
        ],
        "x": "Un ataque a la cadena de suministro de software. Revisa bien nombres y editores."
      },
      "fa52262c-9593-4587-b416-3efd8fb27061": {
        "a": "`pip-audit`, contra la base de avisos de seguridad (en este proceso)",
        "q": "¿Qué herramienta audita paquetes instalados en busca de vulnerabilidades conocidas?",
        "wrong": [
          "`pip freeze`, que simplemente enumera paquetes instalados",
          "`pylint`, el linter generalista de calidad de código",
          "`black`, el formateador de código de estilo impuesto"
        ],
        "x": "Revisa las dependencias contra la Python Packaging Advisory Database."
      }
    }
  },
  "py-security-tools": {
    "title": "Python para seguridad y datos",
    "summary": "Sockets, hashing, bibliotecas criptográficas, pandas y creación de herramientas de seguridad.",
    "cards": {
      "9096bdcb-afd0-4581-bfed-579aacb62bfa": {
        "a": "`socket`, el módulo de conexiones de red crudas (en este diseño)",
        "q": "¿Qué módulo estándar abre conexiones TCP/UDP sin procesar?",
        "wrong": [
          "`http`, el módulo de peticiones web de alto nivel aquí",
          "`netlib`, un nombre inventado que no existe en Python",
          "`tcp`, otro nombre que no es un módulo estándar"
        ],
        "x": "`socket.create_connection((host, port), timeout=2)` es la base de una comprobación de puertos."
      },
      "e4bc66c2-4441-45fa-84c9-c8f6aebb2c8c": {
        "a": "`hashlib`, el módulo de resúmenes hash de Python (como se indica)",
        "q": "¿Qué módulo estándar calcula hashes SHA-256?",
        "wrong": [
          "`crypt`, el antiguo módulo Unix de hash de contraseñas",
          "`hmac` solo, que autentica pero no hace hash por sí solo",
          "`secrets`, el módulo de valores aleatorios seguros"
        ],
        "x": "`hashlib.sha256(data).hexdigest()` verifica la integridad de un archivo."
      },
      "12b59eb3-1c20-4982-a4ae-bc88d94dbd65": {
        "a": "`secrets`, diseñado para valores de seguridad aquí",
        "q": "¿Qué módulo debe generar tokens y contraseñas?",
        "wrong": [
          "`random`, el módulo estándar para todos los valores",
          "`uuid1`, que codifica la hora y la dirección MAC",
          "`time`, el reloj del sistema, totalmente predecible"
        ],
        "x": "`random` es predecible y nunca debe usarse para valores de seguridad."
      },
      "fc1c94ab-0614-498e-8f19-9a9826737149": {
        "a": "Con un hash lento y con sal: bcrypt, scrypt, Argon2",
        "q": "¿Cómo deben almacenarse las contraseñas?",
        "wrong": [
          "En SHA-256 simple, rápido de calcular para un atacante",
          "Codificadas en Base64, lo que no es una protección real",
          "Cifradas en AES con una clave fija codificada en"
        ],
        "x": "Los hashes rápidos como SHA-256 solo son fáciles de forzar por fuerza bruta."
      },
      "9512e94f-edea-45f1-9891-c8099df61117": {
        "a": "`cryptography`, la biblioteca moderna de referencia",
        "q": "¿Qué biblioteca es la estándar para criptografía de alto nivel en Python?",
        "wrong": [
          "`pycrypto`, la biblioteca mantenida recomendada",
          "`hashlib`, que solo hace resúmenes, no cifrado de datos",
          "`ssl` solo, que solo cubre las conexiones TLS de red allí"
        ],
        "x": "Su receta Fernet ofrece cifrado simétrico autenticado."
      },
      "d78945fc-bdef-41d9-a667-099186806bf1": {
        "a": "Los ataques de tiempo al comparar secretos aquí, por este medio",
        "q": "¿Qué previene `hmac.compare_digest(a, b)`?",
        "wrong": [
          "Las colisiones de hash entre dos entradas distintas",
          "La inyección SQL en las consultas de la base de datos",
          "Los desbordamientos de búfer en el código nativo"
        ],
        "x": "Toma un tiempo constante, sin importar dónde difieran las cadenas."
      },
      "74974cce-1678-458c-9190-df948fc30a70": {
        "a": "`Scapy`, para crear y capturar paquetes de red",
        "q": "¿Qué biblioteca se usa para crear y capturar paquetes?",
        "wrong": [
          "`pandas`, para analizar tablas y registros en CSV aquí",
          "`requests`, para enviar peticiones HTTP de alto nivel",
          "`flask`, para construir aplicaciones web pequeñas"
        ],
        "x": "Úsala solo en redes que tengas autorización para probar."
      },
      "19a6c878-9a50-4584-811a-ec0cd1ebeb8a": {
        "a": "`pandas`, la referencia del análisis tabular aquí (en la práctica)",
        "q": "¿Qué biblioteca es la estándar para el análisis de datos tabulares?",
        "wrong": [
          "`numpy` solo, para arreglos numéricos de bajo nivel",
          "`tkinter`, para construir interfaces gráficas aquí",
          "`openpyxl`, para leer y escribir archivos de Excel allí"
        ],
        "x": "`read_csv` y luego `groupby` es una forma rápida de resumir registros."
      },
      "1810fc2b-0b1d-4ffd-940e-c0d12eed4208": {
        "a": "Consultas parametrizadas: `execute(sql, (value,))`",
        "q": "¿Cómo previenes la inyección SQL con sqlite3 o psycopg?",
        "wrong": [
          "Escapar las comillas a mano, una por una aquí",
          "Usar f-strings para insertar los valores en el SQL aquí",
          "Pasar la entrada a mayúsculas antes de insertarla"
        ],
        "x": "Nunca construyas SQL con f-strings ni por concatenación."
      },
      "aad7372f-4fdc-4bb2-b8af-a9bc562cfcca": {
        "a": "Escanear sin autorización puede ser ilegal y antiético",
        "q": "¿Por qué las herramientas de escaneo solo deben ejecutarse contra objetivos autorizados?",
        "wrong": [
          "Ralentiza la red para los demás usuarios legítimos",
          "Rompe Python y sus bibliotecas de escaneo instaladas",
          "Necesita privilegios de root en la máquina que escanea la red"
        ],
        "x": "Consigue un alcance y un permiso por escrito antes de cualquier prueba."
      }
    },
    "puzzles": {
      "3c0a2734-acfc-4152-a74f-0ed3245d42b1": {
        "prompt": "Este es el SHA-256 del mensaje. Cambia un solo carácter y observa el hash.",
        "x": "Es el efecto avalancha: un cambio diminuto invierte cerca de la mitad de los bits de salida. Por eso los hashes revelan manipulaciones."
      }
    }
  }
};
