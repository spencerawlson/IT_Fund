// Traducción al español de las lecciones de Operaciones de
// Ciberseguridad (13/37: cy-linux … cy-vulns en orden de lecciones;
// cy-threat-intel … cy-vulns añadidas el 2026-12-21) — solo fuente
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
  }
};
