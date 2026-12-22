// Traducción al español neutro (registro « tú ») de los decks de Git
// (8 decks, 80 tarjetas, 2 rompecabezas) — tranche de tarjetas del
// 2026-12-19, que completa el recorrido Git en fr/es (lecciones +
// tarjetas). FUENTE DE AUTORÍA ÚNICAMENTE: leída por
// scripts/export-content.mjs vía cardsI18n.js; nunca importar desde el
// código de la aplicación (las respuestas premium no deben entrar en
// el paquete público). Regla del UUID compartido: cada traducción
// recubre el UUID inglés de la misma tarjeta/rompecabezas (el progreso
// se clavea por UUID), nunca un UUID nuevo ni un rev aumentado.
// Comandos, rutas y acrónimos quedan en inglés
// (docs/LOCALIZATION-GLOSSARY.md). Opciones equilibradas en longitud:
// la respuesta correcta nunca es la más larga y la más corta es al
// menos el 80 % de la más larga.
// Authoring source only — exporter-read; shared-UUID overlays, see cardsI18n.js.
export default {
  "git-basics": {
    "title": "Fundamentos de Git",
    "summary": "Qué es Git y las tres áreas de un repositorio.",
    "cards": {
      "d1d67e07-de61-4c91-8cdf-df06a3296205": {
        "q": "¿Qué tipo de sistema de control de versiones es Git?",
        "a": "Un VCS distribuido: cada clon es una copia completa con todo el historial",
        "x": "Puedes hacer commits, ramas y ver el historial sin conexión.",
        "wrong": [
          "Un VCS centralizado donde el historial vive solo en el servidor central remoto",
          "Una simple herramienta de copia de seguridad que copia archivos a un servidor",
          "Un servicio de sincronización de archivos entre tus distintos dispositivos hoy"
        ]
      },
      "431ae069-8981-4e68-a81a-dc6806c0c9cb": {
        "q": "¿Qué hace `git init`?",
        "a": "Crea un nuevo repositorio Git vacío en el directorio de trabajo actual local, en este proceso",
        "x": "Agrega una carpeta oculta .git con todo el historial.",
        "wrong": [
          "Clona un repositorio remoto desde una URL y obtiene su rama por defecto local",
          "Crea el primer commit del proyecto con un mensaje predeterminado ya incluido",
          "Prepara todos los archivos del directorio para el siguiente commit que vendrá"
        ]
      },
      "136c14f3-5722-4a7d-9258-6017a34ad5dd": {
        "q": "¿Qué hace `git clone <url>`?",
        "a": "Copia un repositorio remoto, historial completo incluido, a tu máquina local",
        "x": "Configura origin como remoto automáticamente.",
        "wrong": [
          "Solo descarga la última versión de un archivo, sin historial ni ramas del repo",
          "Crea un repositorio vacío localmente, sin ningún commit ni rama en absoluto hoy",
          "Empuja tu código local al servidor remoto indicado en la URL que le pasaste"
        ]
      },
      "e2eabb88-1c84-44cf-8c1a-849d54bf2157": {
        "q": "¿Cuáles son las tres áreas principales de Git?",
        "a": "El directorio de trabajo, el área de preparación (índice) y el repositorio (.git)",
        "x": "Editas en el directorio, preparas y luego haces commit.",
        "wrong": [
          "Las copias local, remota y en la nube del mismo repositorio compartido del equipo en la práctica",
          "La rama actual, la etiqueta de versión y el puntero HEAD del repositorio local",
          "Los tres comandos add, commit y push usados en el ciclo de trabajo diario local"
        ]
      },
      "b278a796-b386-40dd-b57c-2fecf908f5fb": {
        "q": "¿Qué muestra `git status`?",
        "a": "Qué archivos están modificados, preparados o sin rastrear en el repositorio local",
        "x": "Tu primera parada para ver el estado del repo.",
        "wrong": [
          "El historial completo de commits de la rama actual, del más reciente al más antiguo",
          "La URL del repositorio remoto configurado como origin para fetch y para push",
          "El diff detallado de todos los archivos modificados desde el último commit hecho"
        ]
      },
      "f94b40fc-925a-4ce0-bfde-01d34e5433cf": {
        "q": "¿Qué es el área de preparación (índice)?",
        "a": "Un espacio de espera donde armas exactamente lo que contendrá el siguiente commit",
        "x": "Te permite confirmar parte de tus cambios.",
        "wrong": [
          "El repositorio remoto donde se guardan los commits compartidos de todo el equipo",
          "El directorio de trabajo en sí, donde editas archivos antes de decidir qué preparar",
          "El registro de commits que lista el historial completo de la rama actual del repo, en este modelo"
        ]
      },
      "b0f426f1-a2b5-4567-a0c9-c63a46081f27": {
        "q": "¿Qué representa un commit?",
        "a": "Una instantánea de los archivos preparados en un momento, con mensaje y padre",
        "x": "Git guarda instantáneas, no solo diffs.",
        "wrong": [
          "Un cambio de una sola línea en un archivo, guardado como un diff preciso y exacto",
          "Un puntero de rama que avanza con cada cambio hecho al proyecto completo del equipo",
          "Un push que sube los archivos actuales al repositorio remoto compartido del equipo"
        ]
      },
      "db41db99-2ec1-4d4e-96c9-6941674d26c3": {
        "q": "¿Qué es el directorio .git?",
        "a": "La carpeta oculta con todo el repositorio: objetos, referencias y configuración",
        "x": "Bórrala y pierdes el historial de versiones.",
        "wrong": [
          "Una copia de seguridad automática del proyecto creada en cada commit local hecho",
          "El área de preparación donde los cambios esperan el siguiente commit del repositorio",
          "Una caché remota que acelera las descargas desde el servidor compartido del equipo"
        ]
      },
      "a7eb9c37-dc52-4b59-ab3c-32fdddd29daa": {
        "q": "¿Por qué es una ventaja que Git sea «distribuido»?",
        "a": "Trabajas totalmente sin conexión y cada clon es una copia redundante del historial",
        "x": "Sin un único punto central de falla.",
        "wrong": [
          "Exige conexión constante a un servidor central antes de poder hacer cualquier commit",
          "Solo una persona puede editar el proyecto a la vez, lo que evita todos los conflictos",
          "No guarda ningún historial, lo que mantiene el repositorio muy ligero en el disco"
        ]
      },
      "e695ce97-d29c-420f-b6f8-303b51ea54c1": {
        "q": "¿Qué rastrea un repositorio?",
        "a": "El historial de cambios de un conjunto de archivos, es decir, de un proyecto entero",
        "x": "Los commits forman una cadena hacia atrás en el tiempo.",
        "wrong": [
          "Solo los últimos archivos del directorio de trabajo, sin registro de versiones viejas",
          "Los procesos del sistema en ejecución en tu máquina de desarrollo en este momento",
          "El tráfico de red que pasa entre tu máquina y el servidor remoto del proyecto hoy"
        ]
      }
    }
  },
  "git-staging-commits": {
    "title": "Preparación y commits",
    "summary": "add, commit, diff, log y .gitignore.",
    "cards": {
      "0d41bad2-e01c-4830-a962-4ab383995959": {
        "q": "¿Qué hace `git add <file>`?",
        "a": "Prepara los cambios actuales del archivo para el siguiente commit que se creará",
        "x": "git add . prepara todo en el directorio.",
        "wrong": [
          "Confirma el archivo en el historial del repositorio con un mensaje de commit",
          "Elimina el archivo del directorio de trabajo y del historial completo del proyecto",
          "Empuja el archivo al repositorio remoto para que el equipo pueda obtenerlo hoy"
        ]
      },
      "c8b2ea45-6946-4277-9327-7cd4143dd4a3": {
        "q": "¿Qué hace `git commit -m \"msg\"`?",
        "a": "Registra los cambios preparados como un nuevo commit con ese mensaje indicado, para este servicio",
        "x": "Solo se confirman los cambios preparados.",
        "wrong": [
          "Prepara todos los archivos modificados y los empuja al repositorio remoto hoy en la práctica",
          "Empuja los commits locales al repositorio remoto compartido de todo el equipo",
          "Crea una nueva rama desde el commit actual de tu repositorio local de trabajo"
        ]
      },
      "5711f9b0-7e05-4fe9-ad0f-020d00d83b34": {
        "q": "¿Qué muestra `git diff` (sin argumentos)?",
        "a": "Cambios no preparados: directorio de trabajo contra el área de preparación local",
        "x": "git diff --staged muestra lo preparado contra el último commit.",
        "wrong": [
          "El historial completo de commits de la rama, del más reciente al más antiguo hoy en la práctica",
          "Los cambios preparados comparados con el último commit, listos para registrarse",
          "Las diferencias entre tu rama local y la rama remota del servidor del proyecto"
        ]
      },
      "80f32f3d-425e-4c8e-a7b2-6e9f86cabd1f": {
        "q": "¿Qué muestra `git log`?",
        "a": "El historial de commits de la rama actual, el más reciente primero en la lista",
        "x": "--oneline da una vista compacta.",
        "wrong": [
          "Los cambios sin confirmar del directorio de trabajo, la edición reciente primero",
          "La URL del repositorio remoto configurado como origin para fetch y para push",
          "El contenido actual del área de preparación, listo para el siguiente commit local"
        ]
      },
      "7ac841dd-f466-4f17-a064-6decebb39f42": {
        "q": "¿Qué hace un archivo .gitignore?",
        "a": "Dice a Git qué archivos y patrones sin rastrear ignorar, por ejemplo .env local, en muchos casos",
        "x": "Mantiene la compilación y los secretos fuera del repo.",
        "wrong": [
          "Elimina los archivos listados del repositorio y del historial completo del proyecto",
          "Oculta el historial de commits a los demás miembros del equipo del proyecto hoy",
          "Ignora automáticamente los conflictos de fusión al fusionar ramas entre sí siempre"
        ]
      },
      "43c7bc28-1b04-414e-8623-49fbe07fcc2d": {
        "q": "¿Qué hace bueno a un commit?",
        "a": "Un cambio pequeño y enfocado, con un mensaje claro que explica el porqué exacto",
        "x": "Los commits atómicos son fáciles de revisar y revertir.",
        "wrong": [
          "Un commit gigante por día que agrupa todos los cambios, aunque no tengan relación",
          "Muchos archivos modificados a la vez, sin ningún mensaje de commit en absoluto hoy",
          "Solo cambios de espacios en blanco, para mantener el historial bien limpio siempre"
        ]
      },
      "e534828e-5b29-470a-9390-1a71e927e900": {
        "q": "¿Cómo sacas de la preparación un archivo agregado por error?",
        "a": "git restore --staged <file> (antes: git reset <file> también funcionaba igual)",
        "x": "Deja tus ediciones de trabajo intactas.",
        "wrong": [
          "git rm <file>, que elimina el archivo del directorio y prepara esa eliminación hoy",
          "git commit --undo, que deshace la preparación y el último commit de una sola vez",
          "git delete <file>, que quita el archivo de la preparación y también del disco duro"
        ]
      },
      "7ca1f50c-1a1e-48b9-a412-f00e2c1b2b48": {
        "q": "¿Confirmar envía tu trabajo al repositorio remoto?",
        "a": "No: el commit es local; debes empujar para compartirlo con todo tu equipo hoy",
        "x": "Los commits se acumulan localmente hasta el push.",
        "wrong": [
          "Sí, automáticamente: cada commit se sube al servidor en cuanto se crea localmente",
          "Solo cuando usas la opción -m con un mensaje de commit detallado y bien escrito",
          "Solo en la rama main, nunca en las ramas de funcionalidad locales de tu trabajo"
        ]
      },
      "071dd108-b73e-4633-8b91-57e9771a34da": {
        "q": "¿Qué muestra `git show <commit>`?",
        "a": "Los detalles y el diff de un commit específico del historial de tu repositorio, en este proceso",
        "x": "Útil para revisar exactamente qué cambió.",
        "wrong": [
          "La lista de ramas, con la actual marcada y las remotas mostradas a su lado hoy",
          "El contenido del área de preparación, listo para el siguiente commit que registrarás",
          "Todos los remotos configurados con sus URL de fetch y de push correspondientes"
        ]
      },
      "86712474-22dd-40fe-8c5c-057e8fad45e7": {
        "q": "¿Por qué nunca confirmar secretos?",
        "a": "Git guarda todo el historial: un secreto confirmado sigue recuperable tras borrarlo",
        "x": "Usa .gitignore y un escaneo pre-commit; rota lo que se filtre.",
        "wrong": [
          "Hacen el repositorio demasiado grande para que los recién llegados puedan clonarlo en la práctica",
          "Git los cifra de todos modos automáticamente antes de guardarlos en el historial",
          "Rompe la compilación del proyecto en la siguiente ejecución de la CI compartida"
        ]
      }
    },
    "puzzles": {
      "5d6fc329-2ed5-451c-92d1-4202b314e377": {
        "prompt": "Ordena los pasos para registrar y compartir un cambio en Git.",
        "items": [
          "Editar un archivo (directorio de trabajo)",
          "git add (preparar el cambio)",
          "git commit (registrar una instantánea)",
          "git push (compartir al remoto)"
        ],
        "x": "Los cambios fluyen: directorio de trabajo → área de preparación → repositorio local → remoto. Un commit es local hasta que empujas."
      }
    }
  },
  "git-remotes": {
    "title": "Remotos y sincronización",
    "summary": "push, pull, fetch y ramas de seguimiento.",
    "cards": {
      "6049ab79-a2ef-461f-a057-d1e4e20bcb8a": {
        "q": "¿Qué es un «remoto» en Git?",
        "a": "Una referencia con nombre a otra copia del repo, por ejemplo en GitHub en línea",
        "x": "El remoto por defecto se llama origin.",
        "wrong": [
          "Una rama que sigue el trabajo de otro desarrollador en el mismo proyecto compartido",
          "Un commit especial que marca el punto de sincronización con el servidor remoto hoy",
          "Una etiqueta de versión puesta en el commit publicado para los usuarios finales hoy"
        ]
      },
      "1befeacf-e6f6-48cd-b7cc-180c7a2888cb": {
        "q": "¿Qué hace `git push`?",
        "a": "Sube tus commits locales a la rama remota del repositorio compartido del equipo",
        "x": "Establece el upstream una vez con -u origin <branch>.",
        "wrong": [
          "Descarga los commits de la rama remota y los fusiona en tu rama actual de trabajo",
          "Fusiona dos ramas locales entre sí creando un commit de fusión con dos padres hoy",
          "Elimina el repositorio remoto y todas sus ramas del servidor de alojamiento usado"
        ]
      },
      "85b0c156-5224-40b6-963b-72517af7555d": {
        "q": "¿Qué hace `git pull`?",
        "a": "Trae los cambios remotos Y los fusiona en tu rama actual de trabajo local hoy",
        "x": "Es fetch + fusión en un solo paso.",
        "wrong": [
          "Sube tus commits locales al repositorio remoto para compartirlos con el equipo hoy",
          "Solo descarga, sin fusionar nunca nada en tu rama de trabajo local actual jamás",
          "Crea una nueva rama local desde la rama remota que acaba de descargar del servidor"
        ]
      },
      "93d82b6c-5994-40e8-b93b-73a22b139580": {
        "q": "¿Qué hace `git fetch` que pull no hace?",
        "a": "Descarga los cambios remotos SIN fusionarlos en tu trabajo local actual de hoy",
        "x": "Te permite revisar antes de integrar.",
        "wrong": [
          "Empuja tus commits locales al repositorio remoto compartido de todo el equipo hoy",
          "Fusiona automáticamente, actualizando tu rama con lo que contiene la rama remota",
          "Elimina las ramas locales que ya no existen en el servidor remoto del proyecto hoy"
        ]
      },
      "c428b37f-e218-4310-8141-90d2d3d6651a": {
        "q": "¿Qué es origin?",
        "a": "El nombre por defecto convencional del remoto desde el que clonaste el repositorio, en este sistema",
        "x": "Puedes agregar otros, como upstream, con git remote add.",
        "wrong": [
          "La rama principal del repositorio, la que cada clon obtiene primero al clonarlo hoy",
          "Tu primer commit, el que creó el historial del proyecto al principio de todo esto",
          "El área de preparación donde los cambios esperan antes del siguiente commit local"
        ]
      },
      "643c7f78-2412-4065-ba7e-adc6c258a459": {
        "q": "¿Qué muestra `git remote -v`?",
        "a": "Los remotos configurados y sus URL de fetch y de push correspondientes a cada uno, sobre esta base",
        "x": "Verifica a dónde va tu código.",
        "wrong": [
          "El registro de commits de la rama actual, el más reciente mostrado primero siempre",
          "La lista completa de ramas locales y remotas que conoce tu repositorio de trabajo",
          "El diff entre tu rama local y la rama remota correspondiente del servidor usado hoy"
        ]
      },
      "84f9db45-7f61-4f83-816b-37181112570a": {
        "q": "¿Qué es una rama de seguimiento (upstream)?",
        "a": "Una rama local enlazada a una remota, para que push/pull conozcan el destino exacto",
        "x": "git branch --set-upstream-to o push -u la establece.",
        "wrong": [
          "Una rama eliminada en el remoto pero conservada localmente en tu repositorio hoy",
          "Una etiqueta de versión que sigue las publicaciones sucesivas del proyecto completo, en general",
          "El área de preparación, que sigue los archivos listos para el siguiente commit local"
        ]
      },
      "fb057607-43a6-4361-980f-f6712aa288d8": {
        "q": "¿Qué hace `git push -u origin main`?",
        "a": "Empuja main y establece origin/main como upstream para futuros push/pull del repo, en este entorno",
        "x": "Después de eso, un simple git push funciona.",
        "wrong": [
          "Trae main desde origin y fusiona los cambios remotos en tu main local de trabajo",
          "Elimina el remoto origin y todas las ramas que todavía contiene en el servidor hoy",
          "Fuerza el push sobrescribiendo el historial remoto con tu historial local actual"
        ]
      },
      "b65d4631-d8b7-4065-9737-ed0cdb84ef12": {
        "q": "¿Por qué ejecutar `git pull` antes de empezar a trabajar?",
        "a": "Para integrar temprano los cambios de otros y reducir los conflictos más adelante",
        "x": "Trabajar con código viejo causa fusiones dolorosas.",
        "wrong": [
          "Es obligatorio antes de poder confirmar cualquier cosa en tu repositorio local hoy",
          "Para respaldar localmente tu trabajo sin confirmar en una instantánea segura hoy",
          "Empuja tu código al remoto, lo que libera tu directorio de trabajo para editar hoy"
        ]
      },
      "b366df7e-631c-44bb-9138-d2470925bdbe": {
        "q": "¿Cuál es el riesgo de `git push --force`?",
        "a": "Puede sobrescribir los commits de otros en una rama compartida: pérdida de datos",
        "x": "Prefiere --force-with-lease y nunca fuerces el historial compartido.",
        "wrong": [
          "Siempre es seguro, porque Git guarda automáticamente una copia del estado anterior",
          "Solo te afecta a ti, el remoto guarda una copia separada de cada commit sobrescrito",
          "Fusiona automáticamente tu historial con el del remoto antes de empujar los cambios"
        ]
      }
    }
  },
  "git-branching": {
    "title": "Ramas y fusiones",
    "summary": "Ramas ligeras, HEAD y fusiones.",
    "cards": {
      "73c6aadf-914c-47b0-88af-eff2dea1da1a": {
        "q": "¿Qué es una rama de Git, bajo el capó?",
        "a": "Un puntero ligero y móvil a un commit específico del historial de tu repositorio",
        "x": "Crear una es casi gratis: solo una nueva referencia.",
        "wrong": [
          "Una copia completa de los archivos",
          "Un repositorio remoto extra creado automáticamente para cada funcionalidad del proyecto",
          "Una carpeta de respaldo con el estado del proyecto antes de cada modificación hecha"
        ]
      },
      "bcac6267-4758-4ede-8962-aecc9ed1bd4a": {
        "q": "¿Qué es HEAD?",
        "a": "Un puntero a tu rama actual, y por tanto al commit en el que te encuentras ahora",
        "x": "Cambiar de rama mueve HEAD.",
        "wrong": [
          "El último commit de la rama main del repositorio remoto alojado en el servidor hoy",
          "El primer commit del historial, el que inició el proyecto al principio de todo esto",
          "El área de preparación, donde los cambios esperan el siguiente commit local del repo"
        ]
      },
      "9b2f4faa-7324-464d-9012-288834679c40": {
        "q": "¿Cómo creas una rama nueva y te mueves a ella?",
        "a": "git switch -c <name> (o git checkout -b <name> en la sintaxis antigua de Git)",
        "x": "Parte de tu commit actual.",
        "wrong": [
          "git branch --go <name>, que crea la rama y mueve tu directorio de trabajo a ella",
          "git new <name>, el comando dedicado a crear ramas en el Git moderno de hoy en día",
          "git merge <name>, que crea la rama y luego la fusiona en la rama actual de trabajo"
        ]
      },
      "ca803ea6-5194-40a4-aa6f-88512c616360": {
        "q": "¿Qué hace `git merge <branch>`?",
        "a": "Integra los commits de otra rama en tu rama actual de trabajo local del proyecto, en este esquema",
        "x": "Crea un commit de fusión, salvo que pueda avanzar rápido.",
        "wrong": [
          "Elimina la rama después de mover sus commits a tu rama actual de trabajo local hoy",
          "Cambia de rama y actualiza tu directorio de trabajo para que coincida con ella hoy",
          "Empuja la rama al repositorio remoto para que el equipo pueda revisarla en línea"
        ]
      },
      "c8c404d9-d004-4a7e-ab32-bb2ae0079941": {
        "q": "¿Qué es una fusión de avance rápido (fast-forward)?",
        "a": "Mover el puntero de la rama hacia adelante sin historial divergente entre las ramas",
        "x": "No se necesita commit de fusión.",
        "wrong": [
          "Una fusión que sobrescribe los cambios de la otra rama con los de tu rama actual",
          "Un rebase que reproduce tus commits sobre la rama principal del proyecto completo hoy",
          "Un conflicto que ocurre cuando ambas ramas modificaron las mismas líneas del archivo"
        ]
      },
      "b59ecddc-923c-4dd7-9b16-4eebf0fe5f9e": {
        "q": "¿Cuándo se crea un commit de fusión?",
        "a": "Cuando ambas ramas tienen commits divergentes: una verdadera fusión de tres vías hoy",
        "x": "Tiene dos padres y une los historiales.",
        "wrong": [
          "Siempre, en cada fusión, incluso cuando el historial es perfectamente lineal y simple",
          "Nunca, Git siempre avanza el puntero sin crear ningún commit extra en el historial",
          "Solo al empujar, cuando la rama remota avanzó por delante de tu rama local actual"
        ]
      },
      "fea3257a-2e80-44f5-bbd5-7d538bfd607c": {
        "q": "¿Cómo listas las ramas?",
        "a": "git branch (agrega -a para ver también las ramas remotas del repositorio compartido)",
        "x": "La rama actual está marcada con *.",
        "wrong": [
          "git list, el comando general que enumera los objetos del repositorio local actual",
          "git show-branch solamente, sin ningún otro comando posible en el Git moderno de hoy en la práctica",
          "git log --branches, que lista cada rama con su último commit mostrado a su lado hoy"
        ]
      },
      "50e34c45-f461-4efc-940e-93c0fab65e5a": {
        "q": "¿Cómo eliminas una rama fusionada?",
        "a": "git branch -d <name> elimina la rama fusionada de tu repositorio local actual hoy",
        "x": "-D fuerza la eliminación de una rama no fusionada.",
        "wrong": [
          "git remove <name>, que quita el puntero de la rama y sus commits del repositorio",
          "git branch --kill, la opción forzada que elimina incluso ramas no fusionadas del repo",
          "git delete <name>, el comando dedicado a eliminar ramas en Git desde siempre jamás"
        ]
      },
      "2d9c182a-8785-49a4-ad36-57fd17656527": {
        "q": "¿Por qué una rama para cada funcionalidad o corrección?",
        "a": "Para aislar el trabajo, mantener main estable y hacer los cambios revisables hoy",
        "x": "Las ramas son baratas: úsalas libremente.",
        "wrong": [
          "Para evitar confirmar, manteniendo todo el trabajo sin confirmar en el directorio hoy",
          "Git lo exige: es imposible confirmar directamente en la rama principal main del repo",
          "Solo para copias de seguridad, por si el repositorio principal se pierde algún día"
        ]
      },
      "09e83358-1391-40df-9fae-ba92a27a6bf3": {
        "q": "¿Qué hace `git switch main`?",
        "a": "Mueve HEAD a la rama main y actualiza tu directorio de trabajo para que coincida",
        "x": "Confirma o guarda un stash antes para no perder nada.",
        "wrong": [
          "Fusiona tu rama actual en main y crea un commit de fusión justo después de hacerlo",
          "Fusiona main en tu rama actual para actualizarla con los cambios del remoto hoy mismo",
          "Crea la rama main si todavía no existe en tu repositorio local de trabajo actual hoy"
        ]
      }
    }
  },
  "git-conflicts": {
    "title": "Conflictos, fusión y rebase",
    "summary": "Resolver conflictos e integrar el historial.",
    "cards": {
      "9972e29d-8fad-4be5-80f0-3fd6f21b0a0c": {
        "q": "¿Qué causa un conflicto de fusión?",
        "a": "Dos ramas cambiaron las mismas líneas y Git no puede fusionar automáticamente hoy",
        "x": "Debes elegir el resultado correcto a mano.",
        "wrong": [
          "Cualquier fusión, porque combinar dos ramas siempre crea conflictos por resolver hoy",
          "Un push al repositorio remoto, que sobrescribe los cambios de otros desarrolladores",
          "Crear una rama nueva desde un commit antiguo del historial local de tu repositorio"
        ]
      },
      "eed8a948-e460-4975-b612-02da0ac7c5ab": {
        "q": "¿Qué significan los marcadores <<<<<<<, =======, >>>>>>>?",
        "a": "Delimitan las versiones en conflicto, la tuya contra la suya, dentro del archivo, en este diseño",
        "x": "Edita hasta el resultado correcto y ELIMINA los tres marcadores.",
        "wrong": [
          "Son comentarios que Git inserta para documentar la fusión entre las dos ramas hoy",
          "Son números de línea que indican dónde empieza cada versión dentro del archivo hoy",
          "Déjalos en el archivo, Git los quita automáticamente en el momento del commit final"
        ]
      },
      "d7d63524-53e4-408e-8919-13689fbe1752": {
        "q": "Tras editar un archivo en conflicto, ¿qué termina la fusión?",
        "a": "git add del archivo, luego git commit (o git merge --continue para continuar hoy)",
        "x": "La preparación marca el conflicto como resuelto.",
        "wrong": [
          "git merge --abort, que cancela la fusión y devuelve la rama a su estado anterior, en este marco",
          "Nada en absoluto: Git termina la fusión automáticamente en cuanto editas el archivo",
          "git push, que envía la resolución al repositorio remoto y cierra la fusión allí"
        ]
      },
      "cd4592d2-57ce-45e6-a4c0-82dbf4d5b4b0": {
        "q": "¿Cómo abandonas una fusión en curso?",
        "a": "git merge --abort devuelve la rama a su estado anterior al inicio de la fusión hoy",
        "x": "Vuelve al estado anterior a la fusión.",
        "wrong": [
          "git reset --hard origin, que reinicia la rama sobre el repositorio remoto compartido",
          "git undo, el comando general que deshace la última operación realizada en Git hoy, en condiciones estándar",
          "Eliminar el directorio .git, lo que borra todo el historial completo del proyecto"
        ]
      },
      "e6900c0e-5beb-4951-873a-58919aa55c82": {
        "q": "¿Qué hace `git rebase main` a tu rama?",
        "a": "Reaplica tus commits sobre el último main, creando un historial lineal y limpio hoy",
        "x": "Reescribe tus commits, con nuevos hashes.",
        "wrong": [
          "Fusiona main en la tuya, agregando un commit de fusión que une los dos historiales, en principio",
          "Elimina tus commits y empieza de cero desde la rama principal del proyecto completo en la práctica",
          "Empuja tu rama a main en el repositorio remoto para compartirla con todo el equipo"
        ]
      },
      "cc007401-7ff7-4a41-9d8b-2e3bbaaa81e1": {
        "q": "Fusión contra rebase: ¿la diferencia clave?",
        "a": "La fusión preserva el historial con un commit de fusión; el rebase lo reescribe en línea recta",
        "x": "El rebase da un historial más limpio pero cambia los hashes.",
        "wrong": [
          "El rebase preserva el historial con un commit de fusión; la fusión lo reescribe en línea recta ya",
          "El rebase conserva los commits de fusión y la forma exacta de las ramas de origen",
          "La fusión reescribe el historial cambiando los hashes de todos los commits afectados"
        ]
      },
      "e0c0a94f-288a-4eed-860e-0d387d21a03e": {
        "q": "¿La regla de oro del rebase?",
        "a": "Nunca hagas rebase de commits empujados/compartidos: reescribe el historial de otros, en este esquema",
        "x": "Haz rebase solo del trabajo local no empujado.",
        "wrong": [
          "Haz siempre rebase de las ramas compartidas para mantener un historial perfectamente lineal",
          "Haz rebase antes de cada commit, para que el historial se mantenga limpio siempre hoy",
          "El rebase nunca es seguro, ni siquiera en trabajo local que nadie más ha visto jamás"
        ]
      },
      "d9ef79ad-e61e-4265-828e-47b47b862cf3": {
        "q": "¿Qué hace una fusión de tres vías?",
        "a": "Git usa ambas puntas de rama más su ancestro común para calcular la fusión final hoy",
        "x": "El ancestro ayuda a resolver automáticamente los cambios sin conflicto.",
        "wrong": [
          "Solo las dos puntas, comparadas directamente sin usar ningún ancestro común del historial",
          "Una sola rama, cuyos commits se reproducen uno por uno sobre la rama principal hoy",
          "Solo el repositorio remoto, que decide el resultado final de la fusión entre ramas"
        ]
      },
      "3890f369-a932-488a-a3cd-e4226f50e52d": {
        "q": "¿Cómo evitas confirmar marcadores de conflicto?",
        "a": "Un hook pre-commit o git diff --check que bloquea <<<<<<< y los demás marcadores hoy",
        "x": "Los marcadores confirmados rompen las compilaciones (¡pasó aquí!).",
        "wrong": [
          "Nada puede impedirlo: hay que revisar cada archivo a mano antes de cada commit hoy",
          "Solo la CI puede detectarlo, después de que el código se empujó al repositorio remoto",
          "El rebase los quita al reescribir la rama, así que los marcadores desaparecen solos, en sí"
        ]
      },
      "b3c35fec-130c-4ca1-b8f3-1a103fd36666": {
        "q": "¿Qué hace `git rebase --continue`?",
        "a": "Continúa después de resolver un conflicto en pleno rebase, con la corrección preparada",
        "x": "--abort cancela todo el rebase.",
        "wrong": [
          "Inicia un nuevo rebase desde la rama actual hacia el último main del remoto hoy mismo, en el caso presente",
          "Empuja la rama al repositorio remoto una vez que el rebase terminó limpiamente hoy",
          "Fusiona en su lugar, abandonando el rebase y creando un commit de fusión con dos padres"
        ]
      }
    },
    "puzzles": {
      "ae5bc51d-cec0-4d60-9413-c4db1a033cee": {
        "prompt": "Ordena los pasos para resolver un conflicto de fusión.",
        "items": [
          "git merge desencadena un conflicto",
          "Editar el archivo quitando <<<<<<< ======= >>>>>>>",
          "git add del archivo resuelto",
          "git commit para terminar la fusión"
        ],
        "x": "Editas hasta el resultado correcto y eliminas los tres marcadores; luego la preparación marca la resolución y el commit completa la fusión."
      }
    }
  },
  "git-undo": {
    "title": "Deshacer cambios",
    "summary": "restore, reset, revert, stash y reflog.",
    "cards": {
      "9e500c0e-3bc3-4549-93db-31836f81af3d": {
        "q": "¿Cómo descartas los cambios no preparados de un archivo?",
        "a": "git restore <file> (antes: git checkout -- <file> también funcionaba en Git hoy), en la práctica",
        "x": "Es destructivo: las ediciones se pierden.",
        "wrong": [
          "git reset <file>, que saca el archivo de la preparación sin tocar las ediciones hoy",
          "git revert <file>, que crea un commit que deshace los cambios del archivo afectado",
          "git clean <file>, que elimina los archivos sin rastrear del directorio de trabajo"
        ]
      },
      "f3404bdd-93d1-4099-b5e8-26f06bba04d8": {
        "q": "¿Qué hace `git revert <commit>`?",
        "a": "Crea un NUEVO commit que deshace los cambios de un commit dado del historial local",
        "x": "Seguro para el historial compartido: agrega, nunca reescribe.",
        "wrong": [
          "Elimina el commit del historial por completo, con sus cambios y su mensaje incluidos",
          "Reinicia la rama en ese commit y descarta todos los commits más recientes del historial",
          "Modifica el commit en su lugar para corregir su contenido sin cambiar su hash actual"
        ]
      },
      "d752cd07-0df0-4aa3-bccc-37409e4cffb9": {
        "q": "¿Qué hace `git reset --soft HEAD~1`?",
        "a": "Deshace el último commit pero mantiene sus cambios preparados para volver a confirmar",
        "x": "Perfecto para volver a confirmar de otra forma.",
        "wrong": [
          "Descarta los cambios del último commit y limpia todo el directorio de trabajo local",
          "Deshace el commit en el remoto, manteniendo tu rama local sin cambios después de eso, como regla general",
          "Elimina los archivos modificados por el último commit del directorio de trabajo local en la práctica"
        ]
      },
      "53b4a155-028e-4723-90ac-8a345eda9637": {
        "q": "¿Qué hace `git reset --hard` y cuál es el riesgo?",
        "a": "Reinicia la rama y BORRA los cambios de trabajo/preparados que no están confirmados",
        "x": "Úsalo con cuidado; prefiere un stash antes.",
        "wrong": [
          "Mantiene todos los cambios pero los saca de la preparación, con los archivos intactos",
          "Solo saca los archivos de la preparación; la rama no se mueve en absoluto del lugar, en conjunto",
          "Crea un nuevo commit que deshace el último con total seguridad para todo el equipo"
        ]
      },
      "ee26d40c-b79a-4e60-b36d-4e8b301e130e": {
        "q": "¿Qué hace `git commit --amend`?",
        "a": "Reemplaza el último commit: corregir su mensaje o agregar cambios ya preparados hoy",
        "x": "Evita enmendar commits ya empujados.",
        "wrong": [
          "Crea un segundo commit junto al último",
          "Empuja el commit al repositorio remoto para compartirlo con todo el equipo del proyecto",
          "Deshace el último commit creando un commit inverso en el historial de tu repositorio"
        ]
      },
      "ebeba106-677a-4f89-81b7-8b19a03ae8d6": {
        "q": "¿Qué hace `git stash`?",
        "a": "Guarda tus cambios sin confirmar y te entrega un árbol de trabajo limpio y ordenado, en este proceso",
        "x": "git stash pop los reaplica después.",
        "wrong": [
          "Los confirma con un mensaje generado y luego limpia el árbol de trabajo del proyecto",
          "Los elimina definitivamente del directorio de trabajo y del área de preparación local",
          "Los empuja al repositorio remoto para respaldarlos en el servidor de todo el equipo"
        ]
      },
      "08d3d710-9d6b-496b-8ea8-cc506fbd42d0": {
        "q": "¿Qué es el reflog y por qué es un salvavidas?",
        "a": "Un registro de dónde ha estado HEAD: puede recuperar commits «perdidos» tras un reset",
        "x": "git reflog muestra el historial de movimientos.",
        "wrong": [
          "El registro de commits de la rama actual, tal como git log lo muestra habitualmente",
          "Un registro de cada push y pull realizado contra el repositorio remoto del equipo hoy, en esta plataforma",
          "Una herramienta de fusión que reproduce los commits en conflicto para resolverlos sola"
        ]
      },
      "bfc4547d-5d70-41d4-aa34-91900e4fb60d": {
        "q": "¿Revert contra reset para un commit ya empujado?",
        "a": "Usa revert: no reescribe el historial compartido, a diferencia de reset --hard hoy",
        "x": "Reescribir el historial empujado rompe a los colaboradores.",
        "wrong": [
          "Ambos sirven igual, el resultado final es exactamente el mismo para todo el equipo hoy",
          "Reset es más seguro, porque reescribir la rama localmente deja el remoto intacto también",
          "Ninguno de los dos funciona una vez que el commit se empujó al repositorio remoto hoy"
        ]
      },
      "39d4322d-c6f3-4e0b-a964-0290c2df20fe": {
        "q": "¿Cómo descartas TODOS los commits locales hasta origin/main?",
        "a": "git reset --hard origin/main reinicia la rama (operación destructiva, úsala con cuidado)",
        "x": "Asegúrate de que nada valioso esté sin confirmar.",
        "wrong": [
          "git revert origin/main, que crea un commit deshaciendo todo desde la punta remota hoy",
          "git clean, que elimina los archivos sin rastrear del directorio de trabajo del proyecto en la práctica",
          "git pull, que trae los cambios remotos y los fusiona en tu rama actual de trabajo hoy"
        ]
      },
      "4d26f238-8946-45aa-bc3e-e55867dc56e8": {
        "q": "¿Qué hace `git stash pop`?",
        "a": "Reaplica el stash más reciente y lo quita de la lista de stashes guardados del repo",
        "x": "git stash apply lo mantiene en la lista.",
        "wrong": [
          "Elimina el stash sin aplicarlo, descartando los cambios guardados anteriormente hoy mismo",
          "Confirma el stash con un mensaje automático en el historial de la rama actual de trabajo",
          "Crea una rama nueva desde el contenido del stash más reciente guardado en el repositorio"
        ]
      }
    }
  },
  "git-workflows": {
    "title": "Flujos de trabajo y colaboración",
    "summary": "Ramas de funcionalidad, PR, rebase -i, cherry-pick y etiquetas (tags).",
    "cards": {
      "e79fb98c-f354-413f-bf01-610aef37c399": {
        "q": "¿Qué es el flujo de ramas de funcionalidad?",
        "a": "Cada cambio se desarrolla en su propia rama y se fusiona mediante una revisión previa, en este entorno",
        "x": "Mantiene main publicable y los cambios aislados.",
        "wrong": [
          "Confirmar todo directamente en main, sin ninguna rama ni revisión del equipo jamás hoy",
          "Una rama por persona para siempre, cada quien trabajando solo en su rama larga propia",
          "Ninguna rama en absoluto: todos modifican los mismos archivos al mismo tiempo siempre"
        ]
      },
      "1d6a1fee-2bef-44c2-b847-2696bd5e1996": {
        "q": "¿Qué es una solicitud de extracción (merge request)?",
        "a": "Una propuesta para fusionar una rama, con revisión y discusión antes de aterrizar hoy",
        "x": "Ahí suceden la revisión de código y las puertas de CI.",
        "wrong": [
          "Un comando de Git que fusiona dos ramas localmente sin ninguna revisión del equipo hoy",
          "Una fusión forzada que sobrescribe la rama principal con el contenido de la rama hoy, en un despliegue habitual",
          "Una copia automática de la rama creada antes de cada fusión hacia main del proyecto"
        ]
      },
      "eca5dcee-771a-41fd-89ef-836ee82c20e5": {
        "q": "¿Qué te permite `git rebase -i` (interactivo)?",
        "a": "Reordenar, aplastar (squash), editar o descartar commits antes de compartirlos con otros",
        "x": "Limpiar un historial local desordenado.",
        "wrong": [
          "Empujar a producción, desplegando la rama en el servidor al terminar el rebase hoy",
          "Fusionar ramas entre sí creando un commit de fusión con dos padres en el historial",
          "Resolver los remotos sincronizando todas las ramas con el servidor del proyecto hoy en la práctica"
        ]
      },
      "4cee1686-befa-4d0a-bf29-c43e99287bbe": {
        "q": "¿Qué hace aplastar (squash) commits?",
        "a": "Combina varios commits en un solo commit limpio dentro del historial de la rama local, en este sistema",
        "x": "Da un solo cambio lógico y ordenado en el historial.",
        "wrong": [
          "Divide un commit en pedazos más pequeños, uno por cada cambio lógico del proyecto hoy",
          "Elimina todo el historial de la rama y empieza desde un único commit inicial nuevo hoy",
          "Crea una etiqueta de versión en el commit más reciente de la rama local de trabajo hoy"
        ]
      },
      "4fccee72-f644-458c-a562-a00cf502d22d": {
        "q": "¿Qué hace `git cherry-pick <commit>`?",
        "a": "Aplica un commit específico de una rama en tu rama actual de trabajo local del repo, sobre esta base",
        "x": "Útil para correcciones urgentes entre ramas.",
        "wrong": [
          "Fusiona una rama entera, trayendo cada commit a tu rama actual de trabajo local hoy",
          "Elimina un commit del historial y reescribe los commits que vienen después de él hoy",
          "Deshace el commit creando un commit inverso en el historial de tu rama actual local"
        ]
      },
      "9d68bd45-fca1-4c50-94ad-c5fcea97816e": {
        "q": "¿Para qué sirve una etiqueta (tag) de Git?",
        "a": "Para marcar un commit específico, típicamente una versión publicada como v1.2.0 hoy",
        "x": "Las etiquetas anotadas guardan un mensaje y un autor.",
        "wrong": [
          "Es una rama ligera que sigue automáticamente las nuevas versiones del proyecto entero",
          "Es un repositorio remoto extra reservado para las versiones publicadas a los clientes",
          "Es el área de preparación, que marca los archivos listos para el siguiente commit hoy"
        ]
      },
      "b9d2e98e-3169-470d-accc-7457507ec7e1": {
        "q": "¿Qué es «hacer fork» en una plataforma como GitHub?",
        "a": "Crear tu propia copia en el servidor de un repo para contribuir vía solicitudes de extracción",
        "x": "Común en las contribuciones de código abierto.",
        "wrong": [
          "Eliminar un repositorio de la plataforma de alojamiento, código e historial incluidos hoy en la práctica",
          "Crear una rama local de larga vida para trabajar solo en una funcionalidad del proyecto",
          "Un conflicto de fusión que ocurre cuando dos forks modifican las mismas líneas del código"
        ]
      },
      "46c8fff7-b473-4454-9162-764e7f01358f": {
        "q": "¿Basado en tronco contra GitFlow, en una línea?",
        "a": "Tronco: fusiones pequeñas y frecuentes a main tras banderas; GitFlow: ramas release/develop largas",
        "x": "El tronco conviene a la entrega continua.",
        "wrong": [
          "GitFlow: fusiones pequeñas y frecuentes a main tras banderas; tronco: ramas largas de versión en la práctica",
          "Ambos evitan por completo las ramas y trabajan directamente en main siempre sin excepción",
          "GitFlow no tiene ninguna rama: todo se hace en main con etiquetas de versión publicadas hoy"
        ]
      },
      "b23bd3b1-a025-424f-8e0d-aab5d3b0c6af": {
        "q": "¿Por qué mantener pequeñas las solicitudes de extracción?",
        "a": "Son más rápidas de revisar, de menor riesgo y más fáciles de revertir después si hace falta, en muchos casos",
        "x": "Las PR grandes esconden errores y bloquean la revisión.",
        "wrong": [
          "Para evitar la CI, que solo se ejecuta en las solicitudes de extracción muy voluminosas hoy",
          "Git lo exige: las solicitudes de extracción tienen un límite de tamaño impuesto por la herramienta",
          "Para commits más grandes, porque los cambios grandes necesitan más descripción en el mensaje"
        ]
      },
      "00ada075-9a32-4bd5-aab1-ac9b482c6bcf": {
        "q": "¿Qué hace típicamente una comprobación de CI en una PR?",
        "a": "Ejecuta lint/pruebas/compilación para que el código roto no pueda fusionarse en main hoy, en este contexto",
        "x": "Una baranda contra las regresiones.",
        "wrong": [
          "Despliega a producción, enviando la rama de la PR directamente a los clientes finales hoy",
          "Aplasta los commits de la rama en uno solo antes de la fusión hacia main del proyecto hoy",
          "Elimina la rama una vez que los revisores cierran la solicitud de extracción del proyecto"
        ]
      }
    }
  },
  "git-internals-hygiene": {
    "title": "Funcionamiento interno y buenas prácticas",
    "summary": "El modelo de objetos, la integridad del historial y la seguridad.",
    "cards": {
      "9b40e432-ae12-40c3-80d1-c5e060b07dbc": {
        "q": "¿Qué identifica a un commit de Git?",
        "a": "Un hash criptográfico (SHA-1, en transición a SHA-256) de su contenido exacto y completo",
        "x": "Cambia cualquier cosa y el hash cambia: falsificación evidente.",
        "wrong": [
          "Un número secuencial asignado al crear el commit, que aumenta de uno en uno cada vez hoy en la práctica",
          "El nombre del autor del commit, combinado con la fecha y la hora de su creación local",
          "El nombre de la rama en la que el desarrollador creó el commit dentro del proyecto hoy"
        ]
      },
      "f7c6a5a0-cb31-4bd0-bc8a-c9703d5d0647": {
        "q": "¿Cuáles son los tipos de objetos básicos de Git?",
        "a": "blob (contenido de archivo), tree (directorio), commit y tag (etiqueta de versión hoy), por este medio",
        "x": "Todo es un objeto con hash en .git/objects.",
        "wrong": [
          "Filas y tablas, como en una base de datos relacional clásica del proyecto de software hoy",
          "Solo ramas, que apuntan a archivos guardados fuera del repositorio Git local de trabajo",
          "Solo archivos y carpetas, sin ningún objeto commit en el modelo interno de Git jamás hoy"
        ]
      },
      "53591451-66e2-40f0-aa0c-14f73d6037c4": {
        "q": "¿Qué estructura de datos es el historial de Git?",
        "a": "Un grafo dirigido acíclico (DAG) de commits enlazados a sus padres en el historial local, en la práctica",
        "x": "Ramas y fusiones son simples nodos y aristas.",
        "wrong": [
          "Solo una lista enlazada, donde cada commit apunta a exactamente un único padre siempre hoy",
          "Una sola línea siempre, sin ninguna ramificación posible en el historial del proyecto hoy",
          "Una tabla hash que asocia cada archivo con su última versión conocida del repositorio hoy"
        ]
      },
      "046c3b51-691e-4876-ab7f-61f58a88dfb5": {
        "q": "¿Por qué reescribir el historial compartido causa problemas?",
        "a": "Cambia los hashes de los commits: los clones de los colaboradores divergen y se rompen hoy",
        "x": "Reescribe solo los commits locales no empujados.",
        "wrong": [
          "Nunca causa problemas, porque cada clon actualiza sus hashes automáticamente por sí solo hoy",
          "Acelera las cosas acortando el historial que los clones deben descargar del servidor hoy",
          "Elimina el repositorio remoto y obliga a todo el equipo a volver a clonar el proyecto hoy, en esta red"
        ]
      },
      "e7334936-4509-4f53-8d89-0ad3b1bfacac": {
        "q": "¿Cómo mantienes los secretos fuera de un repositorio?",
        "a": ".gitignore más un escáner de secretos pre-commit (gitleaks); rota lo que se filtre hoy, de esta manera",
        "x": "El historial hace difícil borrar un secreto confirmado.",
        "wrong": [
          "Eliminar el archivo en un commit posterior para que ya no aparezca en el árbol del repo",
          "Confiar en Git, que cifra los archivos que parecen credenciales de acceso al sistema hoy",
          "Empujar solo a un repositorio privado, donde los secretos quedan ocultos de miradas externas"
        ]
      },
      "65d160ab-a3b2-46bb-b86c-1603054418d2": {
        "q": "¿Para qué sirven los commits y etiquetas firmados?",
        "a": "Para probar criptográficamente quién los escribió, con firmas GPG o SSH válidas y verificables",
        "x": "Protege contra la suplantación en el historial.",
        "wrong": [
          "Para la compresión, reduciendo el commit y sus objetos para ahorrar espacio en el disco hoy",
          "Para fusiones más rápidas, porque Git verifica las firmas antes de fusionar las ramas hoy",
          "Para repositorios más pequeños, ya que las firmas reemplazan el contenido de los commits hoy en la práctica"
        ]
      },
      "0f684296-7e15-462c-872c-cf7c7f079e09": {
        "q": "¿Para qué sirve Git LFS?",
        "a": "Para guardar archivos binarios grandes fuera del historial normal de Git, mediante punteros",
        "x": "Mantiene el repositorio pequeño y los clones rápidos.",
        "wrong": [
          "Para cifrar el repositorio, mezclando los archivos solo para quienes tienen la clave hoy",
          "Para revisar los commits con un linter antes de que entren al historial compartido hoy",
          "Es un modelo de ramas para proyectos grandes con muchos colaboradores activos trabajando hoy"
        ]
      },
      "a54ee342-4447-4c5e-a7c6-b8a891e42d82": {
        "q": "¿Por qué evitar confirmar binarios grandes directamente?",
        "a": "Inflan el historial de cada clon para siempre y ralentizan las operaciones del repositorio",
        "x": "Usa LFS o mantenlos fuera de Git.",
        "wrong": [
          "No pueden confirmarse, porque Git rechaza los archivos por encima de un límite fijo hoy",
          "Se cifran automáticamente, lo que los vuelve ilegibles para los demás miembros del equipo en la práctica",
          "Ninguna desventaja: los binarios grandes se comportan como los archivos de texto comunes"
        ]
      },
      "5d810101-ecfa-4837-921e-7345a03b657c": {
        "q": "¿Qué permite un hook pre-commit?",
        "a": "Ejecutar comprobaciones (lint, pruebas, escaneos de secretos/marcadores) antes de registrar",
        "x": "Atrapa los problemas en el punto más temprano.",
        "wrong": [
          "Desplegar el código en cuanto el commit se registra en el historial de la rama local hoy",
          "Empujar automáticamente al repositorio remoto después de cada commit hecho localmente hoy en la práctica",
          "Fusionar las ramas automáticamente cuando las comprobaciones pasan sin ningún error hoy"
        ]
      },
      "15caeb33-ed76-4b6c-b19f-ceaa849a6c2a": {
        "q": "¿Por qué es valioso un buen mensaje de commit?",
        "a": "Explica POR QUÉ se hizo un cambio: invaluable al depurar el historial más adelante en el tiempo",
        "x": "Tu yo futuro, y los revisores, dependen de él.",
        "wrong": [
          "Git lo exige, porque rechaza cualquier commit sin un mensaje detallado y bien estructurado hoy en la práctica",
          "Acelera las compilaciones, porque un mensaje detallado ayuda al sistema a compilar más rápido",
          "No tiene ningún valor: solo el diff importa para entender el historial completo del proyecto"
        ]
      }
    }
  }
};
