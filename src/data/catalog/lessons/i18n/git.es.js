// Traducción al español neutro (registro « tú ») de las lecciones de
// Git (8/8) — fuente de autoría únicamente, leída por
// scripts/export-content.mjs. Nunca importar desde el código de la
// aplicación: los cuerpos premium traducidos pasan por la API de
// contenido con derecho de acceso, igual que el inglés. Estructura
// estrictamente paralela a ../git.js — la prueba de paridad
// src/i18n/lessonI18n.test.js lo verifica. Los comandos y el código
// quedan en inglés; los comentarios y etiquetas se traducen.

/** @type {Record<string, import('../../schema').LessonContent>} */
export default {
  'git-basics': {
    overview: [
      "Todo proyecto serio es una larga discusión con su propio pasado: qué cambió, cuándo, por qué y quién lo hizo. Git es la herramienta que mantiene esa discusión honesta. Registra el historial de tus archivos como una cadena de instantáneas para que puedas moverte en el tiempo: comparar, revertir, crear ramas y reconstruir exactamente cómo se veía el código en cualquier día que importara.",
      "Esta lección cubre qué hace que Git sea distribuido, cómo se crea un repositorio y las tres áreas por las que pasa cada cambio: el directorio de trabajo donde editas, el área de preparación donde armas un commit y el repositorio donde vive el historial.",
    ],
    learn: [
      {
        heading: 'Distribuido por diseño',
        body: [
          "Los sistemas antiguos eran centralizados: un servidor guardaba el historial y tú tomabas prestadas partes de él. Git es distribuido: cuando clonas un repositorio obtienes el historial completo, cada commit hasta el primero, en tu propia máquina. Puedes hacer commits, crear ramas, inspeccionar el registro y comparar versiones sin red, porque el proyecto completo vive localmente en un directorio oculto .git.",
          "Ese diseño tiene dos consecuencias que vale la pena interiorizar temprano. Primero, casi todo es rápido, porque es local: no hay viaje de ida y vuelta a un servidor para ver los cambios de ayer. Segundo, cada clon es una copia de seguridad completa; pierde el servidor central y la copia de cualquier desarrollador puede restaurar el proyecto entero. Compartir es un acto deliberado y separado (push y pull), no algo que sucede a tus espaldas.",
        ],
      },
      {
        heading: 'Las tres áreas',
        body: [
          "Un cambio en Git viaja por tres lugares. El directorio de trabajo son los archivos que ves y editas. El área de preparación (también llamada índice) es un espacio de espera donde armas precisamente lo que contendrá la siguiente instantánea. El repositorio es el historial confirmado en sí, guardado en .git. Editas en la primera, preparas en la segunda y haces commit en la tercera.",
          "El área de preparación es la parte que los principiantes subestiman. Existe para que un commit sea una unidad deliberada y cuidada, en lugar de «lo que estuviera tirado por ahí». Puedes editar cinco archivos pero preparar solo dos, confirmando un solo cambio coherente y dejando el resto para después. `git init` crea un repositorio nuevo y vacío, `git clone <url>` copia uno existente con todo su historial, y `git status` es tu compañero constante: te dice en todo momento qué archivos no están rastreados, están modificados o están preparados.",
        ],
      },
      {
        heading: 'Configurar Git e ignorar archivos',
        body: [
          "Antes de tu primer commit, dile a Git quién eres: `git config --global user.name \"Ana Silva\"` y `git config --global user.email ana@example.com`. Esos datos se registran en cada commit. Otros ajustes útiles incluyen `git config --global init.defaultBranch main` y un editor por defecto para los mensajes de commit. `git config --list --show-origin` muestra cada ajuste y el archivo del que vino.",
          "Un archivo `.gitignore` lista los patrones que Git nunca debe rastrear: la salida de compilación (`dist/`, `*.o`), las dependencias (`node_modules/`), los archivos del editor y, sobre todo, los secretos como `.env`. Agrégalo al inicio de un proyecto; ignorar un archivo que ya está confirmado no lo elimina del historial. `git check-ignore -v file` explica qué regla ignora un archivo, y las plantillas estilo gitignore.io dan listas iniciales razonables por lenguaje.",
        ],
      },
    ],
    examples: [
      {
        title: 'Primer repositorio',
        code: "$ git init demo && cd demo\n$ echo '# Demo' > README.md\n$ git status --short\n?? README.md\n$ git add README.md\n$ git commit -m \"Add README\"\n$ git log --oneline\na1b2c3d Add README",
        explanation: "Los archivos pasan de no rastreados a preparados (git add) y a confirmados (git commit). git status te dice en qué estado está cada archivo.",
      },
    ],
    cheatSheet: [
      ['VCS distribuido', 'Cada clon guarda el historial completo; trabaja y haz commits sin conexión'],
      ['Repositorio (.git)', 'Carpeta oculta con todo el historial, objetos, referencias y configuración'],
      ['Directorio de trabajo', 'Los archivos que realmente ves y editas'],
      ['Área de preparación (índice)', 'Espacio de espera para exactamente lo que contendrá el siguiente commit'],
      ['git init', 'Crear un repositorio nuevo y vacío en la carpeta actual'],
      ['git clone <url>', 'Copiar un repositorio remoto, historial completo incluido'],
      ['git status', 'Mostrar archivos no rastreados, modificados y preparados: tu primera parada'],
      ['Instantánea, no diff', 'Un commit registra el estado del proyecto, no solo los cambios de líneas'],
    ],
    further_reading: [
      { title: 'Documentación de Git', url: 'https://git-scm.com/doc' },
      { title: 'Pro Git — Acerca del control de versiones', url: 'https://git-scm.com/book/en/v2/Getting-Started-About-Version-Control' },
      { title: 'Pro Git — Instalar Git', url: 'https://git-scm.com/book/en/v2/Getting-Started-Installing-Git' },
    ],
  },
  'git-staging-commits': {
    overview: [
      "Un commit es el átomo del historial de Git: una instantánea etiquetada a la que puedes volver, con la que puedes comparar o que puedes deshacer. Hacer buenos commits es una habilidad, no una formalidad: un historial ordenado de cambios pequeños y bien descritos es un regalo para cada futuro lector del proyecto, empezando por ti dentro de seis meses.",
      "Esta lección cubre el ciclo de preparar y luego confirmar, inspeccionar lo que estás a punto de registrar con diff, leer el historial con log, mantener el ruido fuera con .gitignore y la regla que más importa: nunca confirmar un secreto.",
    ],
    learn: [
      {
        heading: 'Preparar, luego confirmar',
        body: [
          "`git add <file>` copia los cambios actuales de un archivo al área de preparación; `git add .` prepara todo lo que está bajo el directorio actual. Luego `git commit -m \"mensaje\"` registra exactamente lo que está preparado —y solo lo que está preparado— como un nuevo commit. Los cambios que quedan sin preparar permanecen en tu directorio de trabajo, intactos. Este ritmo en dos pasos es lo que te permite dividir una tarde desordenada de ediciones en varios commits limpios y lógicos.",
          "Antes de confirmar, mira. `git diff` muestra los cambios no preparados (directorio de trabajo contra área de preparación), y `git diff --staged` muestra lo que estás a punto de confirmar (área de preparación contra el último commit). Revisar tu propio diff atrapa líneas de depuración sueltas, eliminaciones accidentales y el secreto ocasional antes de que entren al historial. Si preparaste algo por error, `git restore --staged <file>` lo saca del área de preparación dejando tus ediciones intactas.",
        ],
      },
      {
        heading: 'Historial, higiene y secretos',
        body: [
          "`git log` imprime el historial de commits, el más nuevo primero; `git log --oneline` comprime cada commit en una sola línea legible, y `git show <commit>` expande un commit en su diff completo. Un buen mensaje de commit explica por qué se hizo un cambio, no solo qué: el diff ya muestra el qué. Mantén los commits pequeños y enfocados para que cada uno pueda entenderse, revisarse y revertirse por su cuenta.",
          "Un archivo .gitignore lista los patrones que Git nunca debe rastrear: salida de compilación, carpetas de dependencias como node_modules, configuración local y, sobre todo, secretos como archivos .env y claves privadas. Esto importa enormemente porque Git guarda el historial para siempre: una contraseña confirmada una vez y «eliminada» en el siguiente commit sigue en el historial, totalmente recuperable. El hábito es simple y no negociable: los secretos van en .gitignore, nunca en un commit, y todo lo que se filtre debe rotarse, no solo eliminarse.",
        ],
      },
      {
        heading: 'Escribir buenos mensajes de commit',
        body: [
          "Un mensaje de commit es una nota para un futuro lector, a menudo tú mismo, que trata de entender por qué cambió el código. Una convención muy usada es una línea de resumen corta de unos 50 caracteres en imperativo («Fix rounding in invoice totals», no «Fixed stuff»), una línea en blanco y luego un cuerpo que explica por qué el cambio era necesario y cualquier cosa no obvia sobre cómo. El diff ya muestra qué cambió.",
          "Mantén cada commit en un solo cambio lógico, para que pueda revisarse, revertirse o copiarse (cherry-pick) por su cuenta. Algunos equipos adoptan Conventional Commits (`feat:`, `fix:`, `docs:`), que permite a las herramientas generar registros de cambios y números de versión automáticamente. Antes de confirmar, lee `git diff --staged` una vez más; es la revisión más barata que existe, y atrapa código de depuración y secretos.",
        ],
      },
    ],
    examples: [
      {
        title: 'Preparar parte de un cambio',
        code: '$ git add -p app.py          # elige los bloques: y = preparar, n = omitir\n$ git diff --staged          # lo que se confirmará\n$ git diff                   # lo que sigue sin preparar\n$ git commit -m "Fix rounding in invoice totals"',
        explanation: "La preparación interactiva permite que una sesión de trabajo desordenada se convierta en varios commits enfocados, cada uno con un mensaje claro.",
      },
    ],
    cheatSheet: [
      ['git add <file>', 'Preparar los cambios de un archivo para el siguiente commit (git add . prepara todo)'],
      ['git commit -m "…"', 'Registrar los cambios preparados como un nuevo commit'],
      ['git diff', 'Cambios no preparados: directorio de trabajo contra área de preparación'],
      ['git diff --staged', 'Cambios preparados: lo que contendrá el siguiente commit'],
      ['git log --oneline', 'Historial compacto, un commit por línea'],
      ['git restore --staged <f>', 'Sacar un archivo de la preparación sin perder tus ediciones'],
      ['.gitignore', 'Patrones que Git nunca rastrea: compilación, dependencias, secretos'],
      ['Regla de secretos', 'El historial es para siempre: nunca confirmes secretos; rota lo que se filtre'],
    ],
    further_reading: [
      { title: 'Pro Git — Registrar cambios', url: 'https://git-scm.com/book/en/v2/Git-Basics-Recording-Changes-to-the-Repository' },
      { title: 'Documentación de git-add', url: 'https://git-scm.com/docs/git-add' },
      { title: 'Documentación de git-commit', url: 'https://git-scm.com/docs/git-commit' },
    ],
  },
  'git-remotes': {
    overview: [
      "Un commit vive en tu máquina hasta que lo compartes deliberadamente. Los remotos son el modelo de Git para otras copias del repositorio —en GitHub, GitLab, el servidor de un colega— y los comandos push/pull/fetch son la forma en que tu historial local y el historial compartido se mantienen sincronizados.",
      "Esta lección cubre qué es un remoto, la diferencia entre fetch y pull, las ramas de seguimiento que recuerdan a dónde empujar, y la disciplina que evita que la colaboración se convierta en una pesadilla de fusiones.",
    ],
    learn: [
      {
        heading: 'Remotos, push y pull',
        body: [
          "Un remoto es una referencia con nombre a otra copia del repositorio. Cuando clonas, Git agrega automáticamente uno llamado origin que apunta a la fuente; `git remote -v` los lista con sus URL. `git push` sube tus commits locales a una rama remota, y `git pull` trae los commits remotos y los fusiona en tu rama actual. Nada cruza la red a menos que lo pidas: tus commits se acumulan localmente hasta que empujas.",
          "El primer push de una rama suele establecer su upstream: `git push -u origin main` sube main y registra origin/main como su rama de seguimiento, de modo que después un simple `git push` o `git pull` conoce el destino sin que lo repitas. Puedes tener más de un remoto: un patrón común en código abierto nombra tu propio fork origin y el proyecto del que lo bifurcaste upstream.",
        ],
      },
      {
        heading: 'Fetch contra pull, y colaborar limpiamente',
        body: [
          "`git fetch` y `git pull` se confunden a menudo. Fetch descarga los nuevos commits del remoto pero no toca tu rama de trabajo: simplemente actualiza tu vista de lo que tiene el remoto, permitiéndote inspeccionar los cambios entrantes antes de integrarlos. Pull es fetch más una fusión automática en tu rama actual. Cuando quieras mirar antes de saltar, fetch; cuando estés listo para integrar, pull.",
          "El hábito que evita el dolor es hacer pull antes de empezar a trabajar y empujar seguido. Empezar el día con código que tus compañeros cambiaron hace horas significa una reconciliación más grande y desordenada después. Y trata `git push --force` como un arma cargada: en una rama compartida puede borrar los commits de otras personas. Si de verdad debes reescribir una rama empujada, prefiere `--force-with-lease`, que se niega a sobrescribir trabajo que no has visto, y nunca fuerces el push de una rama sobre la que otros construyen.",
        ],
      },
      {
        heading: 'Autenticación, forks y mantenerse al día',
        body: [
          "A los remotos se llega por HTTPS o SSH. HTTPS usa un token de acceso personal o un administrador de credenciales en lugar de la contraseña de tu cuenta; SSH usa un par de claves, con la clave pública agregada a tu cuenta de alojamiento. `git remote -v` muestra la URL de cada remoto, y `git remote set-url origin git@github.com:org/repo.git` cambia un clon de HTTPS a SSH.",
          "Cuando contribuyes a un proyecto al que no puedes empujar, lo bifurcas (fork) y clonas tu fork como `origin`, luego agregas el original como `upstream`: `git remote add upstream https://github.com/org/repo.git`. Para mantenerte al día, `git fetch upstream` y fusiona o haz rebase de `upstream/main` en tu rama. `git push --force-with-lease` es la forma segura de actualizar una rama después de un rebase: se niega si alguien más empujó mientras tanto.",
        ],
      },
    ],
    examples: [
      {
        title: 'Fetch, inspeccionar, luego integrar',
        code: "$ git fetch origin\n$ git log --oneline main..origin/main     # commits que aún no tienes\n4e5f6a7 Update dependencies\n$ git merge --ff-only origin/main         # o: git pull --rebase\n$ git push -u origin feature/login        # establecer upstream en el primer push",
        explanation: "fetch siempre es seguro: descarga sin tocar tus ramas, para que puedas mirar antes de fusionar.",
      },
    ],
    cheatSheet: [
      ['Remoto', 'Referencia con nombre a otra copia del repo; por defecto origin'],
      ['git push', 'Subir los commits locales a la rama remota'],
      ['git pull', 'Traer los cambios remotos Y fusionarlos en tu rama'],
      ['git fetch', 'Descargar los cambios remotos SIN fusionar: mira antes de saltar'],
      ['git push -u origin main', 'Empujar y establecer el upstream para futuros push/pull'],
      ['git remote -v', 'Listar los remotos y sus URL de fetch/push'],
      ['Pull antes de trabajar', 'Integra temprano los cambios de otros para evitar conflictos grandes'],
      ['--force-with-lease', 'Push forzado más seguro; se niega a aplastar trabajo no visto'],
    ],
    further_reading: [
      { title: 'Pro Git — Trabajar con remotos', url: 'https://git-scm.com/book/en/v2/Git-Basics-Working-with-Remotes' },
      { title: 'Documentación de git-push', url: 'https://git-scm.com/docs/git-push' },
      { title: 'Documentación de git-fetch', url: 'https://git-scm.com/docs/git-fetch' },
    ],
  },
  'git-branching': {
    overview: [
      "Las ramas son donde Git deja de ser una herramienta de copia de seguridad y se convierte en una forma de trabajar. Una rama es una línea de desarrollo barata y desechable: prueba una idea, construye una funcionalidad, corrige un error, todo sin perturbar la línea principal estable hasta que estés listo para fusionarla.",
      "Esta lección cubre qué es realmente una rama (un puntero móvil), qué sigue HEAD, cómo crear ramas y cambiar entre ellas, y cómo la fusión vuelve a unir historiales divergentes, a veces como avance rápido (fast-forward), a veces como un verdadero commit de fusión.",
    ],
    learn: [
      {
        heading: 'Ramas y HEAD',
        body: [
          "Bajo el capó, una rama no es casi nada: un puntero ligero y móvil a un commit. Crear una no copia ningún archivo: solo escribe una nueva referencia, por eso crear ramas en Git es instantáneo y por eso deberías hacerlo libremente. HEAD es el puntero a tu rama actual, y por tanto al commit en el que estás; cambiar de rama mueve HEAD y actualiza tu directorio de trabajo para que coincida.",
          "`git switch -c <name>` (o el antiguo `git checkout -b <name>`) crea una rama desde tu commit actual y te mueve a ella. `git branch` lista las ramas, marcando la actual; `git switch main` te devuelve a main. El modelo mental es simple y poderoso: los commits forman un grafo, las ramas son notas adhesivas que apuntan a commits de ese grafo, y HEAD es la nota que dice «estás aquí».",
        ],
      },
      {
        heading: 'Fusionar las ramas de vuelta',
        body: [
          "`git merge <branch>` integra los commits de otra rama en la que estás. Cuando tu rama actual no ha avanzado desde que la otra se separó, Git puede simplemente deslizar el puntero hacia adelante: una fusión de avance rápido, sin commit extra, porque el historial ya es lineal. Cuando ambas ramas tienen commits nuevos, Git realiza una verdadera fusión de tres vías y registra un commit de fusión con dos padres, uniendo las dos líneas de historial.",
          "El ritmo cotidiano es: una rama para cada funcionalidad o corrección, commits allí hasta terminar, cambiar a main y fusionar la rama. Esto mantiene main publicable mientras el trabajo avanza en aislamiento, y hace que cada cambio sea revisable como una unidad. Cuando una rama se fusiona y ya no se necesita, `git branch -d <name>` la elimina limpiamente (usa -D solo para forzar la eliminación de trabajo no fusionado que estás seguro de querer fuera).",
        ],
      },
      {
        heading: 'Inspeccionar y ordenar ramas',
        body: [
          "`git branch -vv` lista las ramas locales con su último commit y la rama remota que cada una sigue, incluyendo cuánto va por delante o por detrás. `git branch --merged main` muestra las ramas cuyo trabajo ya está en main y pueden eliminarse con `git branch -d`. `-D` fuerza la eliminación de trabajo no fusionado, así que úsalo solo cuando estés seguro. `git fetch --prune` elimina las ramas de seguimiento remoto que fueron borradas en el servidor.",
          "`git log --oneline --graph --all` dibuja toda la estructura de ramas en la terminal, lo que ayuda cuando no sabes dónde empezó una rama o qué traerá una fusión. `git log main..feature` lista los commits en feature que aún no están en main, y `git diff main...feature` muestra los cambios que la rama feature introdujo desde que divergió.",
        ],
      },
    ],
    examples: [
      {
        title: 'Ciclo de vida de una rama de funcionalidad',
        code: '$ git switch -c feature/search\n# ...commits...\n$ git switch main && git pull\n$ git merge --no-ff feature/search\n$ git branch -d feature/search\n$ git log --oneline --graph -5',
        explanation: "Las ramas son punteros baratos a commits. --no-ff mantiene un commit de fusión para que la funcionalidad siga visible como una unidad en el historial.",
      },
    ],
    cheatSheet: [
      ['Rama', 'Un puntero ligero y móvil a un commit: barata de crear'],
      ['HEAD', 'Puntero a tu rama actual (y al commit en el que estás)'],
      ['git switch -c <name>', 'Crear una rama y moverte a ella'],
      ['git switch <name>', 'Moverte a una rama existente; actualiza el directorio de trabajo'],
      ['git merge <branch>', 'Integrar otra rama en la actual'],
      ['Avance rápido (fast-forward)', 'Mover el puntero hacia adelante cuando el historial es lineal: sin commit de fusión'],
      ['Commit de fusión', 'Creado cuando ambas ramas divergieron; tiene dos padres'],
      ['git branch -d <name>', 'Eliminar una rama fusionada (-D fuerza la eliminación)'],
    ],
    further_reading: [
      { title: 'Pro Git — Las ramas en pocas palabras', url: 'https://git-scm.com/book/en/v2/Git-Branching-Branches-in-a-Nutshell' },
      { title: 'Documentación de git-branch', url: 'https://git-scm.com/docs/git-branch' },
      { title: 'Documentación de git-checkout', url: 'https://git-scm.com/docs/git-checkout' },
    ],
  },
  'git-conflicts': {
    overview: [
      "Tarde o temprano dos ramas cambian las mismas líneas, y Git se detiene para preguntarte qué versión gana. Un conflicto de fusión no es un error: es Git negándose a adivinar. Resolver uno es una habilidad rutinaria y aprendible, y entenderla disuelve la mayor parte del miedo que los principiantes asocian a fusionar.",
      "Esta lección cubre qué causa un conflicto, cómo leer y resolver los marcadores que Git deja en un archivo, y la elección más profunda entre fusión (merge) y rebase para integrar el trabajo de una rama sobre otra.",
    ],
    learn: [
      {
        heading: 'Leer y resolver un conflicto',
        body: [
          "Un conflicto sucede cuando dos ramas editan la misma región de un archivo de formas incompatibles; Git puede fusionar automáticamente los cambios que tocan lugares distintos, pero las ediciones que se solapan te las deja a ti. Marca el archivo con tres delimitadores: todo entre `<<<<<<<` y `=======` es la versión de tu rama actual, todo entre `=======` y `>>>>>>>` es la versión entrante. Editas la región hasta el resultado final correcto y eliminas los tres marcadores.",
          "Una vez que el archivo se lee como debe, haz `git add` del archivo para marcar el conflicto como resuelto, luego `git commit` (o `git merge --continue`) para completar la fusión. Si decides que todo fue un error, `git merge --abort` devuelve la rama a su estado anterior a la fusión. Una lección aprendida a la mala en este mismo proyecto: confirmar un archivo con los marcadores de conflicto todavía dentro rompe el código; un hook pre-commit que busca `<<<<<<<` es un seguro barato.",
        ],
      },
      {
        heading: 'Fusión contra rebase',
        body: [
          "Hay dos formas de traer el último trabajo de main a tu rama de funcionalidad. `git merge main` crea un commit de fusión que une los historiales, preservando exactamente lo que pasó: ramas, bifurcaciones y todo. `git rebase main`, en cambio, reproduce los commits de tu rama uno por uno sobre el main actual, produciendo un historial limpio y lineal, como si hubieras empezado desde main hoy. El rebase reescribe tus commits, dándoles nuevos hashes.",
          "El compromiso es honestidad contra orden, y la regla de oro resuelve la mayoría de las discusiones: nunca hagas rebase de commits que ya empujaste y compartiste. Reescribir el historial público cambia los hashes bajo los pies de tus colaboradores y rompe sus clones. Haz rebase libremente en tu propio trabajo local no empujado para ordenarlo antes de compartir; usa fusión para integrar cualquier cosa que otros ya tengan. Los conflictos también pueden ocurrir durante un rebase: resuelve, `git add`, luego `git rebase --continue`.",
        ],
      },
      {
        heading: 'Herramientas que facilitan los conflictos',
        body: [
          "Configurar `git config --global merge.conflictstyle zdiff3` agrega una tercera sección a los marcadores de conflicto que muestra la versión del ancestro común, lo que hace mucho más fácil ver qué cambió cada lado. `git mergetool` abre una herramienta visual de fusión configurada, y la mayoría de los editores, incluido VS Code, muestran los conflictos con botones para aceptar cualquiera de los lados o ambos. Después de resolver, ejecuta las pruebas antes de confirmar: una fusión sin conflictos aún puede producir código roto.",
          "Si resuelves el mismo conflicto repetidamente, por ejemplo al hacer rebase de una rama de larga vida, activa rerere (`git config --global rerere.enabled true`), que registra cómo resolviste un conflicto y lo reaplica automáticamente la próxima vez. Los conflictos son menos y más pequeños cuando las ramas son de corta vida y se fusionan a menudo.",
        ],
      },
    ],
    examples: [
      {
        title: 'Resolver un conflicto de fusión',
        code: "<<<<<<< HEAD\nTIMEOUT = 30\n=======\nTIMEOUT = 60\n>>>>>>> feature/slow-api\n\n# edita hasta el resultado buscado, quita los marcadores:\nTIMEOUT = 60\n$ git add config.py && git commit",
        explanation: "Git marca ambas versiones; tú decides el resultado correcto y luego lo preparas para marcar el conflicto como resuelto. Ejecuta las pruebas antes de confirmar.",
      },
    ],
    cheatSheet: [
      ['Conflicto de fusión', 'Dos ramas cambiaron las mismas líneas; Git te pide que elijas'],
      ['<<<<<<< ======= >>>>>>>', 'Marcadores alrededor de las dos versiones: edita y ELIMINA los tres'],
      ['Resolver', 'Edita hasta el resultado correcto, git add del archivo, luego git commit'],
      ['git merge --abort', 'Abandonar y volver al estado anterior a la fusión'],
      ['git merge main', 'Integrar con un commit de fusión; preserva el historial verdadero'],
      ['git rebase main', 'Reproducir tus commits sobre main; lineal, nuevos hashes'],
      ['Regla de oro', 'Nunca hagas rebase de commits ya empujados/compartidos'],
      ['git rebase --continue', 'Continuar después de resolver un conflicto en pleno rebase'],
    ],
    further_reading: [
      { title: 'Pro Git — Ramas y fusiones básicas', url: 'https://git-scm.com/book/en/v2/Git-Branching-Basic-Branching-and-Merging' },
      { title: 'Documentación de git-merge', url: 'https://git-scm.com/docs/git-merge' },
      { title: 'Pro Git — Fusión avanzada', url: 'https://git-scm.com/book/en/v2/Git-Tools-Advanced-Merging' },
    ],
  },
  'git-undo': {
    overview: [
      "El mayor regalo de Git es que casi nada se pierde de verdad, si conoces el comando correcto. Deshacer cambios es toda una caja de herramientas, no un solo botón, y elegir la herramienta equivocada es como la gente realmente pierde trabajo. La distinción que más importa: si un cambio sigue siendo privado o ya está compartido.",
      "Esta lección cubre descartar ediciones, des-confirmar con reset, deshacer con seguridad un commit compartido con revert, guardar trabajo con stash y el reflog: la red de seguridad que puede recuperar commits que creías perdidos.",
    ],
    learn: [
      {
        heading: 'Restore, reset y revert',
        body: [
          "`git restore <file>` tira las ediciones no preparadas de un archivo, devolviéndolo al último estado confirmado: es destructivo, así que asegúrate. Para deshacer un commit, `git reset` mueve el puntero de tu rama hacia atrás; `--soft HEAD~1` mantiene los cambios preparados (ideal para volver a confirmar de otra forma), `--mixed` (el predeterminado) los mantiene en el directorio de trabajo sin preparar, y `--hard` los descarta por completo. Ese último es el filo más afilado de Git: `git reset --hard` puede borrar trabajo no confirmado sin forma de deshacerlo.",
          "Reset reescribe el historial, lo que lo hace incorrecto para commits que ya empujaste. Para esos, usa `git revert <commit>`: crea un nuevo commit que deshace los cambios del objetivo, dejando el original en su lugar. Como revert solo agrega al historial en lugar de reescribirlo, es seguro en ramas compartidas, donde reset rompería los clones de tus colaboradores.",
        ],
      },
      {
        heading: 'Stash y la red de seguridad del reflog',
        body: [
          "`git stash` guarda tus cambios no confirmados y te entrega un árbol de trabajo limpio: perfecto cuando necesitas cambiar de rama a mitad de un pensamiento o hacer pull sin confirmar trabajo a medias. `git stash pop` reaplica el stash más reciente y lo quita de la lista; `git stash apply` lo reaplica pero lo conserva. Y `git commit --amend` reemplaza el último commit, permitiéndote corregir su mensaje o incorporar un archivo olvidado, pero evita enmendar cualquier cosa que ya hayas empujado.",
          "El reflog es la función que convierte la mayoría de los pánicos de «perdí mi trabajo» en una reparación de dos minutos. `git reflog` registra todos los lugares donde ha estado HEAD: cada commit, reset, checkout y fusión, incluso commits a los que ya ninguna rama apunta. Después de un mal `reset --hard`, el reflog sigue listando el commit desde el que hiciste reset, y puedes recuperarlo. Git muy rara vez elimina tus commits de inmediato; el reflog es cómo los encuentras de nuevo.",
        ],
      },
      {
        heading: 'Elegir el deshacer más seguro',
        body: [
          "Antes de deshacer cualquier cosa, comprueba si los commits han sido empujados. El historial local no empujado puede reescribirse libremente con `git reset`, `git commit --amend` o un rebase interactivo. El historial compartido no debería reescribirse, porque las copias de los colaboradores aún contienen los commits antiguos; usa `git revert`, que agrega un nuevo commit que deshace el cambio, y funciona incluso para fusiones con `git revert -m 1 <merge>`.",
          "`git reset` tiene tres modos. `--soft` mueve la rama pero mantiene tus cambios preparados, `--mixed` (el predeterminado) los mantiene sin preparar, y `--hard` los descarta. El trabajo no confirmado perdido por `--hard` es muy difícil de recuperar, así que primero guarda un stash o haz commit. Para recuperar un solo archivo de un commit anterior, `git restore --source=<commit> path/to/file` es preciso y deja todo lo demás en paz.",
        ],
      },
    ],
    examples: [
      {
        title: 'Elige el deshacer correcto',
        code: "Situación                                 Comando\n----------------------------------------  -------------------------------\nDescartar ediciones no preparadas         git restore app.py\nSacar un archivo de la preparación        git restore --staged app.py\nCorregir el mensaje del último commit     git commit --amend\nDeshacer un commit empujado con seguridad git revert <sha>\nEncontrar un commit «perdido»             git reflog",
        explanation: "Reescribe solo el historial no empujado; para cualquier cosa compartida, revert crea un nuevo commit que deshace el cambio.",
      },
    ],
    cheatSheet: [
      ['git restore <file>', 'Descartar las ediciones no preparadas de un archivo (destructivo)'],
      ['git reset --soft HEAD~1', 'Deshacer el último commit, mantener sus cambios preparados'],
      ['git reset --hard', 'Reset y BORRAR los cambios de trabajo/preparados: sin vuelta atrás'],
      ['git revert <commit>', 'Nuevo commit que deshace uno: seguro para el historial compartido'],
      ['git commit --amend', 'Reemplazar el último commit (no enmiendes commits empujados)'],
      ['git stash / pop', 'Guardar los cambios no confirmados y luego reaplicarlos'],
      ['git reflog', 'Registro de dónde ha estado HEAD: recupera commits «perdidos»'],
      ['revert contra reset', '¿Empujado? revert. ¿Solo local? reset está bien'],
    ],
    further_reading: [
      { title: 'Documentación de git-reset', url: 'https://git-scm.com/docs/git-reset' },
      { title: 'Documentación de git-revert', url: 'https://git-scm.com/docs/git-revert' },
      { title: 'Pro Git — Deshacer cosas', url: 'https://git-scm.com/book/en/v2/Git-Basics-Undoing-Things' },
    ],
  },
  'git-workflows': {
    overview: [
      "Los comandos son solo la mitad de Git; la otra mitad es cómo un equipo acuerda usarlos. Un flujo de trabajo (workflow) es la coreografía compartida —dónde sucede el trabajo, cómo se revisa y cómo aterriza en la línea principal— que permite que muchas personas cambien la misma base de código sin caos.",
      "Esta lección cubre el flujo de ramas de funcionalidad y las solicitudes de extracción (pull requests), las herramientas de limpieza del rebase interactivo y el cherry-pick, las etiquetas de versión (tags) y las formas generales del desarrollo basado en tronco (trunk-based) contra GitFlow.",
    ],
    learn: [
      {
        heading: 'Ramas de funcionalidad y solicitudes de extracción',
        body: [
          "El modelo dominante es simple: cada cambio —una funcionalidad, una corrección— obtiene su propia rama desde main, se desarrolla en aislamiento y se propone de vuelta mediante una solicitud de extracción (llamada merge request en algunas plataformas). Una solicitud de extracción es donde sucede la revisión: los compañeros leen el diff, comentan, piden cambios, y las comprobaciones de integración continua ejecutan el lint, las pruebas y la compilación para que el código roto no pueda fusionarse. Solo cuando está aprobada y en verde, la rama aterriza en main.",
          "Mantén las solicitudes de extracción pequeñas. Un cambio enfocado de unos pocos archivos se revisa con cuidado en minutos; una megarrama de mil líneas se aprueba sin mirar, esconde errores y es dolorosa de revertir. Las ramas pequeñas se fusionan a menudo, mantienen main cerca del trabajo de todos y reducen los conflictos: todo el sistema funciona mejor cuando cada unidad de cambio es algo que un humano realmente puede mantener en su cabeza.",
        ],
      },
      {
        heading: 'Dar forma al historial y a las versiones',
        body: [
          "Antes de compartir una rama, puedes ordenarla. `git rebase -i` (rebase interactivo) te permite reordenar, editar, descartar o aplastar (squash) commits: plegar «wip», «fix typo» y «actually fix it» en un solo commit limpio que cuenta una historia coherente. `git cherry-pick <commit>` copia un solo commit de una rama a otra, la forma estándar de aplicar una corrección urgente (hotfix) entre ramas. Y `git tag v1.2.0` marca un commit específico como una versión, dando a los humanos y a los sistemas de despliegue un nombre estable al que apuntar.",
          "Los equipos eligen una forma general. El desarrollo basado en tronco mantiene a todos fusionando cambios pequeños en main con frecuencia, a menudo detrás de banderas de funcionalidad (feature flags), lo que conviene a la entrega continua. GitFlow usa ramas develop y release de vida más larga, con un camino más ceremonioso a producción, lo que conviene a versiones numeradas y programadas. Los flujos con fork, comunes en código abierto, dan a cada colaborador su propia copia en el servidor desde la que propone. No hay una única respuesta correcta, solo la que tu equipo realmente sigue.",
        ],
      },
      {
        heading: 'Proteger la rama principal',
        body: [
          "Sea cual sea el flujo que use un equipo, la rama principal siempre debería estar lista para publicar. Las plataformas de alojamiento lo imponen con reglas de protección de rama: exigir solicitudes de extracción en lugar de push directos, exigir al menos una revisión aprobatoria, exigir que las comprobaciones de CI pasen y exigir que las ramas estén al día antes de fusionar. Un archivo CODEOWNERS dirige automáticamente las revisiones de rutas sensibles, como infraestructura o código de autenticación, a las personas correctas.",
          "Acuerden cómo se fusionan las solicitudes de extracción. Un commit de fusión preserva cada commit y la forma de la rama; la fusión squash colapsa una rama en un solo commit en main, dando un historial ordenado; la fusión con rebase reproduce los commits en línea recta. Muchos equipos usan squash por defecto. Los commits y etiquetas firmados (firma GPG o SSH) permiten a los revisores verificar quién escribió un cambio.",
        ],
      },
    ],
    examples: [
      {
        title: 'Flujo basado en tronco con una solicitud de extracción',
        code: '$ git switch -c fix/null-total main\n$ git commit -am "Handle empty cart total"\n$ git push -u origin fix/null-total\n# abrir PR -> CI ejecuta pruebas -> revisión -> fusión squash a main en un día\n$ git switch main && git pull && git branch -d fix/null-total',
        explanation: "Las ramas de corta vida fusionadas a diario mantienen los conflictos pequeños; las funcionalidades sin terminar se esconden tras banderas en lugar de ramas de larga vida.",
      },
    ],
    cheatSheet: [
      ['Flujo de ramas de funcionalidad', 'Una rama por cambio, fusionada vía revisión: main se mantiene estable'],
      ['Solicitud de extracción (pull request)', 'Propuesta de fusión, con revisión, discusión y puertas de CI'],
      ['CI en una PR', 'Ejecuta lint/pruebas/compilación para que el código roto no se fusione'],
      ['git rebase -i', 'Interactivo: reordenar, editar, descartar o aplastar commits antes de compartir'],
      ['Squash', 'Plegar varios commits en un solo cambio limpio y lógico'],
      ['git cherry-pick <commit>', 'Aplicar un solo commit de una rama en otra'],
      ['git tag v1.2.0', 'Marcar un commit como una versión'],
      ['Tronco contra GitFlow', 'Fusiones pequeñas y frecuentes a main contra ramas de versión de larga vida'],
    ],
    further_reading: [
      { title: 'Pro Git — Flujos de trabajo con ramas', url: 'https://git-scm.com/book/en/v2/Git-Branching-Branching-Workflows' },
      { title: 'GitHub Flow', url: 'https://docs.github.com/en/get-started/using-github/github-flow' },
      { title: 'Comparar flujos de trabajo de Git — Atlassian', url: 'https://www.atlassian.com/git/tutorials/comparing-workflows' },
    ],
  },
  'git-internals-hygiene': {
    overview: [
      "Git puede sentirse como magia hasta que ves el puñado de ideas simples que hay debajo, y esas ideas explican por qué algunas operaciones son seguras, por qué otras son peligrosas y por qué el historial es tan difícil de falsificar. Entender el modelo de objetos convierte Git de un conjunto de conjuros memorizados en un sistema sobre el que puedes razonar.",
      "Esta lección cubre cómo los commits se identifican mediante hashes criptográficos, los cuatro tipos de objetos, el grafo de commits y las disciplinas de buenas prácticas —mantener los secretos fuera, firmar commits, manejar archivos grandes y nunca reescribir el historial compartido— que mantienen un repositorio sano y confiable.",
    ],
    learn: [
      {
        heading: 'El modelo de objetos',
        body: [
          "Todo en Git es un objeto con hash guardado bajo .git/objects. Hay cuatro tipos: un blob guarda el contenido de un archivo, un tree representa un directorio (nombres que apuntan a blobs y a otros trees), un commit apunta a un tree más su(s) commit(s) padre(s) y lleva el autor y el mensaje, y un tag puede anotar un objeto específico. Cada objeto se nombra por un hash criptográfico de su contenido: históricamente SHA-1, ahora en transición a SHA-256.",
          "El hash por contenido es lo que hace el historial evidente ante falsificaciones: cambia un solo byte en cualquier commit y su hash cambia, lo que a su vez cambia el hash de cada descendiente. Los commits en sí forman un grafo dirigido acíclico (DAG), cada uno apuntando hacia atrás a sus padres, y las ramas y fusiones son simplemente nodos y aristas en ese grafo. Esto también explica por qué reescribir un commit que todos los demás ya tienen es tan disruptivo: contenido nuevo significa hashes nuevos, y los historiales de tus colaboradores ya no se alinean con el tuyo.",
        ],
      },
      {
        heading: 'Mantener un repositorio sano',
        body: [
          "La disciplina más importante es mantener los secretos fuera. Como cada commit es permanente y direccionado por contenido, una contraseña confirmada sigue viviendo en el historial incluso después de «eliminarla»: así que usa .gitignore más un escáner de secretos como gitleaks en un hook pre-commit, y si algo se filtra, rota la credencial en lugar de confiar en una limpieza. Para la procedencia, firmar commits y etiquetas con GPG o SSH prueba criptográficamente quién los escribió, defendiéndote contra la suplantación en el registro.",
          "Algunos hábitos más mantienen los repositorios rápidos y sanos. Los binarios grandes inflan el historial de cada clon para siempre, así que guárdalos con Git LFS, que mantiene punteros ligeros en Git y los bytes en otro lugar. Escribe mensajes de commit que expliquen el porqué, porque los futuros depuradores los leerán. Y trata la regla de oro como sagrada: nunca reescribas el historial que ha sido compartido. La limpieza local antes de empujar es buena artesanía; reescribir el historial público es como rompes a todos los que están aguas abajo de ti.",
        ],
      },
      {
        heading: 'Archivos grandes, secretos y mantenimiento del repositorio',
        body: [
          "Git guarda cada versión de cada archivo para siempre, así que los archivos binarios grandes hacen los clones lentos y los repositorios enormes. Git LFS guarda archivos grandes como imágenes, modelos y conjuntos de datos en un servidor separado y mantiene solo pequeños archivos puntero en el repositorio. Rastrea patrones con `git lfs track \"*.psd\"` antes de confirmarlos.",
          "Si un secreto se confirma, trátalo como comprometido y revócalo de inmediato; luego elimínalo del historial con `git filter-repo` (el reemplazo recomendado de `git filter-branch`) o BFG, y fuerza el push, sabiendo que los clones y forks existentes aún guardan el historial antiguo. Prevénlo la próxima vez con un escáner de secretos pre-commit como gitleaks. `git gc` empaqueta objetos y limpia, y `git fsck` comprueba la integridad del repositorio.",
        ],
      },
    ],
    examples: [
      {
        title: 'Mirar dentro de un objeto commit',
        code: '$ git cat-file -p HEAD\ntree 9b2c...\nparent 4e5f...\nauthor Ana <ana@example.com> 1715500000 +0000\ncommitter Ana <ana@example.com> 1715500000 +0000\n\nAdd README\n$ git cat-file -p 9b2c...\n100644 blob 7d1e...    README.md',
        explanation: "Un commit apunta a un tree (una lista de directorio), que apunta a blobs (contenidos de archivos), todo direccionado por hash. Cambia cualquier byte y cada hash por encima cambia.",
      },
    ],
    cheatSheet: [
      ['Hash de commit', 'Hash criptográfico (SHA-1 → SHA-256) del contenido: falsificación evidente'],
      ['Tipos de objetos', 'blob (archivo), tree (directorio), commit, tag'],
      ['DAG', 'El historial es un grafo dirigido acíclico de commits enlazados a sus padres'],
      ['Secretos fuera', '.gitignore + un escáner (gitleaks); rota cualquier cosa que se filtre'],
      ['Commits firmados', 'Las firmas GPG/SSH prueban la autoría y derrotan la suplantación'],
      ['Git LFS', 'Guarda binarios grandes fuera del historial mediante punteros'],
      ['Buenos mensajes', 'Explica POR QUÉ: invaluable al depurar el historial después'],
      ['Regla de oro', 'Nunca reescribas el historial compartido; ordena solo el trabajo local'],
    ],
    further_reading: [
      { title: 'Pro Git — Fontanería y porcelana', url: 'https://git-scm.com/book/en/v2/Git-Internals-Plumbing-and-Porcelain' },
      { title: 'Documentación de git-gc', url: 'https://git-scm.com/docs/git-gc' },
      { title: 'Pro Git — Objetos de Git', url: 'https://git-scm.com/book/en/v2/Git-Internals-Git-Objects' },
    ],
  },
};
