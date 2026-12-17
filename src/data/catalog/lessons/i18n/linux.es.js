// Traducción al español de las lecciones de Administración de Linux —
// solo fuente de autoría, leída por scripts/export-content.mjs. Nunca
// importar desde el código de la aplicación: los cuerpos premium
// traducidos pasan por la API de contenido con derecho de acceso, igual
// que el inglés (lx-cli, lección gratuita, se agrupa como el inglés).
// Estructura estrictamente paralela a ../linux.js — la prueba de paridad
// src/i18n/lessonI18n.test.js lo verifica. Los comandos y el código
// quedan en inglés; los comentarios y rótulos se traducen.

const code = (...lines) => lines.join('\n');

/** @type {Record<string, import('../../schema').LessonContent>} */
export default {
  'lx-cli': {
    overview: [
      'La línea de comandos es la interfaz nativa de cada servidor Linux, contenedor y máquina virtual en la nube que tocarás en tu vida. Las herramientas gráficas van y vienen; el shell siempre está ahí, se puede automatizar con scripts y es idéntico en todas partes. Esta lección crea la memoria muscular: saber dónde estás, moverte, crear y destruir archivos, encontrar cosas y obtener ayuda.',
      'Aprenderás los diez comandos que cubren el noventa por ciento del trabajo diario —`pwd`, `ls`, `cd`, `cp`, `mv`, `rm`, `mkdir`, `touch`, `find` y `man`—, además de los hábitos del shell (completado con Tab, historial, `sudo !!`) que separan a los principiantes de los operadores.',
    ],
    learn: [
      {
        heading: 'Dónde estás y qué te rodea',
        body: [
          '`pwd` imprime tu directorio de trabajo como una ruta absoluta, a partir de `/` (la raíz). Una ruta absoluta como `/etc/ssh/sshd_config` funciona desde cualquier lugar; una ruta relativa como `../logs` o `docs/report.txt` se interpreta desde tu ubicación actual.',
          '`ls` lista el contenido de un directorio. Las opciones que usarás a diario: `-l` para el formato largo (permisos, propietario, tamaño, fecha), `-a` para mostrar los archivos ocultos (dotfiles) y `-h` para tamaños legibles para personas. `cd ~` (o `cd` a secas) te lleva a tu directorio personal; `cd -` salta de vuelta al directorio anterior.',
        ],
      },
      {
        heading: 'Crear, mover y destruir',
        body: [
          '`mkdir -p projects/2026/q1` crea toda la cadena de una vez, `touch file` crea un archivo vacío o actualiza sus marcas de tiempo, `cp -r` copia árboles y `mv` mueve y también renombra. `rm -rf` borra de forma recursiva sin preguntar y sin papelera: es el comando más temido, y con razón; revisa la ruta dos veces antes de pulsar Enter.',
          '`find /var -name "app.log"` recorre el sistema de archivos buscando un nombre. Pon el patrón entre comillas para que el shell no lo expanda primero. Cuando olvides una opción, `man <command>` abre el manual integrado (q para salir, / para buscar); para ejemplos rápidos, `tldr <command>` se hojea más rápido.',
        ],
      },
      {
        heading: 'Encontrar archivos y obtener ayuda',
        body: [
          "Dos comandos responden a la mayoría de las preguntas del tipo «¿dónde está?». `find /var/log -name '*.log' -mtime -1` recorre un árbol de directorios por nombre, tipo, tamaño o fecha de modificación y puede actuar sobre lo que encuentra (`-exec`, o `-delete` con cuidado). `locate` busca en un índice ya construido y es mucho más rápido, pero solo conoce los archivos que existían en la última ejecución de `updatedb`. `which python3` muestra qué ejecutable lanzará realmente tu shell.",
          'Cuando te encuentres con un comando desconocido, la documentación ya está en el sistema. `man ls` abre la página del manual, `ls --help` imprime un resumen corto y `apropos compress` busca una palabra clave en las descripciones de las páginas del manual. El completado con Tab ahorra tecleo y detecta errores: pulsa Tab una vez para completar una ruta y dos veces para listar las opciones. `history` y Ctrl+R te permiten encontrar y volver a ejecutar comandos anteriores en lugar de reescribirlos.',
        ],
      },
    ],
    examples: [
      {
        title: 'Navegación diaria',
        code: code(
          'pwd                      # /home/ana — ¿dónde estoy?',
          'ls -la                   # detalles + archivos ocultos',
          'cd /var/log && ls -lh   # saltar e inspeccionar',
          'cd -                     # de vuelta a donde estaba',
        ),
        explanation: 'Este ciclo de cuatro comandos cubre la mayor parte de la exploración del sistema de archivos que harás en tu vida.',
      },
      {
        title: 'La recuperación clásica ante un «permission denied»',
        code: code(
          'mkdir /opt/app           # permiso denegado',
          'sudo !!                  # volver a ejecutar el último comando con sudo',
        ),
        explanation: '`!!` se expande al comando anterior: la solución más rápida para un sudo olvidado.',
      },
    ],
    cheatSheet: [
      ['pwd', 'Imprimir el directorio de trabajo (ruta absoluta)'],
      ['ls -la', 'Listado largo, incluidos los archivos ocultos'],
      ['cd ~ / cd -', 'Ir al directorio personal / saltar al directorio anterior'],
      ['mkdir -p a/b/c', 'Crear directorios anidados en un paso'],
      ['cp -r / mv', 'Copiar árboles / mover o renombrar'],
      ['rm -rf dir/', 'Borrar recursivamente, sin confirmación ni deshacer'],
      ['find /var -name "x"', 'Buscar en el sistema de archivos por nombre'],
      ['man <cmd> / tldr <cmd>', 'Manual completo / ejemplos rápidos'],
      ['Tab', 'Autocompletar comandos, rutas y opciones'],
      ['sudo !!', 'Volver a ejecutar el comando anterior con sudo'],
    ],
    further_reading: [
      { title: 'Manual de GNU Bash', url: 'https://www.gnu.org/software/bash/manual/bash.html' },
      { title: 'Manual de GNU Coreutils', url: 'https://www.gnu.org/software/coreutils/manual/html_node/index.html' },
      { title: 'Proyecto Linux man-pages', url: 'https://man7.org/linux/man-pages/' },
    ],
  },
  'lx-perms': {
    overview: [
      'La seguridad de Linux empieza con tres letras: r, w, x. Cada archivo y directorio lleva nueve bits de permiso —lectura, escritura y ejecución para el propietario, el grupo y todos los demás—, y la mayoría de los misterios de «permission denied» (y la mayoría de los hallazgos de escalada de privilegios) se remontan a ellos.',
      'Esta lección te enseña a leer con soltura la salida de `ls -l`, a hablar los dos dialectos de chmod (numérico como 755 y simbólico como `u+x`), a cambiar la propiedad con chown, a predecir los permisos de los archivos nuevos con umask y a entender los tres bits especiales: SUID, SGID y el bit sticky.',
    ],
    learn: [
      {
        heading: 'Leer y establecer los nueve bits',
        body: [
          'En `-rwxr-xr--`, el `-` inicial es el tipo de archivo, y luego vienen el propietario (rwx), el grupo (r-x) y los demás (r--). El modo numérico suma los valores r=4, w=2, x=1 por grupo: 755 es rwxr-xr-x y 644 es rw-r--r--. El modo simbólico es más quirúrgico: `chmod u+x script.sh` añade ejecución solo para el propietario; `chmod go-w file` quita la escritura al grupo y a los demás.',
          '`chown ana:devs file` establece el propietario y el grupo (solo root/sudo). Los archivos nuevos reciben sus permisos de una base (666 para archivos, 777 para directorios) menos la umask: con la umask habitual 022, los archivos nuevos quedan en 644 y los directorios nuevos en 755.',
        ],
      },
      {
        heading: 'Los bits especiales: SUID, SGID, sticky',
        body: [
          'El SUID (4) en un ejecutable lo lanza con los privilegios del propietario del archivo: `/usr/bin/passwd` pertenece a root, de modo que cualquiera puede cambiar su propia contraseña de forma segura. Se muestra como una `s`: `-rwsr-xr-x`. El SGID (2) en un directorio hace que los archivos nuevos hereden el grupo del directorio, perfecto para carpetas de proyecto compartidas.',
          'El bit sticky (1) en un directorio como /tmp significa que cualquiera puede crear archivos, pero solo el propietario (o root) puede borrarlos; se muestra como `t` en `drwxrwxrwt`. Los binarios SUID con escritura para todos son un hallazgo clásico de auditoría: encuéntralos con `find / -perm -4000 2>/dev/null`.',
        ],
      },
      {
        heading: 'Listas de control de acceso y resolución de problemas',
        body: [
          'Los nueve bits de permiso admiten un propietario, un grupo y todos los demás. Cuando necesitas más, por ejemplo dar a un segundo equipo acceso de lectura sin cambiar el grupo, las ACL POSIX añaden entradas por usuario o por grupo: `setfacl -m u:ana:r report.txt` concede a Ana acceso de lectura, y `getfacl report.txt` muestra la lista completa. Un `+` al final del modo en la salida de `ls -l` te indica que un archivo tiene una ACL.',
          'Cuando se deniega el acceso, revisa cada directorio de la ruta, no solo el archivo: un usuario necesita permiso de ejecución (x) en cada directorio padre para llegar a un archivo en su interior. `namei -l /srv/app/config.yml` lista el propietario y el modo de cada componente de una vez. Recuerda también que SELinux o AppArmor pueden denegar el acceso aunque los bits de permiso lo permitan; `ls -Z` muestra las etiquetas de SELinux y el registro de auditoría guarda las denegaciones.',
        ],
      },
    ],
    examples: [
      {
        title: 'Bloquear un script de clave de despliegue',
        code: code(
          'chmod 740 deploy.sh      # rwxr----- : propietario todo, grupo lectura, los demás nada',
          'chown ana:devs deploy.sh',
          'ls -l deploy.sh          # -rwxr----- 1 ana devs ...',
        ),
        explanation: 'Numérico para los trazos generales y luego verificación con ls -l.',
      },
      {
        title: 'Un directorio de proyecto compartido',
        code: code(
          'mkdir /srv/web && chgrp devs /srv/web',
          'chmod 2770 /srv/web      # rwxrwx--- + SGID: los archivos nuevos heredan el grupo devs',
        ),
        explanation: 'El SGID mantiene coherente la propiedad de grupo, sin importar quién cree el archivo.',
      },
    ],
    cheatSheet: [
      ['r=4, w=2, x=1', 'Sumar por grupo para obtener el modo numérico (755, 644, 600)'],
      ['chmod u+x / go-w', 'Simbólico: añadir ejecución al propietario / quitar escritura al grupo y a los demás'],
      ['chown user:group file', 'Cambiar el propietario y el grupo (requiere root)'],
      ['umask 022 → 644/755', 'Archivos nuevos 666-umask, directorios nuevos 777-umask'],
      ['SUID (4, s)', 'El ejecutable se lanza con los privilegios del propietario del archivo'],
      ['SGID (2, s)', 'En directorios: los archivos nuevos heredan el grupo del directorio'],
      ['Bit sticky (1, t)', 'En directorios: solo los propietarios pueden borrar sus archivos'],
      ['find / -perm -4000', 'Cazar binarios SUID durante una auditoría'],
    ],
    further_reading: [
      { title: 'GNU Coreutils — Permisos de archivos', url: 'https://www.gnu.org/software/coreutils/manual/html_node/File-permissions.html' },
      { title: 'chmod(1) — página de manual de Linux', url: 'https://man7.org/linux/man-pages/man1/chmod.1.html' },
      { title: 'Arch Wiki — Permisos y atributos de archivos', url: 'https://wiki.archlinux.org/title/File_permissions_and_attributes' },
    ],
  },
  'lx-users': {
    overview: [
      'Cada proceso en una máquina Linux se ejecuta como algún usuario, y cada usuario es una línea en /etc/passwd. La identidad es la base sobre la que se construyen los permisos, sudo y SSH, y las cuentas mal configuradas están entre los hallazgos más comunes en las auditorías reales.',
      'Esta lección cubre los archivos de cuentas (/etc/passwd frente a /etc/shadow), la creación y modificación de usuarios, los grupos, el mecanismo de sudo y su red de seguridad visudo, y la diferencia entre su y sudo: la capa de identidad detrás del Dominio 5 de CISSP.',
    ],
    learn: [
      {
        heading: 'Los archivos de cuentas',
        body: [
          '/etc/passwd guarda una línea por usuario: nombre, UID, GID, directorio personal, shell. Los hashes de contraseñas no viven ahí desde hace décadas: están en /etc/shadow, legible solo por root, junto con la política de envejecimiento (caducidad, días de aviso, bloqueo). El UID 0 es root, sea cual sea el nombre de la línea.',
          'Crea cuentas con `useradd -m ana` (-m construye el directorio personal), establece el secreto con `passwd ana` e inspecciona con `id ana`. Modifica con usermod: `-aG` añade grupos (nunca omitas -a, o reemplazarás todos los grupos suplementarios) y `-L` bloquea la cuenta sin borrar nada.',
        ],
      },
      {
        heading: 'sudo: privilegio con registro',
        body: [
          '`sudo` ejecuta un comando con privilegios elevados según las reglas de /etc/sudoers. Pide tu contraseña (no la de root) y registra la invocación; ese rastro de auditoría es la razón por la que las empresas lo prefieren a las contraseñas de root compartidas. Edita siempre sudoers con `visudo`: valida la sintaxis antes de guardar, porque un solo error tipográfico puede dejar fuera a todos los administradores.',
          '`su -` cambia a root (o a otro usuario) y necesita la contraseña del destino; `sudo -i` te da un shell de root con tus propias credenciales. Prefiere las reglas detalladas de sudo («puede reiniciar nginx») a repartir root completo siempre que puedas.',
        ],
      },
      {
        heading: 'Gestionar cuentas de forma segura',
        body: [
          'El trabajo diario con cuentas usa unos pocos comandos. `usermod -aG docker ana` añade a Ana a un grupo suplementario; sin `-a`, la opción `-G` reemplaza todos sus grupos, un error común que quita accesos. `passwd -l ana` bloquea la contraseña, `chage -l ana` muestra el envejecimiento de la contraseña y `userdel -r ana` elimina la cuenta y su directorio personal. `id ana` y `groups ana` muestran a qué pertenece, y los cambios de grupos solo se aplican en su próximo inicio de sesión.',
          'Edita las reglas de sudo con `visudo`, nunca directamente: comprueba la sintaxis antes de guardar, así que un error tipográfico no puede dejar a todos sin sudo. Prefiere dejar archivos en `/etc/sudoers.d/` y conceder comandos específicos en lugar de root completo, por ejemplo `%webops ALL=(root) /usr/bin/systemctl restart nginx`. Revisa `/var/log/auth.log` o `journalctl _COMM=sudo` para ver quién usó sudo y para qué.',
        ],
      },
    ],
    examples: [
      {
        title: 'Incorporar un usuario de despliegue',
        code: code(
          'sudo useradd -m -G devs deploy',
          'sudo passwd deploy',
          'id deploy                 # uid=1002(deploy) gid=1002(deploy) groups=1002(deploy),1001(devs)',
        ),
        explanation: 'Crear, establecer un secreto, verificar: el flujo estándar de aprovisionamiento de cuentas.',
      },
      {
        title: 'Regla de sudo con privilegio mínimo',
        code: code(
          '# en sudoers, mediante visudo:',
          'deploy ALL=(root) NOPASSWD: /usr/bin/systemctl restart webapp',
        ),
        explanation: 'Este usuario puede reiniciar exactamente un servicio, no ejecutar comandos arbitrarios como root.',
      },
    ],
    cheatSheet: [
      ['/etc/passwd', 'Información de cuentas (legible por todos, sin hashes)'],
      ['/etc/shadow', 'Hashes de contraseñas + envejecimiento (solo root)'],
      ['UID 0', 'Superusuario, sin importar el nombre de usuario'],
      ['useradd -m ana', 'Crear un usuario con directorio personal'],
      ['usermod -aG grp user', '-a añade grupos (nunca lo omitas)'],
      ['usermod -L user', 'Bloquear la cuenta sin borrarla'],
      ['visudo', 'Editar sudoers con validación de sintaxis'],
      ['su - vs sudo -i', 'Necesita la contraseña de root frente a la tuya + registro'],
    ],
    further_reading: [
      { title: 'useradd(8) — página de manual de Linux', url: 'https://man7.org/linux/man-pages/man8/useradd.8.html' },
      { title: 'passwd(5) — página de manual de Linux', url: 'https://man7.org/linux/man-pages/man5/passwd.5.html' },
      { title: 'Manual de sudo — sudo.ws', url: 'https://www.sudo.ws/docs/man/sudo.man/' },
    ],
  },
  'lx-text': {
    overview: [
      "En Linux, todo lo interesante es texto: registros, configuraciones y la salida de los comandos. Los operadores que encuentran las respuestas más rápido son los que dominan las canalizaciones (pipelines): encadenar pequeñas herramientas de propósito único con tuberías y redirecciones hasta que los datos confiesan.",
      "Esta lección cubre el conjunto de herramientas para canalizaciones: grep para buscar, `>`/`>>`/`2>` para redirigir, cut/sort/uniq/wc para dar forma a los datos y sed/awk para las tareas que las herramientas pequeñas no pueden hacer. Son exactamente las habilidades que los analistas de un SOC usan a diario con los registros.",
    ],
    learn: [
      {
        heading: "Tuberías y redirección",
        body: [
          "La tubería `|` conecta stdout con stdin: `dmesg | grep -i usb` busca en los mensajes del kernel. `>` sobrescribe un archivo y `>>` añade contenido al final; ambos lo crean si no existe. Cada proceso tiene tres flujos: stdin (0), stdout (1) y stderr (2), así que `2>` captura los errores y `command > /dev/null 2>&1` silencia todo.",
          "Encadena con libertad: `grep \"Failed\" /var/log/auth.log | cut -d\" \" -f11 | sort | uniq -c | sort -rn` extrae las direcciones IP de los atacantes de los registros de SSH, las cuenta y las ordena por frecuencia. Lee la canalización de derecha a izquierda al depurar: cada etapa transforma el flujo.",
        ],
      },
      {
        heading: "El conjunto de herramientas de texto",
        body: [
          "`grep -i` busca sin distinguir mayúsculas de minúsculas, `-r` busca de forma recursiva y `-c` cuenta las líneas coincidentes. `cut -d: -f1` extrae campos según un delimitador; `sort | uniq -c` cuenta los duplicados (uniq necesita la entrada ordenada); `wc -l` cuenta las líneas. `head`/`tail` muestran el principio o el final; `tail -f` sigue un registro en vivo.",
          "Para el resto están sed y awk. `sed -i 's/foo/bar/g' file` edita el archivo en el lugar (s = sustitución, g = global). `awk -F: '{print $1}' /etc/passwd` imprime el primer campo de cada línea: $0 es la línea completa, $1/$2 son los campos y -F establece el delimitador.",
        ],
      },
      {
        heading: "Una canalización en la práctica: las direcciones más activas en un registro web",
        body: [
          "Supón que necesitas las diez direcciones IP que hicieron más solicitudes a un servidor web. Cada línea de un registro de acceso de nginx o Apache empieza con la IP del cliente, así que `awk '{print $1}' access.log` la extrae. `sort` agrupa las direcciones idénticas, `uniq -c` cuenta cada grupo, `sort -rn` ordena por cantidad, de mayor a menor, y `head -10` conserva las diez primeras. Unidas con tuberías: `awk '{print $1}' access.log | sort | uniq -c | sort -rn | head -10`.",
          "El mismo patrón responde a muchas preguntas cambiando el primer paso. `grep ' 404 ' access.log | awk '{print $7}' | sort | uniq -c | sort -rn | head` enumera las páginas no encontradas más solicitadas. Para algo más grande o repetido, `awk` por sí solo puede contar con un arreglo asociativo, y `sed -n '/10:00/,/10:05/p'` extrae un intervalo de tiempo. Construye las canalizaciones etapa por etapa y comprueba la salida en cada paso.",
        ],
      },
    ],
    examples: [
      {
        title: "Principales fuentes de fuerza bruta contra SSH",
        code: code(
          "grep \"Failed password\" /var/log/auth.log \\",
          "  | awk '{print $(NF-3)}' \\",
          "  | sort | uniq -c | sort -rn | head",
        ),
        explanation: "Filtrar → extraer el campo de la IP → contar → ordenar. El patrón central de clasificación de registros en un SOC.",
      },
      {
        title: "Edición de una configuración en el lugar",
        code: code(
          "sed -i 's/^#*PasswordAuthentication.*/PasswordAuthentication no/' /etc/ssh/sshd_config",
          "grep -i passwordauthentication /etc/ssh/sshd_config   # verificar",
        ),
        explanation: "sed reescribe la línea, estuviera comentada o no; grep confirma el resultado.",
      },
    ],
    cheatSheet: [
      ["cmd1 | cmd2", "Envía stdout a stdin del siguiente comando mediante una tubería"],
      ["> (sobrescribir) / >> (añadir)", "Redirige stdout a un archivo"],
      ["2> / 2>&1", "Redirige stderr / combina stderr con stdout"],
      ["grep -ri \"pat\" dir/", "Búsqueda recursiva sin distinguir mayúsculas"],
      ["cut -d: -f1", "Primer campo delimitado por :"],
      ["sort | uniq -c | sort -rn", "Cuenta y ordena los duplicados"],
      ["sed -i 's/a/b/g' f", "Reemplazo global en el lugar"],
      ["awk -F: '{print $1}'", "Imprime el primer campo ($0 = línea completa)"],
    ],
    further_reading: [
      { title: "grep(1) — página del manual de Linux", url: "https://man7.org/linux/man-pages/man1/grep.1.html" },
      { title: "gawk(1) — página del manual de Linux", url: "https://man7.org/linux/man-pages/man1/gawk.1.html" },
      { title: "Guía del usuario de GNU Awk", url: "https://www.gnu.org/software/gawk/manual/html_node/index.html" },
    ],
  },
  'lx-packages': {
    overview: [
      "El software en Linux proviene de repositorios: colecciones firmadas y versionadas que resuelven las dependencias por ti. El gestor de paquetes es la diferencia entre un sistema que puedes actualizar con un solo comando y un servidor «copo de nieve» que nadie se atreve a tocar.",
      "Esta lección cubre las dos familias principales (apt/dpkg en Debian/Ubuntu y dnf/rpm en RHEL/Fedora): instalar, consultar, limpiar, dónde se definen los repositorios y por qué el repositorio debería ser tu primera fuente de software, y normalmente la única.",
    ],
    learn: [
      {
        heading: "Las dos familias",
        body: [
          "Debian/Ubuntu: `apt` es la interfaz amigable y `dpkg` la herramienta de bajo nivel que está debajo. RHEL/Fedora: `dnf` en la superficie y `rpm` debajo. Los verbos se parecen: `apt install nginx` / `dnf install nginx`, `apt remove` / `dnf remove`.",
          "`apt update` actualiza el índice de paquetes (el catálogo de lo que está disponible); `apt upgrade` instala realmente las versiones más nuevas. Ejecutar upgrade sin update significa trabajar con una lista desactualizada: actualiza siempre primero.",
        ],
      },
      {
        heading: "Consultar, limpiar y mantenerse seguro",
        body: [
          "Interroga el sistema: `dpkg -l | grep ssh` enumera los paquetes instalados que coinciden con ssh; `dpkg -S /usr/bin/curl` (o `rpm -qf`) te dice qué paquete es dueño de un archivo, algo invaluable cuando un binario se comporta mal. `apt autoremove` elimina las dependencias huérfanas.",
          "Prefiere el repositorio de la distribución frente a un .deb/.rpm descargado: los paquetes del repositorio están firmados, sus dependencias se resuelven y —lo fundamental— reciben actualizaciones de seguridad automáticamente. Un paquete instalado manualmente es un paquete que tendrás que recordar actualizar para siempre.",
        ],
      },
      {
        heading: "Repositorios, claves de firma y fijación de versiones",
        body: [
          "Los paquetes provienen de repositorios enumerados en `/etc/apt/sources.list.d/` en Debian y Ubuntu, o en `/etc/yum.repos.d/` en RHEL y Fedora. Cada repositorio firma sus metadatos, y el gestor de paquetes rechaza los paquetes sin firmar o firmados incorrectamente; esa comprobación es lo que impide que un espejo alterado instale malware. Añade repositorios de terceros solo de proveedores en los que confíes, con su clave de firma guardada en `/etc/apt/keyrings/` y referenciada mediante `signed-by`, en lugar de confiar en la clave para todos los repositorios.",
          "En los servidores, controla cuándo cambian los paquetes. `apt-mark hold nginx` o `dnf versionlock` mantiene un paquete en su versión actual hasta que estés listo para probar una actualización. Las actualizaciones de seguridad automáticas (`unattended-upgrades` o `dnf-automatic`) son una buena opción predeterminada para los parches de seguridad, mientras que las actualizaciones mayores pasan primero por un entorno de prueba. Los formatos universales como Snap y Flatpak incluyen sus propias dependencias y se actualizan por separado del gestor de paquetes del sistema.",
        ],
      },
    ],
    examples: [
      {
        title: "Instalar y verificar",
        code: code(
          "sudo apt update && sudo apt install -y nginx",
          "dpkg -l | grep nginx        # confirmar la versión instalada",
          "dpkg -S /usr/sbin/nginx     # qué paquete es dueño del binario",
        ),
        explanation: "Actualiza el índice, instala y luego verifica lo que realmente obtuviste.",
      },
    ],
    cheatSheet: [
      ["apt (Debian/Ubuntu) / dnf (RHEL/Fedora)", "Nivel alto: instalar, eliminar, actualizar"],
      ["dpkg / rpm", "Nivel bajo: consultar y manipular paquetes individuales"],
      ["apt update → apt upgrade", "Actualizar el índice y luego instalar las versiones más nuevas"],
      ["dpkg -l | grep x / rpm -qa | grep x", "Enumerar los paquetes instalados que coinciden con x"],
      ["dpkg -S path / rpm -qf path", "Qué paquete es dueño de un archivo"],
      ["apt autoremove", "Eliminar dependencias huérfanas instaladas automáticamente"],
      ["/etc/apt/sources.list[.d]", "Dónde se definen los repositorios de apt"],
      ["Preferir el repositorio", "Firmado, con dependencias resueltas y actualización automática"],
    ],
    further_reading: [
      { title: "Referencia de Debian — Gestión de paquetes", url: "https://www.debian.org/doc/manuals/debian-reference/ch02.en.html" },
      { title: "Gestión de paquetes — documentación de Ubuntu Server", url: "https://ubuntu.com/server/docs/how-to/software/package-management/" },
      { title: "Documentación de DNF", url: "https://dnf.readthedocs.io/en/latest/" },
    ],
  },
  'lx-systemd': {
    overview: [
      "systemd es el PID 1 en prácticamente todas las distribuciones modernas de Linux: arranca el sistema, supervisa los servicios y recopila sus registros. Ya sea que despliegues una aplicación o investigues por qué no arranca, systemctl y journalctl son los dos comandos que más importan.",
      "Esta lección cubre iniciar, detener, habilitar e inspeccionar servicios, leer registros con journalctl, dónde viven los archivos de unidad, qué reemplazó a los niveles de ejecución (runlevels) y los temporizadores de systemd: la respuesta moderna a cron.",
    ],
    learn: [
      {
        heading: "Servicios: ahora frente al arranque",
        body: [
          "`systemctl status nginx` lo muestra todo: el estado activo, si se inicia al arrancar el sistema, las líneas recientes del registro y el PID principal. `start`/`stop`/`restart` actúan ahora; `enable`/`disable` controlan el comportamiento al arrancar. `systemctl enable --now nginx` hace ambas cosas en una sola operación.",
          "Los archivos de unidad personalizados van en /etc/systemd/system/; la distribución incluye los suyos en /lib/systemd/system: sobrescríbelos con archivos drop-in en lugar de editarlos. Después de cualquier edición, `systemctl daemon-reload` hace que systemd vuelva a leer las definiciones.",
        ],
      },
      {
        heading: "Registros y programación",
        body: [
          "journalctl es el lector unificado de registros: `journalctl -u nginx -f` sigue un servicio en vivo, `--since \"1 hour ago\"` delimita el intervalo de tiempo y `-p err` filtra los errores y niveles superiores. `systemctl --failed` enumera todo lo que está actualmente en estado de fallo: el primer comando en cualquier diagnóstico de «la aplicación está caída».",
          "Los temporizadores de systemd son los sucesores de cron: una unidad .timer activa una unidad .service según una programación, con el registro de journald y la gestión de dependencias integrados. Los antiguos niveles de ejecución de SysV ahora son destinos (targets) —`multi-user.target` y `graphical.target`— entre los que se cambia con `systemctl isolate`.",
        ],
      },
      {
        heading: "Escribir tu propia unidad de servicio",
        body: [
          "Para ejecutar una aplicación como un servicio gestionado, crea un archivo de unidad como `/etc/systemd/system/myapp.service`. La sección `[Unit]` contiene una descripción y el orden de arranque (`After=network-online.target`); `[Service]` establece `ExecStart=/opt/myapp/bin/server`, `User=myapp` y `Restart=on-failure`; `[Install]` establece `WantedBy=multi-user.target` para que `systemctl enable` lo inicie al arrancar el sistema. Ejecuta `systemctl daemon-reload` después de crear o editar una unidad.",
          "systemd también puede aislar el servicio con unas pocas líneas: `NoNewPrivileges=yes`, `ProtectSystem=strict`, `ProtectHome=yes`, `PrivateTmp=yes` y `ReadWritePaths=/var/lib/myapp`. `systemd-analyze security myapp` puntúa lo expuesta que está una unidad y enumera las opciones que la reforzarían. Sobrescribe una unidad incluida en un paquete con `systemctl edit nginx`, que escribe un archivo drop-in en lugar de cambiar el original del proveedor.",
        ],
      },
    ],
    examples: [
      {
        title: "¿Por qué no arranca la aplicación?",
        code: code(
          "systemctl --failed              # ¿qué está fallando?",
          "systemctl status webapp         # estado activo + registros recientes",
          "journalctl -u webapp --since \"15 min ago\" -p err",
        ),
        explanation: "Unidades fallidas → estado de la unidad → registros filtrados: la secuencia estándar de diagnóstico.",
      },
    ],
    cheatSheet: [
      ["systemctl status <svc>", "Estado activo/habilitado + registros recientes"],
      ["start vs enable", "Ejecutar ahora frente a iniciar al arrancar (usa --now para ambas)"],
      ["journalctl -u <svc> -f", "Seguir los registros de un servicio en vivo"],
      ["journalctl --since \"1h ago\" -p err", "Errores de la última hora"],
      ["systemctl --failed", "Enumerar las unidades fallidas"],
      ["/etc/systemd/system/", "Tus archivos de unidad (nunca edites /lib directamente)"],
      ["systemctl daemon-reload", "Volver a leer los archivos de unidad tras editarlos"],
      ["Temporizador de systemd", ".timer activa .service: cron con registro"],
    ],
    further_reading: [
      { title: "systemd — manual de freedesktop.org", url: "https://www.freedesktop.org/software/systemd/man/latest/systemd.html" },
      { title: "systemctl — manual de freedesktop.org", url: "https://www.freedesktop.org/software/systemd/man/latest/systemctl.html" },
      { title: "journalctl — manual de freedesktop.org", url: "https://www.freedesktop.org/software/systemd/man/latest/journalctl.html" },
    ],
  },
  'lx-network': {
    overview: [
      'Cuando la aplicación no puede llegar a la base de datos, las herramientas de red te dicen si el problema es el DNS, el enrutamiento, el cortafuegos o el propio servicio. Linux abandonó hace tiempo las antiguas herramientas net-tools: esta lección enseña el conjunto moderno iproute2 y las habilidades de SSH que todo administrador remoto usa a diario.',
      'Aprenderás `ip` y `ss` (los sustitutos de ifconfig y netstat), a leer la tabla de rutas, curl para depurar HTTP, scp para transferir archivos, los archivos detrás de la resolución de nombres y cómo probar un puerto correctamente.',
    ],
    learn: [
      {
        heading: 'El conjunto moderno: ip y ss',
        body: [
          '`ip addr` muestra las interfaces y las direcciones (`ip -brief addr` para la vista compacta); `ip route` muestra la tabla de rutas, e `ip route get 8.8.8.8` revela exactamente qué interfaz y qué IP de origen usaría el kernel. `ss -tulpn` enumera los sockets TCP/UDP en escucha con los nombres de los procesos: es el netstat moderno, y rápido.',
          'Para HTTP, `curl -I https://example.com` envía una petición HEAD e imprime solo las cabeceras: códigos de estado, redirecciones, banners del servidor. `ping -c 4 host` envía cuatro ecos ICMP (sin opciones, ping se ejecuta indefinidamente en Linux). Recuerda: ping no puede probar puertos, porque ICMP no tiene concepto de puerto.',
        ],
      },
      {
        heading: 'SSH, copias y resolución de nombres',
        body: [
          '`ssh -i ~/.ssh/deploy.pem user@host` se conecta con una clave específica: es la base de la automatización y de los hosts de salto. `scp file.txt user@host:/tmp/` copia por el mismo canal cifrado (`-r` para directorios; rsync para sincronizaciones repetidas).',
          'La resolución de nombres consulta /etc/hosts antes que el DNS (el orden está en /etc/nsswitch.conf); /etc/resolv.conf indica qué servidores DNS consultar. Para probar un puerto TCP, usa `nc -vz host 443`: abierto, rechazado o tiempo de espera agotado te dice si el culpable es el servicio, el cortafuegos o la ruta.',
        ],
      },
      {
        heading: 'Diagnosticar una conexión paso a paso',
        body: [
          'Cuando no se puede llegar a un servicio, revisa cada capa por turno. `ip addr` e `ip route` confirman que el host tiene una dirección y una ruta predeterminada. Un `ping` a la puerta de enlace prueba la red local, y `ping 1.1.1.1` prueba el camino hacia fuera. `dig example.com` (o `resolvectl query`) prueba la resolución de nombres por separado de la conectividad. Si los nombres fallan pero las direcciones IP funcionan, el problema es el DNS.',
          'Después prueba el puerto en sí. En el servidor, `ss -tlnp` muestra si el servicio está en escucha y en qué dirección; un servicio enlazado a 127.0.0.1 no puede alcanzarse desde otras máquinas. Desde el cliente, `nc -zv server 443` o `curl -v https://server` prueba la conexión TCP y muestra los errores TLS. Si el servicio está en escucha pero el cliente no puede conectarse, revisa el cortafuegos del host (`ufw status`, `nft list ruleset`) y cualquier cortafuegos de red entre ambos. `tcpdump -i eth0 port 443` muestra si los paquetes llegan siquiera.',
        ],
      },
    ],
    examples: [
      {
        title: '¿Es el DNS, la ruta o el servicio?',
        code: code(
          'getent hosts db.internal      # ¿se resuelve el nombre?',
          'ip route get 10.0.5.8         # ¿qué interfaz/origen usaríamos?',
          'nc -vz 10.0.5.8 5432          # ¿se puede llegar al puerto de PostgreSQL?',
          'ss -tulpn | grep 5432         # (en el servidor) ¿hay algo en escucha?',
        ),
        explanation: 'Resolver → enrutar → conectar → escuchar: aísla la capa antes de adivinar.',
      },
    ],
    cheatSheet: [
      ['ip addr / ip route', 'Interfaces y direcciones / tabla de rutas (sustituye a ifconfig/route)'],
      ['ss -tulpn', 'Sockets en escucha con los procesos (sustituye a netstat)'],
      ['curl -I <url>', 'Solo las cabeceras HTTP (petición HEAD)'],
      ['ping -c 4 host', 'Cuatro ecos ICMP y luego se detiene'],
      ['ssh -i key user@host', 'Conectarse con una clave privada específica'],
      ['scp [-r] src user@host:dst', 'Copiar por SSH'],
      ['/etc/hosts → DNS', 'Orden de resolución (ver nsswitch.conf)'],
      ['nc -vz host port', 'Probar un puerto TCP (ping no puede hacerlo)'],
    ],
    further_reading: [
      { title: 'ip(8) — Linux man page', url: 'https://man7.org/linux/man-pages/man8/ip.8.html' },
      { title: 'ss(8) — Linux man page', url: 'https://man7.org/linux/man-pages/man8/ss.8.html' },
      { title: 'Documentación de red del kernel de Linux', url: 'https://www.kernel.org/doc/html/latest/networking/' },
    ],
  },
  'lx-bash': {
    overview: [
      'Si lo haces dos veces, automatízalo con un script. Bash convierte tus conocimientos de la línea de comandos, ganados con esfuerzo, en automatización repetible: copias de seguridad, análisis de registros, aprovisionamiento, comprobaciones de estado. También es el primer lenguaje de la respuesta a incidentes, el que buscarás a las 3 de la mañana.',
      'Esta lección cubre la anatomía de un script (shebang, permisos), las variables y los argumentos, las condiciones y los bucles, las funciones, los códigos de salida y los hábitos de seguridad —comillas, `set -euo pipefail`— que separan los scripts en los que confías de los que borran el directorio equivocado.',
    ],
    learn: [
      {
        heading: 'Anatomía de un script confiable',
        body: [
          'Empieza con `#!/usr/bin/env bash` (el shebang elige el intérprete de forma portable), hazlo ejecutable con `chmod +x` y ejecútalo como `./script.sh`: el directorio actual deliberadamente no está en el PATH. `$?` guarda el código de salida del último comando (0 = éxito); `$@`/`$#` son los argumentos y su cantidad.',
          'La línea de seguridad `set -euo pipefail` va al principio de todo script que importa: salir ante cualquier error, tratar las variables no definidas como errores y hacer que las tuberías fallen cuando falla cualquier etapa. Entrecomilla cada expansión —`"$file"`, nunca `$file`— o un nombre de archivo con un espacio se convierte en dos argumentos.',
        ],
      },
      {
        heading: 'Lógica: condiciones, bucles, funciones',
        body: [
          'Comprueba con `[ ... ]`: `-f` para archivos, `-d` para directorios, `-z` para cadenas vacías. `for f in *.log; do ...; done` recorre patrones glob; el lector línea por línea seguro es `while IFS= read -r line; do ...; done < file`, nunca `for line in $(cat file)`, que destroza los espacios en blanco.',
          'Las funciones agrupan la lógica: `backup() { ...; }`. Una función «devuelve» un estado de salida mediante `return N` (0-255); los datos de verdad van por stdout y se capturan con `result=$(backup)`. `return "text"` no hace lo que esperas.',
        ],
      },
      {
        heading: 'Entradas, comillas y revisión de tus scripts',
        body: [
          'La mayoría de los scripts rotos fallan por las comillas. Entrecomilla siempre las variables, `"$file"` en lugar de `$file`, para que los nombres con espacios o comodines se pasen como un solo argumento. Usa `"$@"` para pasar todos los argumentos de un script sin alterarlos. Lee la entrada con `read -r name` y comprueba pronto los argumentos obligatorios: `[[ $# -eq 1 ]] || { echo "usage: $0 <dir>" >&2; exit 2; }`.',
          'Limpia tras de ti con un trap: `tmp=$(mktemp); trap \'rm -f "$tmp"\' EXIT` borra el archivo temporal termine como termine el script. Antes de ejecutar un script en un servidor, revísalo con ShellCheck (`shellcheck deploy.sh`), que detecta variables sin comillas, variables sin usar y errores lógicos comunes. Ejecutar con `bash -x script.sh` imprime cada comando al ejecutarse, la forma más rápida de ver dónde se tuerce un script.',
        ],
      },
    ],
    examples: [
      {
        title: 'Copia de seguridad nocturna de registros',
        code: code(
          '#!/usr/bin/env bash',
          'set -euo pipefail',
          'src="/var/log/app"',
          'dst="/backup/app-$(date +%F).tar.gz"',
          'tar -czf "$dst" "$src"',
          'echo "Copia guardada en $dst"',
        ),
        explanation: 'Shebang, modo estricto, variables entrecomilladas y salida con fecha: la plantilla de una automatización confiable.',
      },
      {
        title: 'Comprobar cada host de una lista',
        code: code(
          '#!/usr/bin/env bash',
          'while IFS= read -r host; do',
          '  if ping -c 1 -W 2 "$host" > /dev/null 2>&1; then',
          '    echo "$host está activo"',
          '  else',
          '    echo "$host está CAÍDO"',
          '  fi',
          'done < hosts.txt',
        ),
        explanation: 'Lectura línea por línea, una condición sobre el código de salida y una salida clara por host.',
      },
    ],
    cheatSheet: [
      ['#!/usr/bin/env bash', 'Shebang: selección portable del intérprete'],
      ['chmod +x + ./script.sh', 'Hacerlo ejecutable; . no está en el PATH por defecto'],
      ['$? / $@ / $#', 'Último código de salida / argumentos / cantidad de argumentos'],
      ['set -euo pipefail', 'Fallar rápido: errores, variables no definidas, fallos en tuberías'],
      ['"$var" (siempre con comillas)', 'Evita la división en palabras y la expansión de patrones'],
      ['[ -f / -d / -z ]', 'Comprobar archivo / directorio / cadena vacía'],
      ['while IFS= read -r line', 'Lectura segura de un archivo línea por línea'],
      ['return N (0-255)', 'Estado de salida de una función; los datos van por stdout'],
    ],
    further_reading: [
      { title: 'Manual de referencia de Bash — Scripts de shell', url: 'https://www.gnu.org/software/bash/manual/html_node/Shell-Scripts.html' },
      { title: 'Guía avanzada de scripting en Bash', url: 'https://tldp.org/LDP/abs/html/' },
      { title: 'Manual de referencia de Bash — Introducción', url: 'https://www.gnu.org/software/bash/manual/html_node/Introduction.html' },
    ],
  },
  'lx-logs': {
    overview: [
      'Cuando algo se rompe, el sistema ya escribió por qué: tu trabajo es saber dónde mirar. Los registros son las cajas negras de Linux: mensajes de arranque, eventos de autenticación, salida de servicios y advertencias del kernel, todo con marca de tiempo y esperando.',
      'Esta lección mapea las pruebas: journald frente a /var/log, seguir registros en vivo, dmesg para el kernel y las herramientas de recursos (df, du, top, ps, ss) que responden «¿es el disco, la memoria, la CPU o la red?» en los primeros sesenta segundos de un incidente.',
    ],
    learn: [
      {
        heading: 'Dónde están las pruebas',
        body: [
          'Los servicios tradicionales registran en /var/log/ (syslog, auth.log, directorios por servicio); los servicios de systemd registran en el journal: consúltalo con journalctl. `tail -f` sigue cualquier archivo en vivo (`-F` sobrevive a la rotación). `dmesg | tail` muestra los mensajes recientes del kernel: eventos de hardware, problemas de controladores y el temido OOM killer.',
          'Filtra sin piedad: `journalctl -u nginx --since "30 min ago" -p err`, `grep "Failed password" /var/log/auth.log | tail`. Durante un incidente quieres el último error antes del fallo, no el archivo entero.',
        ],
      },
      {
        heading: 'Los primeros sesenta segundos',
        body: [
          '`uptime` da las cargas medias (1/5/15 min); una carga sostenida por encima de tu número de núcleos de CPU significa que hay cola. `df -h` comprueba el espacio de los sistemas de archivos, `du -sh *` encuentra al acaparador, y si df dice lleno pero du no está de acuerdo, revisa los inodos con `df -i`.',
          '`top` (P ordena por CPU, M por memoria) o `htop` encuentra el proceso hambriento; `ps aux | grep app` inspecciona un servicio; `ss -tulpn | grep :8080` confirma qué escucha de verdad. `strace -p <pid>` rastrea las llamadas al sistema cuando un proceso falla misteriosamente: muestra cada archivo que toca.',
        ],
      },
      {
        heading: 'Buscar en los registros con eficacia',
        body: [
          'Los filtros de journalctl son la forma más rápida de acotar un evento: `journalctl -u nginx --since \'2026-05-12 09:00\' --until \'09:30\'` muestra un servicio en una ventana de tiempo, `-p warning` muestra advertencias y cosas peores, `-b -1` muestra el arranque anterior (útil tras un cuelgue) y `-o json-pretty` expone cada campo. Para los registros de texto clásicos, `grep -i error /var/log/syslog | tail -50` y `zgrep` para archivos rotados y comprimidos cubren la mayoría de las necesidades.',
          'Los registros solo sirven si se conservan y se protegen. logrotate comprime y borra los archivos antiguos según un calendario; revisa `/etc/logrotate.d/` para que los registros no llenen el disco. journald guarda los registros solo en memoria salvo que exista `/var/log/journal` o esté definido `Storage=persistent`. Por seguridad, reenvía los registros a un servidor central o a un SIEM, para que un atacante que obtenga root en el host no pueda borrar discretamente las pruebas.',
        ],
      },
    ],
    examples: [
      {
        title: 'Simulacro de «No space left on device»',
        code: code(
          'df -h /                    # ¿qué sistema de archivos está lleno?',
          'du -sh /var/* | sort -rh | head   # los directorios más grandes',
          'df -i /                    # ¿sin inodos en su lugar? (millones de archivos diminutos)',
          'lsof | grep deleted        # espacio retenido por archivos borrados pero abiertos',
        ),
        explanation: 'Sistema de archivos → directorios → inodos → archivos borrados aún abiertos: la lista de comprobación de disco lleno, en orden.',
      },
    ],
    cheatSheet: [
      ['/var/log/ + journalctl', 'Archivos tradicionales frente al journal de systemd: revisa ambos'],
      ['tail -f file', 'Seguir un registro en vivo (-F sobrevive a la rotación)'],
      ['dmesg | tail', 'Mensajes del kernel: hardware, controladores, cierres OOM'],
      ['df -h / du -sh *', 'Espacio libre de los sistemas de archivos / tamaños de directorios'],
      ['df -i', 'Agotamiento de inodos (el otro «disco lleno»)'],
      ['top/htop, ps aux', 'Quién devora la CPU y la memoria'],
      ['ss -tulpn', 'Qué escucha de verdad en qué puerto'],
      ['strace -p <pid>', 'Rastrear las llamadas al sistema de un proceso que se porta mal'],
    ],
    further_reading: [
      { title: 'journalctl(1) — Linux manual page', url: 'https://man7.org/linux/man-pages/man1/journalctl.1.html' },
      { title: 'rsyslogd(8) — Linux manual page', url: 'https://man7.org/linux/man-pages/man8/rsyslogd.8.html' },
      { title: 'Systemd/Journal — ArchWiki', url: 'https://wiki.archlinux.org/title/Systemd/Journal' },
    ],
  },
  'lx-secure': {
    overview: [
      'Una instalación de Linux por defecto no es un servidor reforzado. Esta lección es la lista de comprobación mínima viable antes de que cualquier máquina toque Internet: SSH bien hecho, un cortafuegos que deniega por defecto, protección contra fuerza bruta, parches puntuales y el principio de mínimo privilegio aplicado a cuentas y servicios.',
      'Estos son los controles detrás de los dominios 3 y 7 de CISSP, y exactamente los puntos que los entrevistadores exploran cuando preguntan: «¿cómo asegurarías un VPS recién creado?».',
    ],
    learn: [
      {
        heading: 'SSH y la puerta principal',
        body: [
          'Pásate a la autenticación por clave y desactiva las contraseñas: en /etc/sshd_config define `PasswordAuthentication no` y `PermitRootLogin no`, y luego `systemctl reload sshd`. Protege la clave privada con `chmod 600`: SSH rechaza las claves legibles por otros en lugar de arriesgarse a filtrarlas.',
          'fail2ban vigila los registros y bloquea en el cortafuegos las IP tras fallos repetidos: es la mitigación estándar contra la fuerza bruta en SSH. Cambia el puerto por defecto solo como oscurecimiento sobre controles reales, nunca en su lugar.',
        ],
      },
      {
        heading: 'Cortafuegos, parches, mínimo privilegio',
        body: [
          'Deniega por defecto el tráfico entrante y abre solo lo que la máquina necesita: `ufw default deny incoming` + `ufw allow 22/tcp` (Ubuntu), o las zonas de firewall-cmd en RHEL. Activa las actualizaciones automáticas de seguridad (unattended-upgrades / dnf-automatic) para que los parches no dependan de la memoria humana.',
          'Aplica el mínimo privilegio en todas partes: cuentas dedicadas de bajos privilegios por servicio (nunca ejecutes demonios como root), reglas sudo limitadas a comandos concretos, ninguna configuración escribible por todos. La monitorización de integridad de archivos AIDE/Tripwire avisa entonces cuando los archivos del sistema cambian inesperadamente: establece la línea base justo después de una instalación limpia.',
        ],
      },
      {
        heading: 'Vigilar las intrusiones',
        body: [
          'El refuerzo reduce la probabilidad de una intrusión; la monitorización te dice cuándo ocurre. Revisa `/var/log/auth.log` (o `journalctl -u ssh`) en busca de inicios de sesión fallidos repetidos e inicios correctos desde direcciones inesperadas. Fail2ban lee esos registros y bloquea temporalmente las direcciones que fallan demasiado a menudo. Los comandos `last` y `lastb` enumeran los inicios de sesión recientes correctos y fallidos.',
          'Para una visibilidad más profunda, auditd registra eventos relevantes para la seguridad, como cambios en `/etc/passwd` o el uso de comandos privilegiados, según las reglas que definas. Las herramientas de monitorización de integridad de archivos como AIDE registran hashes de los archivos del sistema e informan de los cambios. Combínalas con el control de acceso obligatorio (SELinux en los sistemas de la familia RHEL, AppArmor en Ubuntu), mantenido en modo enforcing en lugar de desactivado, para que un servicio comprometido quede confinado a lo que permite su política.',
        ],
      },
    ],
    examples: [
      {
        title: 'Reforzar un VPS recién creado',
        code: code(
          'apt update && apt upgrade -y            # parchear primero',
          'ufw default deny incoming               # denegar por defecto',
          'ufw allow 22/tcp && ufw enable          # solo SSH, y luego activarlo',
          '# /etc/ssh/sshd_config: PasswordAuthentication no, PermitRootLogin no',
          'systemctl reload sshd && apt install -y fail2ban',
        ),
        explanation: 'Parches → cortafuegos → SSH solo con claves → protección contra fuerza bruta: la lista de comprobación para Internet, en orden.',
      },
    ],
    cheatSheet: [
      ['PasswordAuthentication no', 'SSH: solo claves, en sshd_config'],
      ['PermitRootLogin no', 'SSH: sin inicio de sesión directo como root'],
      ['chmod 600 ~/.ssh/id_rsa', 'Claves privadas legibles solo por ti'],
      ['ufw default deny incoming', 'Cortafuegos: denegarlo todo y luego permitir lo necesario'],
      ['fail2ban', 'Bloquear IP automáticamente tras inicios de sesión fallidos repetidos'],
      ['unattended-upgrades', 'Parches de seguridad sin memoria humana'],
      ['Mínimo privilegio', 'Cuentas de servicio, sudo acotado, ninguna configuración escribible por todos'],
      ['AIDE / Tripwire', 'Monitorización de integridad de archivos contra manipulaciones'],
    ],
    further_reading: [
      { title: 'sshd_config(5) — Linux manual page', url: 'https://man7.org/linux/man-pages/man5/sshd_config.5.html' },
      { title: 'CIS Benchmark for Ubuntu Linux', url: 'https://www.cisecurity.org/benchmark/ubuntu_linux' },
      { title: 'SSH Academy — SSH.COM', url: 'https://www.ssh.com/academy/ssh' },
    ],
  },
};
