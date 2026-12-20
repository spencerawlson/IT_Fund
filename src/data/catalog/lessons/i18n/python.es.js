// Traducción es (español neutro, registro « tú ») de las lecciones
// de Python (9/9: py-basics … py-security-tools, recorrido
// completo desde el 2026-12-20) — solo fuente de autoría,
// leída por scripts/export-content.mjs. Nunca importar desde el
// código de la aplicación: los cuerpos premium traducidos pasan por
// la API de contenido con derecho de acceso, como el inglés
// (py-basics es la lección gratuita del recorrido: su cuerpo
// traducido entra en el paquete público vía freeLessonContentI18n,
// como net-osi/sec-concepts/lx-cli). Estructura estrictamente
// paralela a ../python.js — lo verifica la prueba de paridad
// src/i18n/lessonI18n.test.js. Los comandos y el código quedan en
// inglés; los comentarios y rótulos se traducen.

/** @type {Record<string, import('../../schema').LessonContent>} */
export default {
  "py-basics": {
    "cheatSheet": [
      [
        "int / float / str / bool",
        "Enteros, decimales, texto, True/False"
      ],
      [
        "None",
        "El objeto «sin valor»; valor de retorno por defecto de las funciones"
      ],
      [
        "// y %",
        "División entera y resto: 7 // 2 = 3, 7 % 2 = 1"
      ],
      [
        "**",
        "Potencia: 2 ** 3 = 8"
      ],
      [
        "int(\"42\")",
        "Convertir texto en número (ValueError si no es válido)"
      ],
      [
        "s[0], s[-1]",
        "Primer y último carácter (indexación desde cero)"
      ],
      [
        "Cadenas inmutables",
        "Los métodos devuelven una cadena nueva; reasigna el resultado"
      ],
      [
        "f\"{x}\"",
        "Insertar cualquier expresión en el texto"
      ]
    ],
    "examples": [
      {
        "code": "print(type(3.0))   # <class 'float'>\nprint(7 / 2)       # 3.5\nprint(7 // 2)      # 3  (división entera)\nprint(7 % 2)       # 1  (resto)\nprint(2 ** 3)      # 8",
        "explanation": "Ejecuta cada línea en un shell de Python (`python` o `python3`) para ver el resultado por ti mismo.",
        "title": "Aritmética y tipos"
      },
      {
        "code": "raw = input(\"How many hosts? \")   # siempre un str\nhosts = int(raw)                  # ValueError si no son dígitos\nprint(f\"Scanning {hosts} hosts, about {hosts * 0.5:.0f} seconds\")",
        "explanation": "Convierte la entrada antes de hacer cálculos con ella y deja que la f-string formatee la salida.",
        "title": "Leer un número e informarlo"
      }
    ],
    "further_reading": [
      {
        "title": "El tutorial de Python",
        "url": "https://docs.python.org/3/tutorial/"
      }
    ],
    "learn": [
      {
        "body": [
          "Cada valor tiene un tipo, y `type(value)` te dice cuál. `42` es un `int`, `3.0` es un `float` (cualquier literal con punto decimal), `\"hi\"` es un `str`, `True` y `False` son `bool`, y `None` es el único valor que significa «nada aquí». Las funciones que no devuelven nada entregan `None`.",
          "Una variable es solo un nombre ligado a un valor: `count = 3`. Python tiene tipado dinámico, así que el mismo nombre puede referirse después a otro tipo, pero el valor en sí siempre tiene un tipo definido."
        ],
        "heading": "Valores, tipos y variables"
      },
      {
        "body": [
          "`+ - * /` funcionan como esperas, y `/` siempre devuelve un `float` (`7 / 2` es `3.5`). La división entera `//` divide y redondea hacia abajo (`7 // 2` es `3`), el módulo `%` da el resto (`7 % 2` es `1`), y `**` eleva a una potencia (`2 ** 3` es `8`).",
          "El módulo es más útil de lo que parece: `n % 2 == 0` comprueba los números pares, y `seconds % 60` convierte una duración en la parte de segundos de un formato minutos:segundos."
        ],
        "heading": "Operadores que usarás constantemente"
      },
      {
        "body": [
          "`input()` siempre devuelve un `str`, aunque el usuario escriba dígitos. Convierte con `int(\"42\")` o `float(\"3.5\")`. Si el texto no es un número válido, `int()` lanza `ValueError`, que aprenderás a manejar en la lección Archivos y errores.",
          "En sentido contrario, `str(42)` da `\"42\"`. Rara vez lo necesitas para mostrar resultados, porque las f-strings convierten por ti."
        ],
        "heading": "Convertir tipos y leer la entrada"
      },
      {
        "body": [
          "Las cadenas son secuencias de caracteres, indexadas desde cero: `\"abc\"[1]` es `\"b\"`. Los índices negativos cuentan desde el final, así que `\"hello\"[-1]` es `\"o\"`. `len(\"hello\")` es `5`.",
          "Las cadenas son inmutables. Métodos como `.upper()` o `.replace()` devuelven una cadena nueva y dejan la original intacta, así que debes asignar el resultado: `name = name.strip()`.",
          "Para construir texto a partir de valores, usa una f-string: `f\"Hi {name}, you have {count} alerts\"`. Cualquier expresión puede ir entre las llaves, incluido el formato como `{ratio:.1%}`."
        ],
        "heading": "Cadenas: indexación, inmutabilidad y f-strings"
      }
    ],
    "overview": [
      "Python es el lenguaje «pegamento» del trabajo en TI y seguridad: scripts cortos renombran mil archivos, analizan un registro de cortafuegos o llaman a una API en la nube. Todo empieza con los valores, las variables que los nombran y los operadores que los combinan.",
      "Esta lección cubre los tipos de datos básicos (`int`, `float`, `str`, `bool` y `None`), la aritmética, incluida la división entera y el módulo, la conversión entre tipos y el trabajo con cadenas: indexación, inmutabilidad y f-strings."
    ]
  },
  "py-flow": {
    "cheatSheet": [
      [
        "elif",
        "El «else if» de Python"
      ],
      [
        "Falsy",
        "False, None, 0, \"\" y las colecciones vacías"
      ],
      [
        "== frente a is",
        "Igualdad de valor frente a identidad (is solo para None)"
      ],
      [
        "range(3)",
        "0, 1, 2 (valor final excluido)"
      ],
      [
        "break / continue",
        "Salir del bucle / saltar a la siguiente pasada"
      ],
      [
        "pass",
        "Marcador de posición que no hace nada"
      ],
      [
        "Sin return",
        "La función devuelve None"
      ],
      [
        "Valores por defecto",
        "def f(x=None); nunca un mutable como []"
      ]
    ],
    "examples": [
      {
        "code": "def severity(failures, threshold=5):\n    if failures == 0:\n        return \"ok\"\n    elif failures < threshold:\n        return \"watch\"\n    else:\n        return \"alert\"\n\nfor user, failures in [(\"amy\", 0), (\"bob\", 3), (\"eve\", 12)]:\n    print(user, severity(failures))",
        "explanation": "Una función contiene la regla; el bucle la aplica a cada usuario.",
        "title": "Clasificar inicios de sesión fallidos"
      },
      {
        "code": "with open(\"auth.log\") as f:     # with: ver la lección Archivos y errores\n    for line in f:\n        if not line.strip():\n            continue      # saltar las líneas en blanco\n        if \"CRITICAL\" in line:\n            print(line)\n            break         # detenerse en la primera entrada crítica\n\ndef add_tag(tag, tags=None):   # no tags=[]\n    tags = [] if tags is None else tags\n    tags.append(tag)\n    return tags",
        "explanation": "Con `tags=[]`, cada llamada añadiría a la misma lista compartida.",
        "title": "break, continue y la trampa del valor por defecto mutable"
      }
    ],
    "further_reading": [
      {
        "title": "Más herramientas de control de flujo — El tutorial de Python",
        "url": "https://docs.python.org/3/tutorial/controlflow.html"
      }
    ],
    "learn": [
      {
        "body": [
          "Python delimita los bloques con sangría, no con llaves. PEP 8 recomienda 4 espacios por nivel; mezclar tabuladores y espacios causa errores. La palabra clave «else if» es `elif`.",
          "Las condiciones no tienen que ser booleanas. Los valores falsy son `False`, `None`, `0`, `\"\"` y las colecciones vacías; todo lo demás es truthy. Por eso `if items:` es la forma idiomática de comprobar que una lista no está vacía.",
          "Usa `==` para comparar valores e `is` para comparar identidad. En la práctica, `is` solo se usa para singletons: escribe `if result is None:`."
        ],
        "heading": "Decisiones: if, elif, else y valores truthy"
      },
      {
        "body": [
          "Un bucle `for` recorre cualquier iterable: una lista, una cadena, un archivo, un diccionario. `range(3)` produce `0, 1, 2`: empieza en 0 y se detiene antes del valor final. Un bucle `while` se repite mientras su condición siga siendo verdadera.",
          "`break` sale de inmediato del bucle más interno, `continue` salta el resto de la pasada actual y pasa a la siguiente, y `pass` no hace nada: es un marcador de posición donde la sintaxis necesita una instrucción."
        ],
        "heading": "Bucles"
      },
      {
        "body": [
          "Define una función con `def name(parameters):` y un cuerpo con sangría. `return` devuelve un valor; una función sin `return` devuelve `None`.",
          "Los parámetros pueden tener valores por defecto: `def greet(name=\"world\"):`. Nunca uses un valor por defecto mutable como `[]` o `{}`: se crea una sola vez, cuando se define la función, y lo comparten todas las llamadas. Usa `None` y crea la lista dentro de la función."
        ],
        "heading": "Funciones"
      },
      {
        "body": [
          "El error de bucle más común es el que nunca termina. Un bucle `while` se repite mientras su condición siga siendo verdadera, así que el cuerpo debe avanzar hacia hacerla falsa: incrementar el contador, consumir el siguiente elemento o salir con `break`. Si un script parece atascado, lo primero que hay que revisar es si la variable del bucle realmente cambia.",
          "Los errores de desfase de uno (off-by-one) son el segundo clásico. `range(5)` produce `0, 1, 2, 3, 4` — cinco valores, pero el último es 4, no 5. Cuando necesitas cada elemento, recorre la lista directamente (`for line in lines:`) en lugar de indexar con `range(len(lines))`; es más corto y no hay índice con el que equivocarse.",
          "No cambies una lista mientras la recorres: quitar elementos desplaza el resto, así que el bucle se salta el siguiente elemento. Construye una lista nueva con los elementos que quieres conservar, o recorre una copia (`for item in items[:]:`). Y recuerda que `=` asigna mientras `==` compara: escribir `if x = 5:` es un `SyntaxError` en Python, que al menos falla ruidosamente en lugar de hacer silenciosamente lo incorrecto."
        ],
        "heading": "Errores comunes: bucles y condiciones"
      }
    ],
    "overview": [
      "Los programas se vuelven útiles cuando toman decisiones y repiten trabajo. El control de flujo es cómo un script decide qué hacer con cada línea de registro, reintenta una solicitud fallida o se detiene cuando encuentra lo que buscaba.",
      "Esta lección cubre `if`/`elif`/`else`, los valores «truthy», los bucles `for` y `while` con `range`, `break`, `continue` y `pass`, y cómo empaquetar la lógica en funciones reutilizables."
    ]
  },
  "py-collections": {
    "cheatSheet": [
      [
        "list",
        "Ordenada, mutable: append, insert, remove"
      ],
      [
        "tuple",
        "Ordenada, inmutable, hashable (puede ser clave de dict)"
      ],
      [
        "set",
        "Elementos únicos, pertenencia O(1)"
      ],
      [
        "dict",
        "Clave → valor, orden de inserción conservado (3.7+)"
      ],
      [
        "d.get(k, default)",
        "Sin KeyError para claves ausentes"
      ],
      [
        "a[1:3]",
        "Corte: inicio incluido, fin excluido"
      ],
      [
        "[f(x) for x in xs]",
        "Comprensión de lista"
      ],
      [
        ".items() / enumerate()",
        "Pares (clave, valor) / pares (índice, elemento)"
      ]
    ],
    "examples": [
      {
        "code": "hits = {}\nfor ip in [\"10.0.0.5\", \"10.0.0.9\", \"10.0.0.5\"]:\n    hits[ip] = hits.get(ip, 0) + 1\n\nfor ip, count in hits.items():\n    print(ip, count)      # 10.0.0.5 2, luego 10.0.0.9 1",
        "explanation": "`get` con un valor por defecto evita un KeyError la primera vez que aparece cada IP.",
        "title": "Contar visitas por IP con un dict"
      },
      {
        "code": "blocked = {\"evil.example\", \"phish.example\"}   # literal de set\nrequests = [\"docs.python.org\", \"phish.example\"]\nflagged = [r for r in requests if r in blocked]\nprint(flagged)   # ['phish.example']",
        "explanation": "Comprobar la pertenencia en un set sigue siendo rápido incluso con millones de entradas.",
        "title": "Pertenencia rápida con un set"
      }
    ],
    "further_reading": [
      {
        "title": "Estructuras de datos — El tutorial de Python",
        "url": "https://docs.python.org/3/tutorial/datastructures.html"
      }
    ],
    "learn": [
      {
        "body": [
          "Una `list` es ordenada y mutable: úsala para secuencias a las que añades elementos y que cambias. Una `tuple` es ordenada pero inmutable: úsala para registros fijos como `(host, port)`. Como las tuplas no pueden cambiar, son hashables y pueden ser claves de diccionario.",
          "Un `set` contiene solo elementos únicos; añadir un duplicado no hace nada, y las pruebas de pertenencia (`x in s`) son O(1) en promedio. Un `dict` asigna claves a valores y conserva el orden de inserción desde Python 3.7.",
          "Las claves de un diccionario deben ser hashables, y por eso una lista no puede ser clave: podría cambiar después de almacenarse. Conviértela primero en tupla."
        ],
        "heading": "Cuatro colecciones, cuatro trabajos"
      },
      {
        "body": [
          "`my_list.append(x)` añade un elemento al final; `extend` añade cada elemento de otro iterable. `d[\"k\"]` lanza `KeyError` si falta la clave, mientras que `d.get(\"k\", 0)` devuelve el valor por defecto.",
          "Los cortes toman un rango: `nums[1:3]` incluye el índice 1 y excluye el índice 3, así que `[10, 20, 30, 40][1:3]` es `[20, 30]`. `nums[::-1]` invierte una lista."
        ],
        "heading": "Trabajar con listas y dicts"
      },
      {
        "body": [
          "Una comprensión de lista construye una lista desde un bucle en una sola expresión: `[x * 2 for x in range(3)]` es `[0, 2, 4]`. Añade un filtro con `if`: `[ip for ip in ips if ip.startswith(\"10.\")]`. Las comprensiones de dict y set usan `{}`.",
          "Recorre juntas las claves y los valores de un dict con `for k, v in d.items():`. Cuando también necesitas la posición, usa `for i, item in enumerate(items):` en lugar de `range(len(items))`."
        ],
        "heading": "Comprensiones y bucles idiomáticos"
      }
    ],
    "overview": [
      "Los datos reales vienen en grupos: una lista de direcciones IP, una correspondencia de usuarios a roles, un conjunto de dominios bloqueados. Elegir la colección correcta hace el código más simple y, a menudo, drásticamente más rápido.",
      "Esta lección compara las cuatro colecciones integradas (`list`, `tuple`, `set`, `dict`) y luego cubre los cortes (slices), las comprensiones y las ayudas de bucle `enumerate` y `.items()`."
    ]
  },
  "py-files-errors": {
    "cheatSheet": [
      [
        "with open(...) as f",
        "El archivo se cierra automáticamente, incluso con error"
      ],
      [
        "FileNotFoundError",
        "Se lanza al abrir un archivo ausente"
      ],
      [
        "finally",
        "Siempre se ejecuta: código de limpieza"
      ],
      [
        "except: desnudo",
        "Evitar: oculta todos los errores, incluso Ctrl+C"
      ],
      [
        "raise ValueError(\"...\")",
        "Señalar un error desde tu propio código"
      ],
      [
        "__name__ == \"__main__\"",
        "Solo se ejecuta al lanzarlo directamente"
      ],
      [
        "venv + requirements.txt",
        "Dependencias aisladas y reproducibles"
      ],
      [
        "pickle con datos no confiables",
        "Puede ejecutar código; usa JSON en su lugar"
      ]
    ],
    "examples": [
      {
        "code": "import json\nfrom pathlib import Path\n\ndef load_config(path=\"config.json\"):\n    try:\n        with open(Path(path)) as f:\n            return json.load(f)\n    except FileNotFoundError:\n        return {\"retries\": 3}          # valor por defecto sensato\n    except json.JSONDecodeError as e:\n        raise ValueError(f\"Bad config: {e}\") from e\n\nif __name__ == \"__main__\":\n    print(load_config())",
        "explanation": "Cada fallo esperado se maneja de forma específica; cualquier cosa inesperada sigue aflorando como error.",
        "title": "Leer un archivo de configuración a la defensiva"
      },
      {
        "code": "python -m venv .venv\nsource .venv/bin/activate        # Windows: .venv\\Scripts\\activate\npip install requests\npip freeze > requirements.txt",
        "explanation": "Cualquiera puede recrear el entorno después con `pip install -r requirements.txt`.",
        "title": "Preparar un proyecto aislado"
      }
    ],
    "further_reading": [
      {
        "title": "Entrada y salida — El tutorial de Python",
        "url": "https://docs.python.org/3/tutorial/inputoutput.html"
      },
      {
        "title": "Errores y excepciones — El tutorial de Python",
        "url": "https://docs.python.org/3/tutorial/errors.html"
      }
    ],
    "learn": [
      {
        "body": [
          "Abre los archivos con `with open(path) as f:`. El bloque `with` usa un administrador de contexto que cierra el archivo automáticamente cuando el bloque termina, incluso si ocurre un error dentro.",
          "El módulo `pathlib` ofrece rutas orientadas a objetos que funcionan en todos los sistemas operativos: `Path(\"logs\") / \"app.log\"`, `path.exists()`, `path.read_text()`. Para datos estructurados, el módulo `json` convierte entre texto JSON y objetos de Python con `json.loads` y `json.dumps`."
        ],
        "heading": "Archivos y administradores de contexto"
      },
      {
        "body": [
          "Los errores se lanzan como excepciones. Abrir un archivo ausente lanza `FileNotFoundError` (una subclase de `OSError`); las conversiones inválidas lanzan `ValueError`. Maneja las que esperas con `try`/`except SpecificError:`.",
          "Evita un `except:` desnudo. Se traga todos los errores, incluido `KeyboardInterrupt` cuando pulsas Ctrl+C, y oculta errores de programación. Un bloque `finally` siempre se ejecuta, haya habido excepción o no, lo que lo convierte en el lugar para la limpieza.",
          "Señala problemas en tu propio código con `raise ValueError(\"port must be 1-65535\")`, eligiendo la excepción integrada más específica o tu propia subclase."
        ],
        "heading": "Excepciones"
      },
      {
        "body": [
          "Cada archivo `.py` es un módulo que puedes importar. El código bajo `if __name__ == \"__main__\":` solo se ejecuta cuando el archivo se ejecuta directamente, no cuando se importa, así que un archivo puede ser a la vez una biblioteca reutilizable y un script.",
          "Un entorno virtual aísla las dependencias de un proyecto del Python del sistema: `python -m venv .venv`, actívalo y luego `pip install`. Enumera las dependencias en `requirements.txt` y fija las versiones para que cada instalación sea reproducible."
        ],
        "heading": "Módulos, __main__ y entornos virtuales"
      },
      {
        "body": [
          "`pickle` puede serializar casi cualquier objeto de Python, pero `pickle.load` sobre datos no confiables puede ejecutar código arbitrario: una vulnerabilidad de deserialización insegura. Para todo lo que cruce un límite de confianza, usa JSON."
        ],
        "heading": "Formatos de datos seguros"
      }
    ],
    "overview": [
      "La automatización vive de archivos: registros que analizar, informes que escribir, configuraciones que leer. También tiene que sobrevivir al mundo real, donde faltan archivos y la entrada está mal formada. Un script que se cae a mitad de un trabajo por lotes es peor que ningún script.",
      "Esta lección cubre leer y escribir archivos de forma segura, manejar y lanzar excepciones, organizar el código en módulos, aislar dependencias con entornos virtuales y elegir un formato de datos seguro."
    ]
  },
  "py-oop": {
    "cheatSheet": [
      [
        "self",
        "La instancia sobre la que se llamó al método"
      ],
      [
        "__init__",
        "Inicializa una instancia nueva"
      ],
      [
        "__repr__ / __str__",
        "Vista del desarrollador / vista amable para el usuario"
      ],
      [
        "class B(A): super()",
        "Heredar y llamar al padre"
      ],
      [
        "@dataclass",
        "Genera __init__, __repr__, __eq__"
      ],
      [
        "@staticmethod / @classmethod",
        "Sin self ni cls / recibe cls"
      ],
      [
        "yield",
        "Crea un generador perezoso"
      ],
      [
        "@decorator",
        "Envuelve una función para añadir comportamiento"
      ],
      [
        "snake_case / CapWords",
        "Funciones y variables / clases"
      ]
    ],
    "examples": [
      {
        "code": "from dataclasses import dataclass\n\n@dataclass\nclass Host:\n    ip: str\n    port: int = 22\n\n    @classmethod\n    def from_string(cls, text: str) -> \"Host\":\n        ip, port = text.split(\":\")\n        return cls(ip, int(port))\n\nprint(Host.from_string(\"10.0.0.1:2222\"))   # Host(ip='10.0.0.1', port=2222)",
        "explanation": "La dataclass generó `__init__` y `__repr__`; el método de clase analiza un formato de entrada común.",
        "title": "Una dataclass con un constructor alternativo"
      },
      {
        "code": "import functools, time\n\ndef timed(func):\n    @functools.wraps(func)\n    def wrapper(*args, **kwargs):\n        start = time.perf_counter()\n        try:\n            return func(*args, **kwargs)\n        finally:\n            print(f\"{func.__name__} took {time.perf_counter() - start:.3f}s\")\n    return wrapper\n\ndef errors(path):\n    with open(path) as f:\n        for line in f:\n            if \"ERROR\" in line:\n                yield line.rstrip()\n\n@timed\ndef count_errors(path):\n    return sum(1 for _ in errors(path))",
        "explanation": "El generador transmite las líneas coincidentes; el decorador añade la temporización sin tocar `count_errors`.",
        "title": "Un generador y un decorador"
      }
    ],
    "further_reading": [
      {
        "title": "Clases — El tutorial de Python",
        "url": "https://docs.python.org/3/tutorial/classes.html"
      }
    ],
    "learn": [
      {
        "body": [
          "Una clase es un plano; cada objeto creado a partir de ella es una instancia. `__init__` inicializa los atributos de una instancia nueva, y cada método recibe la instancia sobre la que se llamó como primer parámetro, llamado `self` por convención.",
          "Los métodos con doble guion bajo (métodos «dunder») se conectan con la sintaxis de Python. `__repr__` controla cómo aparece un objeto para los desarrolladores (en el shell y en los registros) y debe ser inequívoco; `__str__` es la forma más amable para los usuarios finales; `__eq__` define `==`.",
          "`@dataclass` escribe `__init__`, `__repr__` y `__eq__` por ti a partir de campos anotados, lo que es ideal para clases que solo contienen datos."
        ],
        "heading": "Clases, self y métodos dunder"
      },
      {
        "body": [
          "La herencia permite que una clase reutilice y extienda otra: `class Admin(User):` obtiene todos los métodos de `User`, y `super().__init__(...)` llama a la versión del padre. Prefiere jerarquías pequeñas; la composición (un objeto que contiene otro) suele ser más clara.",
          "`@staticmethod` define un método que no recibe ni `self` ni `cls`, una función simple agrupada con la clase. `@classmethod` recibe la propia clase como `cls`, lo que viene bien para constructores alternativos como `Host.from_string(\"10.0.0.1:22\")`."
        ],
        "heading": "Herencia y tipos de métodos"
      },
      {
        "body": [
          "Una función generadora usa `yield` en lugar de `return`, produciendo valores de forma perezosa, uno a uno. Puede procesar un archivo enorme o un flujo interminable sin cargar todo en memoria.",
          "Un decorador es una función que envuelve otra función para añadir comportamiento: temporización, registro, reintentos, controles de acceso. Escribir `@login_required` encima de un `def` lo envuelve sin editar su cuerpo.",
          "`lambda x: x * 2` crea una pequeña función anónima a partir de una expresión, casi siempre como clave de ordenación: `sorted(users, key=lambda u: u.age)`."
        ],
        "heading": "Generadores, decoradores y lambdas"
      },
      {
        "body": [
          "Las anotaciones de tipo como `def f(x: int) -> str:` documentan la intención y permiten que herramientas como mypy y tu IDE detecten errores pronto. No se aplican en tiempo de ejecución.",
          "Nomenclatura PEP 8: `snake_case` para funciones y variables, `CapWords` (PascalCase) para clases, `UPPER_CASE` para constantes."
        ],
        "heading": "Anotaciones de tipo y estilo"
      }
    ],
    "overview": [
      "Cuando los scripts crecen hasta convertirse en herramientas, necesitas formas de modelar cosas (un host, un hallazgo, un usuario) y de reutilizar comportamiento sin copiar código. La programación orientada a objetos y algunas funciones pythonic hacen que el código grande sea legible y comprobable.",
      "Esta lección cubre las clases y `self`, `__init__` y los métodos dunder, la herencia, las dataclasses, los métodos estáticos y de clase, los generadores, los decoradores, las lambdas, las anotaciones de tipo y la nomenclatura de PEP 8."
    ]
  },
  "py-automation": {
    "cheatSheet": [
      [
        "requests.get(url, timeout=5)",
        "Llamada HTTP; define siempre un timeout"
      ],
      [
        "2xx / 3xx / 4xx / 5xx",
        "Éxito / redirección / error del cliente / error del servidor"
      ],
      [
        "subprocess.run([...])",
        "Ejecutar un comando; pasar los argumentos como lista"
      ],
      [
        "shell=True + entrada del usuario",
        "Riesgo de inyección de comandos"
      ],
      [
        "re + r\"...\"",
        "Expresiones regulares; las cadenas crudas conservan las barras"
      ],
      [
        "csv.DictReader",
        "Filas como dicts indexados por el encabezado"
      ],
      [
        "os.environ[\"KEY\"]",
        "Secretos del entorno, nunca en el código"
      ],
      [
        "argparse / logging",
        "Opciones CLI con --help / diagnóstico por niveles"
      ],
      [
        "paramiko / netmiko",
        "SSH a servidores / equipos de red"
      ]
    ],
    "examples": [
      {
        "code": "import os, requests\n\nresp = requests.get(\n    \"https://api.example.com/v1/alerts\",\n    headers={\"Authorization\": f\"Bearer {os.environ['API_KEY']}\"},\n    timeout=5,\n)\nresp.raise_for_status()           # 4xx/5xx -> excepción\nfor alert in resp.json()[\"alerts\"]:\n    print(alert[\"id\"], alert[\"severity\"])",
        "explanation": "Sin clave en el código, sin solicitud sin timeout, sin fallo silencioso ante un estado de error.",
        "title": "Consultar una API con timeout y un secreto del entorno"
      },
      {
        "code": "import argparse, logging, re\n\nIPV4 = re.compile(r\"\\b(?:\\d{1,3}\\.){3}\\d{1,3}\\b\")\n\ndef main():\n    parser = argparse.ArgumentParser(description=\"List unique IPs in a log\")\n    parser.add_argument(\"logfile\")\n    parser.add_argument(\"-v\", \"--verbose\", action=\"store_true\")\n    args = parser.parse_args()\n    logging.basicConfig(level=logging.DEBUG if args.verbose else logging.INFO)\n\n    with open(args.logfile) as f:\n        ips = {ip for line in f for ip in IPV4.findall(line)}\n    logging.info(\"found %d unique IPs\", len(ips))\n    for ip in sorted(ips):\n        print(ip)\n\nif __name__ == \"__main__\":\n    main()",
        "explanation": "Ejecútalo con `python ips.py auth.log -v`; `python ips.py --help` se documenta solo.",
        "title": "Una pequeña herramienta de registros con argparse, regex y logging"
      }
    ],
    "further_reading": [
      {
        "title": "Requests — HTTP para humanos",
        "url": "https://requests.readthedocs.io/en/stable/"
      },
      {
        "title": "Guía práctica de logging",
        "url": "https://docs.python.org/3/howto/logging.html"
      },
      {
        "title": "argparse — Analizador de opciones de línea de comandos",
        "url": "https://docs.python.org/3/library/argparse.html"
      }
    ],
    "learn": [
      {
        "body": [
          "`requests` es la biblioteca de facto para HTTP: `requests.get(url, timeout=5)` y luego `.json()` para el cuerpo. Define siempre un tiempo de espera (timeout), o un servidor colgado puede colgar tu script para siempre.",
          "Revisa el código de estado: 2xx significa éxito, 3xx una redirección, 4xx un error del cliente (solicitud incorrecta, no autorizado, no encontrado) y 5xx un error del servidor. `response.raise_for_status()` convierte los 4xx y 5xx en excepciones.",
          "Las claves de API nunca pertenecen al código. Léelas de una variable de entorno (`os.environ[\"API_KEY\"]`) o de un administrador de secretos. Una clave confirmada en git permanece en el historial y debe rotarse."
        ],
        "heading": "Llamar a API"
      },
      {
        "body": [
          "`subprocess.run([\"ping\", \"-c\", \"1\", host], capture_output=True, text=True)` ejecuta un programa con sus argumentos pasados como lista. Cada elemento es un argumento, así que nada lo interpreta un shell.",
          "Pasar una cadena con `shell=True` y entrada del usuario permite la inyección de comandos: un «nombre de host» de `8.8.8.8; rm -rf /` se convierte en dos comandos. Usa la forma de lista y valida la entrada."
        ],
        "heading": "Ejecutar comandos de forma segura"
      },
      {
        "body": [
          "El módulo `re` encuentra patrones: `re.findall(r\"\\d+\\.\\d+\\.\\d+\\.\\d+\", log)` extrae cadenas tipo IPv4 de un registro. Escribe los patrones como cadenas crudas (`r\"...\"`) para que Python no interprete las barras invertidas antes de que `re` las vea.",
          "El módulo `csv` maneja correctamente las comillas y las comas dentro de los campos. `csv.DictReader` da cada fila como un diccionario indexado por el encabezado, lo que se lee mucho mejor que los índices numéricos de columna."
        ],
        "heading": "Analizar texto: regex y CSV"
      },
      {
        "body": [
          "`argparse` convierte los valores codificados en opciones de línea de comandos y genera `--help` automáticamente. `logging` sustituye a `print()` para el diagnóstico, con niveles (DEBUG, INFO, WARNING, ERROR) que puedes filtrar y manejadores que escriben en archivos.",
          "Para servidores y equipos de red, `paramiko` ofrece SSH, y `netmiko` se construye sobre él con manejo específico de cada fabricante para conmutadores y enrutadores."
        ],
        "heading": "Del script a la herramienta"
      }
    ],
    "overview": [
      "Aquí es donde Python se paga solo: hablar con API web, ejecutar comandos del sistema, extraer indicadores de los registros y convertir un script único en una herramienta que los compañeros pueden usar.",
      "Esta lección cubre HTTP con `requests`, el uso seguro de `subprocess`, las expresiones regulares, el análisis de CSV, el manejo de secretos, la automatización SSH, los argumentos de línea de comandos y un registro adecuado."
    ]
  },
  "py-concurrency": {
    "cheatSheet": [
      [
        "GIL",
        "Un solo hilo ejecuta bytecode de Python a la vez (CPython)"
      ],
      [
        "Ligado a E/S",
        "Hilos o asyncio"
      ],
      [
        "Ligado a la CPU",
        "multiprocessing / ProcessPoolExecutor"
      ],
      [
        "await",
        "Suspender esta corrutina; el bucle ejecuta otras"
      ],
      [
        "Condición de carrera",
        "El resultado depende del momento; bloqueos o no compartir"
      ],
      [
        "cProfile",
        "Encontrar adónde va el tiempo antes de optimizar"
      ],
      [
        "x in set",
        "O(1) en promedio (una lista es O(n))"
      ],
      [
        "lru_cache",
        "Memorizar llamadas repetidas"
      ],
      [
        "Generadores / iteración de archivos",
        "Procesar datos grandes línea por línea"
      ]
    ],
    "examples": [
      {
        "code": "from concurrent.futures import ThreadPoolExecutor\nimport requests\n\ndef status(url):\n    try:\n        return url, requests.head(url, timeout=5).status_code\n    except requests.RequestException as e:\n        return url, type(e).__name__\n\nurls = [\"https://example.com\", \"https://python.org\"]\nwith ThreadPoolExecutor(max_workers=20) as pool:\n    for url, result in pool.map(status, urls):\n        print(url, result)",
        "explanation": "Los trabajadores devuelven resultados en lugar de escribir en un estado compartido, así que no hace falta ningún bloqueo.",
        "title": "Ligado a E/S: comprobar muchas URL con un grupo de hilos"
      },
      {
        "code": "from concurrent.futures import ProcessPoolExecutor\nimport hashlib, pathlib\n\ndef sha256(path):\n    h = hashlib.sha256()\n    with open(path, \"rb\") as f:\n        for chunk in iter(lambda: f.read(1 << 20), b\"\"):\n            h.update(chunk)\n    return path.name, h.hexdigest()\n\nif __name__ == \"__main__\":\n    files = list(pathlib.Path(\"evidence\").glob(\"*\"))\n    with ProcessPoolExecutor() as pool:\n        for name, digest in pool.map(sha256, files):\n            print(digest, name)",
        "explanation": "La guarda `__main__` es obligatoria para los grupos de procesos en Windows y macOS.",
        "title": "Ligado a la CPU: aplicar hash a archivos en cada núcleo"
      }
    ],
    "further_reading": [
      {
        "title": "concurrent.futures — Lanzar tareas en paralelo",
        "url": "https://docs.python.org/3/library/concurrent.futures.html"
      },
      {
        "title": "threading — Paralelismo basado en hilos",
        "url": "https://docs.python.org/3/library/threading.html"
      }
    ],
    "learn": [
      {
        "body": [
          "CPython tiene un Global Interpreter Lock (GIL): solo un hilo ejecuta bytecode de Python a la vez. CPython 3.13 y versiones posteriores también ofrecen una compilación experimental sin hilos bloqueados (free-threaded) sin él, pero la compilación por defecto todavía tiene el GIL.",
          "El trabajo ligado a E/S (solicitudes de red, lecturas de disco, llamadas a bases de datos) pasa la mayor parte del tiempo esperando, y los hilos liberan el GIL mientras esperan. Por tanto, los hilos o `asyncio` lo aceleran bien.",
          "El trabajo ligado a la CPU (hash, compresión, cálculo intensivo) está limitado por el GIL, así que usa `multiprocessing` o `ProcessPoolExecutor`: los procesos separados tienen cada uno su intérprete y su GIL, así que usan varios núcleos."
        ],
        "heading": "El GIL y los dos tipos de trabajo"
      },
      {
        "body": [
          "`concurrent.futures.ThreadPoolExecutor` ofrece un grupo de hilos trabajadores con una API simple de `submit`/`map`; `ProcessPoolExecutor` ofrece la misma API con procesos. Empieza con estos antes de recurrir a módulos de nivel más bajo.",
          "`asyncio` ejecuta muchas tareas en un solo hilo con un bucle de eventos. Dentro de un `async def`, `await` suspende esa corrutina hasta que termina la operación esperada, y el bucle ejecuta otras tareas mientras tanto. Escala a miles de conexiones simultáneas, pero cada biblioteca del camino debe ser compatible con lo asíncrono."
        ],
        "heading": "Hilos, procesos y asyncio en la práctica"
      },
      {
        "body": [
          "Una condición de carrera ocurre cuando el resultado depende del momento impredecible del acceso simultáneo a un estado compartido, por ejemplo dos hilos que leen un contador, le suman uno y lo escriben de nuevo. Protege el estado compartido con un `threading.Lock`, o mejor, evita compartir: haz que los trabajadores devuelvan resultados y combínalos al final."
        ],
        "heading": "Condiciones de carrera"
      },
      {
        "body": [
          "Perfila antes de cambiar nada: `python -m cProfile -s cumtime script.py` muestra adónde va realmente el tiempo. La corrección suele ser una estructura de datos, no la concurrencia. `x in my_set` es O(1) en promedio mientras que `x in my_list` es O(n), así que convertir una lista en set puede convertir minutos en milisegundos.",
          "`functools.lru_cache` memoriza los resultados de una función pura para argumentos repetidos. Para entradas grandes, procesa en flujo con generadores: iterar sobre un objeto de archivo lo lee línea por línea, así que un registro de 10 GB nunca tiene que caber en memoria."
        ],
        "heading": "Medir y luego optimizar"
      }
    ],
    "overview": [
      "Escanear un /16, obtener datos de 500 API o aplicar hash a una imagen de disco chocan con el mismo muro: hacer las cosas de una en una es lento. La concurrencia ayuda, pero solo si eliges la herramienta correcta para el tipo de trabajo.",
      "Esta lección explica el GIL, cuándo usar hilos, procesos o asyncio, cómo ocurren las condiciones de carrera y cómo medir y corregir el rendimiento con perfilado, las estructuras de datos adecuadas, la caché y el procesamiento en flujo."
    ]
  },
  "py-testing-packaging": {
    "cheatSheet": [
      [
        "pytest",
        "assert simple, fixtures, parametrize"
      ],
      [
        "Fixture",
        "Preparación inyectada; yield para la limpieza"
      ],
      [
        "mock.patch",
        "Sustituir una dependencia real por una falsa"
      ],
      [
        "Cobertura",
        "Lo que se ejecutó, no si es correcto"
      ],
      [
        "pyproject.toml",
        "Metadatos modernos del paquete (PEP 621)"
      ],
      [
        "Archivo de bloqueo",
        "Versiones exactas fijadas para instalaciones reproducibles"
      ],
      [
        "pip-audit",
        "Dependencias con vulnerabilidades conocidas"
      ],
      [
        "Typosquatting",
        "Nombres de paquetes maliciosos que se parecen a los reales"
      ],
      [
        "Bandit",
        "SAST de Python: eval, shell=True, secretos"
      ],
      [
        "eval(user_input)",
        "Ejecución de código arbitrario; usa ast.literal_eval"
      ]
    ],
    "examples": [
      {
        "code": "# test_scanner.py\nimport pytest\nfrom unittest.mock import patch\nfrom scanner import is_valid_port, fetch_banner\n\n@pytest.mark.parametrize(\"port,ok\", [(22, True), (0, False), (70000, False)])\ndef test_is_valid_port(port, ok):\n    assert is_valid_port(port) is ok\n\n@pytest.fixture\ndef fake_socket():\n    with patch(\"scanner.socket.create_connection\") as conn:\n        conn.return_value.recv.return_value = b\"SSH-2.0-OpenSSH_9.6\"\n        yield conn\n\ndef test_fetch_banner(fake_socket):\n    assert fetch_banner(\"10.0.0.1\", 22).startswith(\"SSH-2.0\")",
        "explanation": "Supone que `fetch_banner` llama a `socket.create_connection(...)` y luego a `.recv()`. Sin tráfico de red real: la fixture sustituye la llamada al socket, y la limpieza ocurre después del `yield`.",
        "title": "Fixtures, parametrize y mocking"
      },
      {
        "code": "pytest --cov=scanner --cov-report=term-missing\npip-audit\nbandit -r scanner/",
        "explanation": "Ejecuta los tres en cada pull request: pruebas con cobertura, dependencias con vulnerabilidades conocidas y patrones de código inseguros.",
        "title": "Puerta de calidad para CI"
      }
    ],
    "further_reading": [
      {
        "title": "Documentación de pytest",
        "url": "https://docs.pytest.org/en/stable/"
      },
      {
        "title": "Empaquetar proyectos de Python — Guía del usuario de empaquetado de Python",
        "url": "https://packaging.python.org/en/latest/tutorials/packaging-projects/"
      }
    ],
    "learn": [
      {
        "body": [
          "pytest es el marco de pruebas de Python más usado. Las pruebas son funciones simples llamadas `test_*` que usan instrucciones `assert` ordinarias, y pytest explica exactamente qué difería cuando una falla. `@pytest.mark.parametrize` ejecuta una prueba con muchas entradas.",
          "Una fixture es código de preparación reutilizable que pytest inyecta en cualquier prueba que la nombre como parámetro. Una fixture puede hacer `yield` de su valor y ejecutar código de limpieza después de que la prueba termina.",
          "El mocking sustituye una dependencia real por una falsa y controlable. `unittest.mock.patch` evita que las pruebas llamen a API, bases de datos o relojes reales, lo que las mantiene rápidas y repetibles."
        ],
        "heading": "Probar con pytest"
      },
      {
        "body": [
          "La cobertura mide qué líneas o ramas ejecutaron tus pruebas. Una cobertura alta no demuestra que el código sea correcto, ya que una prueba puede ejecutar una línea sin comprobar su resultado, pero una cobertura baja muestra claramente los puntos ciegos."
        ],
        "heading": "Cobertura"
      },
      {
        "body": [
          "`pyproject.toml` es el archivo estándar moderno para los metadatos del paquete y la configuración de compilación (PEP 517, 518 y 621), y sustituye la mayoría de los usos de `setup.py`.",
          "Un archivo de bloqueo fija la versión exacta de cada dependencia, incluidas las indirectas, así que las instalaciones son reproducibles y una versión nueva comprometida no puede colarse sin ser notada. Herramientas como uv, poetry y pip-tools los generan."
        ],
        "heading": "Empaquetado e instalaciones reproducibles"
      },
      {
        "body": [
          "`pip-audit` revisa los paquetes instalados contra la Python Packaging Advisory Database de vulnerabilidades conocidas. El typosquatting es un ataque a la cadena de suministro en el que paquetes maliciosos usan nombres cercanos a los populares (`reqeusts` en lugar de `requests`), así que revisa nombres y editores.",
          "Bandit es un linter de seguridad estático (SAST) para Python. Marca patrones inseguros como `eval`, `shell=True` y secretos codificados; ejecútalo en CI. Nunca llames a `eval()` con entrada del usuario: ejecuta código arbitrario. Usa `ast.literal_eval` para analizar literales de Python de forma segura."
        ],
        "heading": "Comprobaciones de seguridad"
      }
    ],
    "overview": [
      "Una herramienta de la que dependen otros necesita pruebas que demuestren que funciona, una forma limpia de instalarla y dependencias en las que puedas confiar. Los ataques a la cadena de suministro contra PyPI son reales, y las herramientas de seguridad sin probar fallan justo cuando importa.",
      "Esta lección cubre pytest, las fixtures y el mocking, la cobertura, el empaquetado moderno con `pyproject.toml` y archivos de bloqueo (lock files), y las comprobaciones de seguridad que todo proyecto de Python debería ejecutar."
    ]
  },
  "py-security-tools": {
    "cheatSheet": [
      [
        "socket.create_connection",
        "Conexión TCP con tiempo de espera: comprobación de puertos"
      ],
      [
        "hashlib.sha256",
        "Integridad de archivos y evidencias"
      ],
      [
        "bcrypt / scrypt / Argon2",
        "Almacenamiento de contraseñas (lento, con sal)"
      ],
      [
        "secrets",
        "Tokens y contraseñas (nunca random)"
      ],
      [
        "cryptography (Fernet)",
        "Cifrado simétrico autenticado"
      ],
      [
        "hmac.compare_digest",
        "Comparación de secretos en tiempo constante"
      ],
      [
        "Scapy",
        "Crear y capturar paquetes (solo redes autorizadas)"
      ],
      [
        "pandas",
        "read_csv, groupby: resúmenes rápidos de registros"
      ],
      [
        "execute(sql, (value,))",
        "Consulta parametrizada: detiene la inyección SQL"
      ]
    ],
    "examples": [
      {
        "code": "import socket\n\ndef is_open(host, port, timeout=2.0):\n    try:\n        with socket.create_connection((host, port), timeout=timeout):\n            return True\n    except OSError:\n        return False\n\n# Solo contra hosts que tengas autorización para probar\nfor port in (22, 80, 443):\n    print(port, is_open(\"127.0.0.1\", port))",
        "explanation": "Un tiempo de espera lo mantiene rápido, y el bloque `with` cierra cada conexión de inmediato.",
        "title": "Una comprobación de puertos mínima y educada"
      },
      {
        "code": "import hmac, secrets, sqlite3\n\ntoken = secrets.token_urlsafe(32)            # no random.random()\n\ndef token_ok(supplied: str) -> bool:\n    return hmac.compare_digest(supplied, token)\n\ndb = sqlite3.connect(\"users.db\")\nname = input(\"user: \")\nrows = db.execute(\"SELECT id, role FROM users WHERE name = ?\", (name,)).fetchall()",
        "explanation": "Aleatoriedad segura, comparación en tiempo constante y una consulta parametrizada: tres de las correcciones más comunes en revisiones de código reales.",
        "title": "Tokens, comprobaciones en tiempo constante y SQL seguro"
      }
    ],
    "further_reading": [
      {
        "title": "secrets — Generar números aleatorios seguros",
        "url": "https://docs.python.org/3/library/secrets.html"
      },
      {
        "title": "sqlite3 — Interfaz DB-API 2.0 para bases de datos SQLite",
        "url": "https://docs.python.org/3/library/sqlite3.html"
      }
    ],
    "learn": [
      {
        "body": [
          "El módulo `socket` abre conexiones TCP y UDP sin procesar. Que `socket.create_connection((host, port), timeout=2)` tenga éxito significa que el puerto está abierto, y esa es la base de una comprobación simple de puertos. Scapy crea y captura paquetes arbitrarios para un trabajo más profundo con protocolos.",
          "`hashlib` calcula resúmenes: `hashlib.sha256(data).hexdigest()` produce la huella que comparas con el hash publicado por el proveedor para verificar una descarga o preservar la integridad de una evidencia."
        ],
        "heading": "Redes e integridad"
      },
      {
        "body": [
          "Nunca almacenes contraseñas con un hash rápido como SHA-256 solo: los atacantes pueden probar miles de millones de intentos por segundo. Usa un algoritmo lento y con sal diseñado para contraseñas: bcrypt, scrypt o Argon2.",
          "Genera tokens, claves de API y contraseñas con el módulo `secrets`. El módulo `random` es predecible y nunca debe usarse para valores de seguridad.",
          "Para cifrar, usa la biblioteca `cryptography`. Su receta Fernet ofrece cifrado simétrico autenticado con valores por defecto sensatos, para que no tengas que ensamblar las primitivas tú mismo.",
          "Al comparar secretos como tokens o HMAC, usa `hmac.compare_digest(a, b)`. Un `==` normal se detiene en el primer carácter diferente, y esa diferencia de tiempo puede filtrar el secreto byte a byte."
        ],
        "heading": "Contraseñas, tokens y cifrado"
      },
      {
        "body": [
          "pandas es la biblioteca de referencia para el análisis tabular: `pd.read_csv(\"auth.csv\")` y luego `groupby` y `value_counts` resumen miles de filas de registros en una o dos líneas.",
          "Prevén la inyección SQL con consultas parametrizadas: `cursor.execute(\"SELECT * FROM users WHERE name = ?\", (name,))`. El controlador envía el valor separado del SQL, así la entrada nunca puede cambiar la consulta. Nunca construyas SQL con f-strings ni por concatenación."
        ],
        "heading": "Datos y bases de datos"
      },
      {
        "body": [
          "Escanear o sondear sistemas que no posees o para los que no tienes permiso escrito de prueba puede ser ilegal, y viola códigos de ética profesionales como el de ISC2. Consigue un alcance por escrito antes de ejecutar estas herramientas contra cualquier cosa que no sea tu propio laboratorio."
        ],
        "heading": "La autorización primero"
      }
    ],
    "overview": [
      "Los equipos de seguridad crean herramientas pequeñas constantemente: un comprobador de puertos, un verificador de hashes, un resumidor de registros. La biblioteca estándar de Python cubre casi todo, y unas pocas bibliotecas conocidas llenan los huecos, pero solo si usas correctamente las partes sensibles para la seguridad.",
      "Esta lección cubre sockets, hashing y almacenamiento de contraseñas, aleatoriedad segura, la biblioteca cryptography, la comparación en tiempo constante, la creación de paquetes, pandas para el análisis de registros, la prevención de inyección SQL y la ética de las pruebas."
    ]
  }
};
