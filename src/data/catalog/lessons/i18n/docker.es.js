// Traducción al español (registro « tú ») de las lecciones de Docker
// (8/8: docker-basics … docker-ops en orden de lecciones, completada
// el 2026-12-23) — fuente de autoría únicamente, leída por
// scripts/export-content.mjs. Nunca importar desde el código de la
// aplicación: los cuerpos premium traducidos pasan por la API de
// contenido con derecho de acceso, como el inglés. Estructura
// estrictamente paralela a ../docker.js — la prueba de paridad
// src/i18n/lessonI18n.test.js lo verifica. Los comandos, el código y
// las siglas se quedan en inglés; los comentarios y etiquetas se
// traducen.

/** @type {Record<string, import('../../schema').LessonContent>} */
export default {
  "docker-basics": {
    overview: [
      "Antes de los contenedores, entregar software era entregar esperanza: funcionaba en la computadora portátil del desarrollador, y todos cruzaban los dedos para que funcionara en producción. Un contenedor pone fin a esa apuesta agrupando la aplicación con todo lo que necesita — código, entorno de ejecución, bibliotecas — en una sola unidad portable que se comporta de forma idéntica dondequiera que se ejecute.",
      "Esta lección cubre qué son realmente los contenedores, en qué se diferencian de las máquinas virtuales, y el modelo imagen/contenedor en el corazón de Docker: una plantilla de solo lectura, y las instancias ejecutables creadas a partir de ella.",
    ],
    learn: [
      {
        heading: "Contenedores, no máquinas virtuales",
        body: [
          "Una máquina virtual virtualiza el hardware: cada una lleva un sistema operativo invitado completo, su propio kernel, su propia huella de memoria — pesada, lenta al arrancar, cara de ejecutar en cantidad. Un contenedor virtualiza el sistema operativo en su lugar. Los contenedores son procesos aislados en el host, separados por espacios de nombres de Linux y limitados en recursos por cgroups, todos compartiendo el kernel del host. El resultado arranca en milisegundos y sorbe memoria donde una VM la traga.",
          "Esa ligereza es todo el punto. Como los contenedores comparten el kernel, puedes ejecutar docenas en un host que sufriría con un puñado de VM. Y como cada contenedor lleva sus propias dependencias, la aplicación que pasó las pruebas en una portátil es, byte a byte, el mismo artefacto que se entrega a producción. «Funciona en mi máquina» deja de ser un chiste y se convierte en una garantía.",
        ],
      },
      {
        heading: "Imágenes y contenedores: plantilla e instancia",
        body: [
          "Una imagen de Docker es una plantilla de solo lectura — una pila de capas de sistema de archivos más metadatos que describen cómo ejecutarlas. Nada en una imagen cambia en tiempo de ejecución; es la receta, congelada. Un contenedor es una instancia ejecutable de una imagen: Docker añade una fina capa escribible encima y arranca el proceso definido dentro de sus propios espacios de nombres aislados.",
          "Una imagen puede engendrar muchos contenedores, cada uno independiente. Ejecuta `docker run nginx` y Docker descarga la imagen si no está local, crea el contenedor y lo arranca — ese único comando es toda la historia del despliegue para casos simples. `docker ps` muestra qué se está ejecutando; `docker images` muestra las plantillas esperando en disco. El motor en sí tiene dos partes: el demonio dockerd que hace el trabajo, y la CLI que le habla por una API.",
        ],
      },
      {
        heading: "Cómo se aíslan los contenedores",
        body: [
          "Un contenedor es un proceso Linux ordinario con vistas restringidas del sistema. Los espacios de nombres le dan sus propios ID de proceso, interfaces de red, puntos de montaje y nombre de host, de modo que solo ve sus propios procesos y archivos. Los grupos de control (cgroups) limitan cuánta CPU, memoria y E/S puede usar. Como los contenedores comparten el kernel del host, arrancan en milisegundos y usan poca memoria, pero no están tan fuertemente aislados como las máquinas virtuales.",
          "Ese kernel compartido importa para la seguridad y la portabilidad. Una vulnerabilidad del kernel puede permitir que un proceso escape de su contenedor, y los contenedores Linux necesitan un kernel Linux: Docker Desktop en Windows y macOS los ejecuta dentro de una VM Linux ligera. Cuando se requiere un aislamiento fuerte entre inquilinos, usa VM, o entornos de ejecución en caja de arena como gVisor o Kata Containers.",
        ],
      },
    ],
    examples: [
      {
        title: "Imagen contra contenedor",
        code: "$ docker pull nginx:1.27            # descargar una imagen (plantilla de solo lectura)\n$ docker run -d --name web -p 8080:80 nginx:1.27   # arrancar un contenedor desde ella\n$ docker ps\nCONTAINER ID  IMAGE       STATUS        PORTS                  NAMES\n3f1c2a...     nginx:1.27  Up 5 seconds  0.0.0.0:8080->80/tcp   web\n$ docker stop web && docker rm web",
        explanation: "Una imagen puede arrancar muchos contenedores. Eliminar un contenedor borra su capa escribible, no la imagen.",
      },
    ],
    cheatSheet: [
      ["Contenedor", "Proceso aislado que comparte el kernel del host — ligero, rápido al arrancar"],
      ["Máquina virtual", "Sistema invitado completo sobre hardware virtualizado — más pesada, más lenta al arrancar"],
      ["Imagen", "Plantilla de solo lectura de capas; un contenedor es su instancia ejecutable"],
      ["docker run <image>", "Crea y arranca un contenedor (descarga primero la imagen si falta)"],
      ["docker ps", "Lista los contenedores en ejecución (-a incluye los detenidos)"],
      ["docker images", "Lista las imágenes locales con repositorio, etiqueta, id y tamaño"],
      ["Docker Engine", "El demonio dockerd más la CLI que lo maneja"],
      ["Espacios de nombres / cgroups", "La maquinaria Linux detrás del aislamiento y los límites de recursos"],
    ],
    further_reading: [
      { title: "Docker Get Started", url: "https://docs.docker.com/get-started/" },
      { title: "Visión general de Docker Engine", url: "https://docs.docker.com/engine/" },
      { title: "Referencia CLI de Docker", url: "https://docs.docker.com/reference/cli/docker/" },
    ],
  },
  "docker-images": {
    overview: [
      "Toda imagen de Docker comienza su vida como un archivo de texto. El Dockerfile es una receta — una lista corta de instrucciones que Docker ejecuta de arriba abajo, cada una añadiendo una capa a la imagen. Aprende a escribir un buen Dockerfile y controlas todo sobre cómo tu aplicación se construye, se cachea y se entrega.",
      "Esta lección recorre las instrucciones esenciales, cómo el caché de capas hace rápidas las construcciones, y las pequeñas disciplinas — orden, .dockerignore, WORKDIR — que separan un Dockerfile que funciona de uno que funciona bien.",
    ],
    learn: [
      {
        heading: "El Dockerfile: una receta en capas",
        body: [
          "Empieza, casi siempre, con FROM: la imagen base sobre la que todo lo demás se construye — un entorno de ejecución de lenguaje, un Linux mínimo, lo que tu app necesite. Después, cada instrucción añade una capa: RUN ejecuta un comando durante la construcción (instalar paquetes, compilar código), COPY mueve archivos del contexto de construcción a la imagen, y el par ENTRYPOINT y CMD define qué se ejecuta realmente cuando arranca un contenedor — ENTRYPOINT nombra el ejecutable, CMD suministra sus argumentos por defecto.",
          "Dos instrucciones merecen atención especial porque los principiantes las leen mal. EXPOSE documenta en qué puerto escucha el contenedor, pero es solo metadato — no abre nada y no publica nada; aún debes mapear el puerto en tiempo de ejecución con -p. Y WORKDIR establece el directorio de trabajo para todo lo que sigue, creándolo si hace falta, de modo que tus pasos COPY y RUN aterrizan en algún lugar sensato en vez de la raíz del sistema de archivos.",
        ],
      },
      {
        heading: "Caché de capas: construir rápido construyendo con inteligencia",
        body: [
          "Docker cachea el resultado de cada capa. Reconstruye, y cualquier instrucción cuyas entradas no hayan cambiado se salta — por eso el orden de las instrucciones importa enormemente. Pon primero los pasos que cambian rara vez y al final los que cambian constantemente: COPY el manifiesto de dependencias e instala antes de copiar el código fuente, para que un cambio de código de una línea no dispare una reinstalación completa de dependencias.",
          "Dos hábitos más completan el cuadro. Un archivo .dockerignore mantiene .git, node_modules y otro volumen irrelevante para la construcción fuera del contexto de construcción, de modo que menos datos cruzan al demonio y las imágenes se quedan delgadas. Y recuerda que cada RUN crea una capa — el caché es tu amigo durante el desarrollo, pero un historial de capas hinchado es tu enemigo en producción, un tema que la lección de optimización lleva más lejos.",
        ],
      },
      {
        heading: "Escribir un buen Dockerfile",
        body: [
          "Fija la imagen base a una versión específica, como `python:3.12-slim`, en vez de `latest`, para que las construcciones sean reproducibles. Añade un archivo `.dockerignore` que liste `.git`, `node_modules`, datos de prueba y secretos, para que nunca se envíen a la construcción ni se copien a la imagen. Combina comandos relacionados en un solo `RUN` y limpia en el mismo paso, por ejemplo `apt-get update && apt-get install -y --no-install-recommends curl && rm -rf /var/lib/apt/lists/*`, porque los archivos borrados en una capa posterior aún ocupan espacio en una anterior.",
          "Conoce la diferencia entre `CMD` y `ENTRYPOINT`: `ENTRYPOINT` establece el ejecutable y `CMD` suministra argumentos por defecto que `docker run` puede reemplazar. Usa la forma exec (`[\"python\", \"app.py\"]`) para que el proceso reciba señales y se detenga limpiamente. Nunca pases secretos con `ARG` o `ENV`, visibles en el historial de la imagen; usa en su lugar montajes de secretos de BuildKit (`RUN --mount=type=secret`).",
        ],
      },
    ],
    examples: [
      {
        title: "Un Dockerfile favorable al caché",
        code: "FROM python:3.12-slim\nWORKDIR /app\nCOPY requirements.txt .\nRUN pip install --no-cache-dir -r requirements.txt   # en caché hasta que cambien los requisitos\nCOPY . .                                            # los cambios de código solo reconstruyen desde aquí\nUSER 1000\nCMD [\"python\", \"app.py\"]",
        explanation: "Copia el archivo de dependencias e instala antes de copiar el código fuente, para que editar código no reinstale cada paquete.",
      },
    ],
    cheatSheet: [
      ["FROM", "Establece la imagen base; (casi) siempre la primera instrucción"],
      ["RUN", "Ejecuta un comando durante la construcción; cada uno añade una capa"],
      ["COPY", "Añade archivos del contexto de construcción a la imagen"],
      ["CMD / ENTRYPOINT", "Comando por defecto / ejecutable que corre al arrancar el contenedor"],
      ["EXPOSE", "Documenta el puerto de escucha (solo metadato — no lo publica)"],
      ["WORKDIR", "Establece el directorio de trabajo para instrucciones posteriores y el contenedor"],
      [".dockerignore", "Excluye archivos del contexto de construcción para construcciones más rápidas y pequeñas"],
      ["Caché de capas", "Los pasos sin cambios se saltan al reconstruir — ordena primero los que poco cambian"],
    ],
    further_reading: [
      { title: "Referencia de Dockerfile", url: "https://docs.docker.com/build/concepts/dockerfile/" },
      { title: "Capas de imagen", url: "https://docs.docker.com/build/concepts/layers/" },
      { title: "docker image — referencia CLI", url: "https://docs.docker.com/reference/cli/docker/image/" },
    ],
  },
  "docker-run": {
    overview: [
      "Construir la imagen es la mitad del oficio; ejecutarla bien es la otra mitad. El comando `docker run` parece simple, pero sus opciones son el volante de todo lo que hace un contenedor: dónde se ejecuta, cómo se le llega, qué puede ver, y qué pasa cuando se detiene.",
      "Esta lección cubre las opciones que usarás a diario, cómo entrar en un contenedor en ejecución, leer sus registros y gestionar su ciclo de vida — más la verdad sobre los contenedores que sorprende a todos exactamente una vez.",
    ],
    learn: [
      {
        heading: "Las opciones que importan",
        body: [
          "La mayoría de los contenedores se ejecutan desacoplados con -d, en segundo plano, en vez de retener tu terminal. Los puertos se publican con -p 8080:80 — puerto del host primero, puerto del contenedor segundo — así es como el mundo exterior entra. Dale al contenedor un nombre con --name web para poder dirigirte a él por algo más amable que un id hexadecimal, pasa configuración con -e KEY=value, y añade --rm para ejecuciones desechables para que el contenedor se limpie solo al salir en vez de ensuciar tu sistema.",
          "Para trabajo interactivo, -it combina -i (mantener stdin abierto) y -t (asignar un terminal): `docker run -it ubuntu bash` te deja en un shell dentro de un contenedor Ubuntu fresco, perfecto para explorar una imagen. Estas opciones se componen libremente — `-d -p 8080:80 --name web --rm -e MODE=prod` es una invocación perfectamente ordinaria, casi de producción.",
        ],
      },
      {
        heading: "Dentro, alrededor y después",
        body: [
          "Un contenedor en ejecución no es una caja negra. `docker exec -it <container> sh` arranca un shell nuevo dentro del contenedor existente — exec corre junto al proceso principal, no lo reemplaza. `docker logs` (con -f para seguir) muestra lo que el proceso principal ha impreso, donde empieza cada sesión de depuración. Y `docker stop` seguido de `docker rm` termina el ciclo de vida; `docker rm -f` hace ambas cosas de una vez.",
          "Aquí está la verdad que sorprende a todos una vez: todo lo escrito dentro del contenedor — fuera de un volumen — muere con él. La capa escribible del contenedor se borra al eliminarlo, por diseño. Los contenedores son efímeros; son ganado, no mascotas. Si los datos importan, pertenecen a un volumen, exactamente donde empieza la siguiente lección.",
        ],
      },
      {
        heading: "Ciclo de vida y limpieza de contenedores",
        body: [
          "Un contenedor pasa por los estados creado, en ejecución, pausado, detenido y eliminado. `docker stop` envía SIGTERM y, tras un periodo de gracia (10 segundos por defecto), SIGKILL, de modo que las aplicaciones deberían manejar SIGTERM y apagarse limpiamente. `docker kill` envía SIGKILL inmediatamente. Un contenedor detenido conserva su capa escribible hasta que lo eliminas, por lo que `docker ps -a` a menudo muestra una larga lista de contenedores salidos.",
          "Limpia con regularidad: `docker container prune` elimina contenedores detenidos, `docker image prune` elimina imágenes colgantes, y `docker system df` muestra cuánto espacio usan imágenes, contenedores, volúmenes y caché de construcción. `docker system prune -a --volumes` elimina todo lo no usado, incluidos volúmenes, así que lee su advertencia antes de ejecutarlo en una máquina con datos que necesitas.",
        ],
      },
    ],
    examples: [
      {
        title: "Opciones de ejecución comunes",
        code: "docker run -d \\\n  --name api \\\n  -p 127.0.0.1:8000:8000 \\\n  -e DATABASE_URL=postgres://db:5432/app \\\n  --restart unless-stopped \\\n  --memory 512m --cpus 1 \\\n  myorg/api:1.4.2",
        explanation: "Enlazar a 127.0.0.1 mantiene el puerto fuera de la interfaz pública; los límites impiden que un contenedor mate de hambre al host; fija una etiqueta de imagen en vez de latest.",
      },
    ],
    cheatSheet: [
      ["-d", "Desacoplado: ejecutar el contenedor en segundo plano"],
      ["-p 8080:80", "Publicar: mapear el puerto 8080 del host al puerto 80 del contenedor"],
      ["--rm", "Eliminar el contenedor automáticamente cuando sale"],
      ["-e KEY=value", "Establecer una variable de entorno (--env-file para muchas)"],
      ["--name web", "Nombre amable en vez de un id de contenedor"],
      ["-it", "Terminal interactivo: -i mantiene stdin abierto, -t asigna un TTY"],
      ["docker exec -it <c> sh", "Abrir un shell dentro de un contenedor en ejecución"],
      ["docker logs [-f]", "Leer (y seguir) los registros del contenedor"],
      ["docker stop / rm", "Detener, luego eliminar; docker rm -f hace ambas"],
    ],
    further_reading: [
      { title: "docker run — referencia CLI", url: "https://docs.docker.com/reference/cli/docker/container/run/" },
      { title: "docker container — referencia CLI", url: "https://docs.docker.com/reference/cli/docker/container/" },
      { title: "Referencia CLI de Docker", url: "https://docs.docker.com/reference/cli/docker/" },
    ],
  },
  "docker-data-net": {
    overview: [
      "Dos problemas aparecen en cuanto los contenedores se ponen serios: los datos deben sobrevivir al contenedor que los creó, y los contenedores deben hablar entre sí. Docker responde al primero con volúmenes y al segundo con redes — y ambos tienen una sutileza más de lo que los principiantes esperan.",
      "Esta lección cubre el almacenamiento persistente, la distinción volumen/montaje bind, la red de contenedores de bridge a none, y la regla de oro de los secretos.",
    ],
    learn: [
      {
        heading: "Volúmenes: datos que sobreviven",
        body: [
          "Un volumen es almacenamiento gestionado por Docker que vive independientemente de cualquier contenedor. Monta un volumen con nombre con -v myvol:/data y Docker lo crea si hace falta; borra cada contenedor y los datos permanecen, listos para el siguiente. Ese es el hogar correcto para bases de datos, subidas, cualquier cosa que lamentarías perder. Escribir en la capa propia del contenedor en su lugar es el error clásico del principiante — rápido, fácil, y desaparecido en cuanto se elimina el contenedor.",
          "Los montajes bind son el hermano: mapean una ruta específica del host dentro del contenedor, lo que los hace perfectos para desarrollo — monta tu árbol de código fuente y edita en vivo mientras el contenedor ejecuta tu código. La regla práctica: volúmenes para datos de producción que Docker gestiona, montajes bind para archivos que editas en el host. Y nunca hornees secretos en la imagen ni en el Dockerfile; la configuración llega en tiempo de ejecución por variables de entorno, archivos montados, o un gestor de secretos.",
        ],
      },
      {
        heading: "Redes: contenedores que se hablan",
        body: [
          "La red bridge por defecto da a los contenedores una subred privada donde pueden alcanzarse — y en un bridge definido por el usuario, lo hacen por nombre, gracias al DNS integrado de Docker. Tu contenedor web simplemente se conecta a «db», sin direcciones IP memorizadas. Esa resolución de nombres es la razón para preferir redes definidas por el usuario sobre el bridge por defecto para cualquier cosa real.",
          "Dos modos especiales completan el cuadro. `--network host` comparte directamente la pila de red del host — no hace falta mapeo de puertos, ligeramente más rápido, pero el contenedor abandona el aislamiento de red (y se comporta distinto en hosts no Linux). `--network none` es lo opuesto: sin red en absoluto, para cargas no confiables o totalmente sin conexión. La mayoría del tiempo, sin embargo, vivirás en una red bridge y dejarás que el DNS haga el trabajo.",
        ],
      },
      {
        heading: "Respaldar volúmenes y publicar puertos con seguridad",
        body: [
          "Los volúmenes viven fuera del contenedor, así que necesitan sus propios respaldos. Un método común monta el volumen en un contenedor temporal y lo archiva: `docker run --rm -v pgdata:/data -v \"$PWD\":/backup alpine tar czf /backup/pgdata.tgz -C /data .`. Para bases de datos, prefiere la herramienta de volcado propia de la base (`pg_dump`, `mysqldump`) para que el respaldo sea consistente en vez de una copia de archivos que se están escribiendo.",
          "Publicar un puerto con `-p 8080:80` se enlaza a cada interfaz del host por defecto, haciendo el servicio alcanzable desde la red. Enlaza a `127.0.0.1:8080:80` para servicios que solo el host debería alcanzar. Nota también que Docker escribe sus propias reglas iptables para puertos publicados, que pueden saltarse reglas del cortafuegos del host como ufw; verifica qué está realmente expuesto con `ss -tlnp` y un escaneo desde otra máquina.",
        ],
      },
    ],
    examples: [
      {
        title: "Volumen con nombre y red definida por el usuario",
        code: "docker network create appnet\ndocker volume create pgdata\ndocker run -d --name db --network appnet -v pgdata:/var/lib/postgresql/data \\\n  -e POSTGRES_PASSWORD_FILE=/run/secrets/pg postgres:16\ndocker run -d --name api --network appnet myorg/api:1.4.2\n# dentro de api, la base de datos es alcanzable en el nombre de host 'db'",
        explanation: "Los contenedores en una red definida por el usuario se resuelven por nombre (el bridge por defecto no), y el volumen con nombre conserva los datos cuando el contenedor db se reemplaza.",
      },
    ],
    cheatSheet: [
      ["Volumen", "Almacenamiento persistente gestionado por Docker; sobrevive a la eliminación del contenedor"],
      ["Montaje bind", "Mapea una ruta del host dentro del contenedor; ideal para edición dev en vivo"],
      ["-v myvol:/data", "Monta el volumen con nombre myvol en /data (creado si falta)"],
      ["red bridge", "Por defecto: subred privada; los bridges definidos por el usuario añaden DNS por nombre de contenedor"],
      ["--network host", "Comparte la pila de red del host; sin mapeo de puertos, menos aislamiento"],
      ["--network none", "Sin acceso a red en absoluto; aislamiento máximo"],
      ["Regla de secretos", "Nunca en imágenes o Dockerfiles — inyecta en tiempo de ejecución por env, archivos, o un gestor"],
      ["DNS integrado", "Los contenedores en un bridge definido por el usuario se resuelven por nombre"],
    ],
    further_reading: [
      { title: "Volúmenes de Docker", url: "https://docs.docker.com/engine/storage/volumes/" },
      { title: "Visión general de red de Docker", url: "https://docs.docker.com/engine/network/" },
      { title: "docker volume — referencia CLI", url: "https://docs.docker.com/reference/cli/docker/volume/" },
    ],
  },
  "docker-compose": {
    overview: [
      "Las aplicaciones reales rara vez son un solo contenedor. Una app web necesita su base de datos, su caché, quizá una cola — y arrancarlos a mano, en orden, con las opciones correctas, es una faena que suplica ser automatizada. Docker Compose reemplaza una carpeta de scripts shell con un solo archivo YAML declarativo.",
      "Esta lección cubre el archivo compose, el modelo servicio/red/volumen, los comandos diarios del ciclo de vida, y cómo los servicios se encuentran y se configuran entre sí.",
    ],
    learn: [
      {
        heading: "Un archivo para toda la pila",
        body: [
          "El archivo compose.yaml declara servicios — cada uno una definición de contenedor con su imagen o contexto de construcción, puertos, entorno y volúmenes — más las redes y volúmenes que comparten. `docker compose up` lo lee y da vida a toda la pila; añade -d para correr desacoplado. Cuando terminas, `docker compose down` detiene todo y elimina los contenedores y redes que creó, un desmontaje limpio en un comando.",
          "Los servicios se alcanzan por nombre sobre la red que Compose crea para ellos: la app se conecta a «db:5432» y nunca le importa en qué host o IP aterrizó la base de datos. Las dependencias se declaran con depends_on — con una advertencia que memorizar: espera a que el contenedor arranque, no a que la base de datos dentro esté lista. Combínalo con un healthcheck cuando el orden de arranque realmente importa.",
        ],
      },
      {
        heading: "Compose en el día a día",
        body: [
          "La configuración vive con el servicio, no en la imagen: el mapeo environment: (o env_file:) mantiene secretos y ajustes fuera de los artefactos construidos, donde pertenecen. Cuando el código cambia, `docker compose up --build` reconstruye las imágenes que tienen contexto de construcción antes de arrancar. Y cuando un servicio necesita músculo, `docker compose up --scale web=3` ejecuta tres copias — Compose maneja las réplicas mientras algo aguas arriba reparte el tráfico.",
          "Compose es deliberadamente de un solo host: orquesta contenedores en una máquina hermosamente, y eso cubre desarrollo, CI, demos y pequeños despliegues de producción. Cuando superas un host — clustering verdadero, autocuración entre máquinas — ese es el momento en que Kubernetes entra en escena, y la siguiente ruta está esperando.",
        ],
      },
      {
        heading: "Entornos, anulaciones y secretos en Compose",
        body: [
          "Compose lee variables de un archivo `.env` en el directorio del proyecto y las sustituye en `compose.yaml`, por ejemplo `image: myapp:${APP_VERSION}`. Las diferencias por entorno van en archivos de anulación: `compose.override.yaml` se fusiona automáticamente para desarrollo local, y `docker compose -f compose.yaml -f compose.prod.yaml up -d` aplica ajustes de producción. `docker compose config` imprime la configuración final fusionada, la forma más rápida de verificar qué se ejecutará.",
          "Mantén los secretos fuera del YAML y fuera del control de versiones. Compose admite una sección `secrets:` que monta archivos en `/run/secrets/<name>` dentro del contenedor, que muchas imágenes oficiales leen por variables `_FILE` como `POSTGRES_PASSWORD_FILE`. Los perfiles (`profiles: [debug]`) dejan que servicios opcionales como herramientas de administración arranquen solo cuando se piden con `--profile debug`.",
        ],
      },
    ],
    examples: [
      {
        title: "Un archivo compose con comprobación de salud",
        code: "services:\n  db:\n    image: postgres:16\n    volumes: [pgdata:/var/lib/postgresql/data]\n    healthcheck:\n      test: [\"CMD-SHELL\", \"pg_isready -U postgres\"]\n      interval: 5s\n  api:\n    build: .\n    ports: [\"8000:8000\"]\n    depends_on:\n      db: { condition: service_healthy }\nvolumes:\n  pgdata:",
        explanation: "depends_on con service_healthy espera hasta que la base de datos realmente acepta conexiones, no solo hasta que su contenedor ha arrancado.",
      },
    ],
    cheatSheet: [
      ["compose.yaml", "Declara servicios, redes, volúmenes para toda la pila"],
      ["servicio", "Una definición de contenedor: imagen/construcción, puertos, env, volúmenes"],
      ["docker compose up [-d]", "Crea y arranca todos los servicios (desacoplado con -d)"],
      ["docker compose down", "Detiene y elimina los contenedores y redes de la pila"],
      ["depends_on", "Dependencia de orden de arranque (espera el arranque, no la preparación)"],
      ["Descubrimiento de servicios", "Los servicios se alcanzan por nombre, p. ej. db:5432"],
      ["--build", "Reconstruir imágenes antes de arrancar: up --build"],
      ["--scale web=3", "Ejecutar tres réplicas del servicio web"],
    ],
    further_reading: [
      { title: "Visión general de Docker Compose", url: "https://docs.docker.com/compose/" },
      { title: "Referencia del archivo Compose", url: "https://docs.docker.com/compose/compose-file/" },
      { title: "Múltiples archivos Compose", url: "https://docs.docker.com/compose/how-tos/multiple-compose-files/" },
    ],
  },
  "docker-registry": {
    overview: [
      "Una imagen sentada en tu portátil no ayuda a nadie. Los registros — Docker Hub, GitHub Container Registry, Amazon ECR — son la capa de distribución: el lugar donde viven las imágenes para que cualquier host, ejecutor CI o clúster pueda descargar exactamente el artefacto que construiste.",
      "Esta lección cubre el etiquetado y la traición de `latest`, los digests inmutables, push y pull, registros privados, y por qué escaneas todo lo que no construiste tú mismo.",
    ],
    learn: [
      {
        heading: "Etiquetas, digests, y la mentira de `latest`",
        body: [
          "Una etiqueta como app:1.2.0 nombra una versión de un repositorio — legible para humanos, cómoda, y mutable: puedes subir una imagen distinta bajo la misma etiqueta mañana. `latest` es la etiqueta más malentendida de todas; es simplemente el defecto cuando omites una etiqueta, no una promesa de novedad. Nada la actualiza por ti. En producción, fija versiones explícitas, porque «latest» hoy y «latest» el mes que viene pueden ser software distinto.",
          "El digest — esa cadena sha256:... — es el antídoto. Direcciona por contenido los bytes exactos de la imagen: inmutable, evidente ante manipulación, reproducible. Fija por digest para los despliegues donde la certeza importa, y reetiqueta libremente con `docker tag local:tag registry/repo:tag` al preparar una imagen para su viaje a un registro.",
        ],
      },
      {
        heading: "Push, pull y confianza",
        body: [
          "El ciclo de vida es simple: `docker login` una vez, `docker push` para subir, `docker pull` para descargar (y `docker run` descarga automáticamente cuando la imagen falta localmente). Las organizaciones ejecutan registros privados para mantener imágenes propietarias internas y controlar exactamente qué fluye a sus clústeres — práctica estándar en cualquier pipeline CI serio.",
          "Pero un registro es un estante, no una garantía. Las imágenes base y sus dependencias llevan vulnerabilidades conocidas, y descargar a ciegas es cómo los CVE entran en producción. Escanea imágenes — con Trivy, Docker Scout, o el escáner integrado de tu registro — antes de que se ejecuten, idealmente como una puerta en CI que hace fallar la construcción. Confía en el pipeline, verifica el artefacto.",
        ],
      },
      {
        heading: "Firma, escaneo y retención",
        body: [
          "Antes del despliegue, escanea imágenes en busca de vulnerabilidades conocidas con herramientas como Trivy, Grype o el escáner integrado del registro, y haz fallar el pipeline ante hallazgos críticos que tengan corrección. Genera una lista de materiales de software (SBOM) para poder responder «¿qué imágenes contienen esta biblioteca vulnerable?» cuando se anuncie el próximo CVE mayor.",
          "La firma prueba que una imagen vino de tu pipeline y no ha sido alterada. El cosign de Sigstore firma un digest de imagen y guarda la firma en el registro, y las políticas de admisión en Kubernetes pueden rechazar imágenes sin firmar. Establece reglas de retención en el registro para borrar imágenes viejas sin etiquetar, y haz inmutables las etiquetas de versión donde el registro lo admita, para que `app:1.4.2` siempre signifique la misma imagen.",
        ],
      },
    ],
    examples: [
      {
        title: "Etiquetar y subir a un registro",
        code: "docker build -t myorg/api:1.4.2 .\ndocker tag myorg/api:1.4.2 ghcr.io/myorg/api:1.4.2\necho $GHCR_TOKEN | docker login ghcr.io -u myorg --password-stdin\ndocker push ghcr.io/myorg/api:1.4.2\ndocker buildx imagetools inspect ghcr.io/myorg/api:1.4.2   # muestra el digest",
        explanation: "El host del registro es parte del nombre de la imagen. Despliega por digest (@sha256:...) para una referencia inmutable; las etiquetas se pueden mover.",
      },
    ],
    cheatSheet: [
      ["Registro", "Almacena/distribuye imágenes: Docker Hub, GHCR, ECR"],
      ["docker push / pull", "Subir a / descargar desde un registro (inicia sesión primero)"],
      ["Etiqueta (app:1.2.0)", "Nombre de versión legible; mutable — latest es solo un defecto"],
      ["Digest (sha256:…)", "Dirección de contenido inmutable; fíjala para despliegues reproducibles"],
      ["docker tag", "Reetiqueta una imagen local, p. ej. para una ruta de registro"],
      ["Registro privado", "Distribución y control internos de imágenes; estándar en empresas"],
      ["Escaneo de imágenes", "Trivy / Scout encuentran CVE conocidos — pon una puerta en CI"],
      ["docker login", "Se autentica en un registro para push/pull"],
    ],
    further_reading: [
      { title: "Docker Hub", url: "https://docs.docker.com/docker-hub/" },
      { title: "docker tag — referencia CLI", url: "https://docs.docker.com/reference/cli/docker/image/tag/" },
      { title: "docker push — referencia CLI", url: "https://docs.docker.com/reference/cli/docker/image/push/" },
    ],
  },
  "docker-optimization-security": {
    overview: [
      "Una imagen de contenedor es un manifiesto de envío para tu superficie de ataque: cada paquete en ella es algo que parchear, cada capa un lugar donde los secretos se esconden, cada proceso root un premio para un atacante. Las imágenes pequeñas, de privilegio mínimo, escaneadas no son preferencias estéticas — son controles de seguridad.",
      "Esta lección cubre construir pequeño con construcciones multietapa, ejecutar con privilegio mínimo, mantener secretos fuera de las capas, y probar que tus imágenes son lo que dicen ser.",
    ],
    learn: [
      {
        heading: "Construir pequeño",
        body: [
          "Las construcciones multietapa son la mayor ganancia única: usa una etapa con la cadena de herramientas completa para compilar tu app, luego COPY solo el artefacto resultante a una segunda etapa de ejecución delgada. El compilador, las cabeceras, el caché de construcción — nada de eso se envía. Combínalo con una base mínima como Alpine o una imagen distroless y has cortado la mayoría de los CVE antes de que existieran, porque menos paquetes significa menos vulnerabilidades que parchear.",
          "La disciplina de capas compone la ganancia. Ordena tu Dockerfile de lo que menos a lo que más frecuentemente cambia para que el caché de construcción haga el máximo trabajo. Combina comandos RUN relacionados con && y limpia cachés de paquetes en la misma capa — si no, los archivos borrados aún existen en una capa anterior, hinchando la imagen y, peor, potencialmente recuperables.",
        ],
      },
      {
        heading: "Ejecutar con privilegio mínimo, probar integridad",
        body: [
          "Luego reduce el radio de explosión en tiempo de ejecución. Ejecuta como un USER no root — una instrucción de una línea que limita lo que un proceso comprometido puede hacer. Considera --read-only para que la app no pueda escribir en su propio sistema de archivos, montando un volumen escribible solo donde realmente lo necesita. Y trata las capas como públicas: todo lo horneado en una capa, incluso borrado después, sigue recuperable del historial de la imagen. Los secretos entran en tiempo de ejecución, nunca en la construcción.",
          "Finalmente, verifica. Escanea cada imagen en busca de CVE conocidos con Trivy o Docker Scout y pon una puerta en el pipeline según los resultados. Firma imágenes con una herramienta como cosign para que los clústeres puedan verificar autenticidad antes de desplegar — en un mundo de ataques a la cadena de suministro, «esta imagen exacta vino de nuestro CI» es una afirmación que vale probar, no asumir.",
        ],
      },
      {
        heading: "Endurecimiento en tiempo de ejecución",
        body: [
          "El endurecimiento de la imagen es la mitad del trabajo; las opciones de ejecución deciden qué puede hacer un contenedor comprometido. Descarta todas las capacidades Linux y añade de vuelta solo lo necesario (`--cap-drop ALL --cap-add NET_BIND_SERVICE`), impide la escalada de privilegios con `--security-opt no-new-privileges`, haz el sistema de archivos raíz de solo lectura con un tmpfs para espacio temporal, y establece límites de memoria, CPU y PID. Nunca uses `--privileged` para contenedores de aplicación.",
          "Nunca montes el socket de Docker (`/var/run/docker.sock`) en un contenedor de aplicación: quien controla el socket controla el host. El modo rootless ejecuta el propio demonio Docker como usuario sin privilegios, y el remapeo de espacio de nombres de usuario mapea root dentro del contenedor a un usuario sin privilegios en el host. Docker Bench for Security verifica un host contra el CIS Docker Benchmark.",
        ],
      },
    ],
    examples: [
      {
        title: "Construcción multietapa a una imagen mínima",
        code: "FROM golang:1.23 AS build\nWORKDIR /src\nCOPY . .\nRUN CGO_ENABLED=0 go build -o /out/app .\n\nFROM gcr.io/distroless/static-debian12:nonroot\nCOPY --from=build /out/app /app\nUSER nonroot\nENTRYPOINT [\"/app\"]",
        explanation: "El compilador y el código fuente se quedan en la etapa de construcción; la imagen final contiene solo el binario, corre como no root y no tiene shell, así que es diminuta con pocos CVE que escanear.",
      },
    ],
    cheatSheet: [
      ["Construcción multietapa", "Construir en una etapa con herramientas completas; enviar solo el artefacto en una etapa delgada"],
      ["Alpine / distroless", "Bases mínimas: menos paquetes, menos CVE, descargas más rápidas"],
      ["USER (no root)", "Ejecutar como no root; limita el daño ante compromiso"],
      ["--read-only", "Resistente a manipulación: la app no puede escribir en su sistema de archivos"],
      ["Regla de secretos", "Nunca en capas/Dockerfile — recuperables del historial; inyecta en tiempo de ejecución"],
      ["Trivy / Scout", "Escáneres de vulnerabilidades de imágenes; pon una puerta en construcciones en CI"],
      ["cosign", "Firma de imágenes: prueba autenticidad, derrota la manipulación"],
      ["Orden de capas", "De lo que menos a lo que más cambia primero; maximiza la reutilización del caché"],
    ],
    further_reading: [
      { title: "Caché de construcción", url: "https://docs.docker.com/build/concepts/cache/" },
      { title: "Seguridad de Docker Engine", url: "https://docs.docker.com/engine/security/" },
      { title: "Docker Scout", url: "https://docs.docker.com/scout/" },
    ],
  },
  "docker-ops": {
    overview: [
      "El desarrollo termina en `docker run`; la producción empieza en cuanto algo necesita mantenerse en pie, mantenerse acotado, y decirte cuándo está enfermo. La operación es la disciplina de ejecutar contenedores como un profesional: señales de salud, límites de recursos, registros, y una rutina de depuración tranquila.",
      "Esta lección cubre healthchecks, límites de CPU/memoria, políticas de reinicio, el trío de observabilidad registros/stats/inspect, y cómo pensar cuando un contenedor se comporta mal.",
    ],
    learn: [
      {
        heading: "Salud, límites y mantenerse en pie",
        body: [
          "Una instrucción HEALTHCHECK le dice a Docker cómo preguntarle al contenedor «¿estás bien?» — y los orquestadores escuchan la respuesta, reiniciando o rodeando a los enfermos. Es la diferencia entre un proceso que se ejecuta y un servicio que funciona. Combínala con límites de recursos: --memory y --cpus acotan lo que un contenedor puede consumir, para que una fuga o un pico degrade un servicio en vez de matar al host por OOM. Los contenedores sin límites en producción son una estrategia basada en la esperanza.",
          "Las políticas de reinicio cierran el bucle. `--restart unless-stopped` es el defecto sensato para servicios de larga duración: Docker trae de vuelta el contenedor tras caídas y reinicios del host, pero respeta tu parada explícita. Juntos — señal de salud, límites de recursos, política de reinicio — convierten un contenedor de un proceso en un servicio.",
        ],
      },
      {
        heading: "Ver dentro y depurar",
        body: [
          "Cuando algo va mal, trabaja la misma rutina cada vez. Empieza con `docker logs`: ¿qué dijo el proceso antes de morir? Si aún se ejecuta, `docker exec -it` te da un shell dentro para inspeccionar archivos, procesos y conectividad desde el punto de vista del contenedor. `docker stats` muestra CPU, memoria, red y E/S en vivo por contenedor — la forma más rápida de detectar al que se come el host. Y `docker inspect` vuelca la verdad JSON completa: montajes, redes, entorno, todo lo que el contenedor cree de sí mismo.",
          "Prefiere contenedores pequeños, de un solo propósito, y esta rutina se queda corta: un proceso por contenedor significa que los registros cuentan una historia y los fallos tienen un sospechoso. Y mantén el host ordenado — `docker system prune` recupera los contenedores detenidos, imágenes colgantes y redes no usadas que se acumulan en silencio, aunque las opciones agresivas (-a, --volumes) merecen respeto y una segunda mirada antes de ejecutarlas.",
        ],
      },
      {
        heading: "Registro y monitoreo de contenedores",
        body: [
          "Las aplicaciones en contenedores deberían registrar a la salida estándar y al error estándar; Docker captura esos flujos y `docker logs` los lee. El controlador json-file por defecto guarda registros en el host sin límite de tamaño a menos que establezcas uno, así que configura la rotación en `/etc/docker/daemon.json` (`\"log-opts\": {\"max-size\": \"10m\", \"max-file\": \"3\"}`) o envía registros a un sistema central con un controlador como fluentd, o un agente que lee los archivos.",
          "`docker stats` muestra CPU, memoria, red y E/S en vivo por contenedor, y `docker events` transmite eventos del ciclo de vida como reinicios y muertes por falta de memoria. Para cualquier cosa más allá de un host, exporta métricas (cAdvisor con Prometheus es una pareja común) y alerta sobre bucles de reinicio, memoria cerca del límite y comprobaciones de salud fallando.",
        ],
      },
    ],
    examples: [
      {
        title: "Depurar un contenedor que sigue reiniciándose",
        code: "$ docker ps -a --filter name=api\napi   Restarting (1) 3 seconds ago\n$ docker logs --tail 20 api\nError: connect ECONNREFUSED 127.0.0.1:5432\n$ docker inspect -f '{{.State.ExitCode}} {{.RestartCount}}' api\n1 14",
        explanation: "Los registros muestran la app intentando localhost: dentro de un contenedor eso es el contenedor mismo, no la base de datos. Apúntala en su lugar al nombre del servicio db.",
      },
    ],
    cheatSheet: [
      ["HEALTHCHECK", "Comando que Docker ejecuta para reportar la salud del contenedor; los orquestadores actúan sobre él"],
      ["--memory / --cpus", "Acotar el uso de recursos del contenedor; protege el host"],
      ["--restart unless-stopped", "Reinicio automático ante caída/reinicio; respeta paradas manuales"],
      ["docker logs [-f]", "Primer paso de depuración: ¿qué dijo el proceso?"],
      ["docker stats", "CPU/memoria/red/E/S en vivo por contenedor"],
      ["docker inspect", "Configuración y estado JSON completos: montajes, redes, env"],
      ["docker exec -it", "Shell dentro de un contenedor en ejecución para inspección"],
      ["docker system prune", "Recupera contenedores detenidos, redes no usadas, imágenes colgantes"],
    ],
    further_reading: [
      { title: "docker logs — referencia CLI", url: "https://docs.docker.com/reference/cli/docker/logs/" },
      { title: "docker stats — referencia CLI", url: "https://docs.docker.com/reference/cli/docker/stats/" },
      { title: "Restricciones de recursos de contenedores", url: "https://docs.docker.com/config/containers/resource_constraints/" },
    ],
  },
};
