// Traducción al español de las lecciones Security+ — fuente de autoría
// únicamente, leída por scripts/export-content.mjs. Nunca importar desde
// el código de la app: los cuerpos premium traducidos pasan por la API
// de contenido con derecho de acceso, igual que el inglés.
// Estructura estrictamente paralela a ../security.js (mismas secciones,
// párrafos, ejemplos, filas de resumen y URL) — la prueba de paridad
// src/i18n/lessonI18n.test.js lo verifica.

/** @type {Record<string, import('../../schema').LessonContent>} */
export default {
  'sec-concepts': {
    overview: [
      'Toda decisión de seguridad, desde comprar un cortafuegos hasta redactar una política de contraseñas, se remonta a un puñado de ideas fundamentales. Domínalas con precisión y el resto de Security+ se convierte en una simple cuestión de aplicarlas.',
      'Esta lección cubre la tríada CIA y el no repudio, el modelo AAA, cómo se categorizan y tipifican los controles, zero trust, el análisis de brechas, la tecnología de señuelos y por qué la gestión de cambios es un control de seguridad.',
    ],
    learn: [
      {
        heading: 'CIA, no repudio y AAA',
        body: [
          'La confidencialidad protege los datos de miradas no autorizadas; el cifrado es su herramienta principal. La integridad garantiza que los datos no han sido alterados; el hash detecta los cambios, porque un archivo modificado produce un hash diferente. La disponibilidad mantiene los sistemas y los datos utilizables cuando se necesitan, mediante redundancia, copias de seguridad y resiliencia.',
          'El no repudio significa que un remitente no puede negar de forma creíble haber enviado algo. Las firmas digitales lo proporcionan, porque solo el titular de la clave privada pudo haber producido la firma.',
          'AAA es Authentication (demostrar quién eres), Authorization (decidir qué puedes hacer) y Accounting (registrar lo que hiciste). Los registros de Accounting son los que hacen posibles las investigaciones y las auditorías.',
        ],
      },
      {
        heading: 'Categorías y tipos de controles',
        body: [
          'SY0-701 agrupa los controles en cuatro categorías según cómo se implementan: técnicos (cortafuegos, cifrado), gerenciales (políticas, evaluaciones de riesgos), operativos (rondas de guardias, concienciación, realizados por personas) y físicos (cerraduras, vallas).',
          'Por separado, cada control tiene un tipo que describe lo que hace: preventivo (detiene un evento), disuasorio (lo desaconseja), detectivo (lo identifica; una cámara de seguridad es ante todo detectiva), correctivo (lo repara después), compensatorio (una alternativa cuando el control principal no es viable) y directivo (dice a las personas qué hacer, como una política).',
          'Un control compensatorio clásico: un sistema heredado que no se puede parchear se aísla en su propio segmento con reglas estrictas, reduciendo el riesgo que el parche ausente habría abordado.',
        ],
      },
      {
        heading: 'Zero trust',
        body: [
          'Zero trust abandona la idea de una red interna de confianza: nunca confíes, verifica siempre, en cada solicitud, según la identidad, el estado del dispositivo y el contexto. Estar en la LAN corporativa no concede nada por sí solo.',
          'El modelo tiene un plano de control, donde el motor de políticas (policy engine) decide y el administrador de políticas (policy administrator) emite la decisión, y un plano de datos, donde el punto de aplicación de políticas (policy enforcement point) permite o bloquea la conexión real entre el sujeto y el recurso.',
        ],
      },
      {
        heading: 'Análisis de brechas, señuelos y gestión de cambios',
        body: [
          'Un análisis de brechas (gap analysis) compara tu postura de seguridad actual con un estándar deseado, a menudo un marco como NIST CSF o ISO 27001, y convierte las diferencias en una hoja de ruta.',
          'Un honeypot es un sistema señuelo que atrae a los atacantes para que puedas observarlos y detectarlos; las honeynets, los honeyfiles y los honeytokens aplican la misma idea a redes, documentos y credenciales. Los usuarios legítimos nunca deberían tocarlos, así que cualquier interacción es una alerta de alta confianza.',
          'La gestión de cambios es un control de seguridad porque los cambios sin revisar causan caídas y abren vulnerabilidades. Un buen registro de cambio incluye aprobación, análisis de impacto, resultados de pruebas y un plan de reversión.',
        ],
      },
    ],
    examples: [
      {
        title: 'Asignar controles a CIA y a su tipo',
        code: 'Control                         Objetivo CIA     Tipo\n------------------------------  ---------------  ----------\nBitLocker en portátiles         Confidencialidad Preventivo\nVerificación SHA-256            Integridad       Detectivo\nCopia nocturna + prueba         Disponibilidad   Correctivo\nCámara en la sala de servidores Confidencialidad Detectivo\nAprobaciones firmadas           No repudio       Preventivo',
        explanation: 'Clasifica cada control por el objetivo que protege y por cómo actúa. Los huecos aparecen rápido: aquí nada disuade, así que un aviso de advertencia o un guardia visible añadiría una capa disuasoria.',
      },
    ],
    cheatSheet: [
      ['Confidencialidad / Integridad / Disponibilidad', 'Cifrado / hash / redundancia'],
      ['No repudio', 'No se puede negar el envío: firmas digitales'],
      ['AAA', 'Authentication, Authorization, Accounting'],
      ['Categorías', 'Técnicos, gerenciales, operativos, físicos'],
      ['Tipos', 'Preventivo, disuasorio, detectivo, correctivo, compensatorio, directivo'],
      ['Cámara', 'Detectiva (también disuasoria)'],
      ['Control compensatorio', 'Alternativa cuando el principal no es viable'],
      ['Zero trust', 'Nunca confíes, verifica siempre; motor de políticas + punto de aplicación'],
      ['Análisis de brechas', 'Postura actual frente a un estándar objetivo'],
      ['Honeypot', 'Señuelo: cualquier interacción es sospechosa'],
    ],
    further_reading: [
      { title: 'NIST Cybersecurity Framework', url: 'https://www.nist.gov/cyberframework' },
      { title: 'NIST SP 800-207: Zero Trust Architecture', url: 'https://csrc.nist.gov/pubs/sp/800/207/final' },
      { title: 'Certificación CompTIA Security+', url: 'https://www.comptia.org/en-us/certifications/security/' },
    ],
  },

  'sec-threats': {
    overview: [
      'Las defensas solo tienen sentido frente a un adversario real. Saber quién ataca, por qué y cómo suele entrar (abrumadoramente a través de las personas) te dice dónde invertir el esfuerzo.',
      'Esta lección cubre los actores de amenazas y sus motivos, el shadow IT, la familia de ataques de phishing e ingeniería social, los trucos físicos como el tailgating y la idea de superficie de ataque.',
    ],
    learn: [
      {
        heading: 'Actores de amenazas',
        body: [
          'Los actores estatales tienen los mayores recursos y persistencia y a menudo están detrás de las amenazas persistentes avanzadas (APT): campañas largas y silenciosas de espionaje o disrupción. El crimen organizado se motiva por el dinero (ransomware, fraude). Los hacktivistas se motivan por la ideología o una causa, favoreciendo desfiguraciones web, filtraciones y DDoS. Los insiders ya tienen acceso, lo que los hace peligrosos, sean maliciosos o descuidados. Los atacantes sin habilidades usan herramientas escritas por otros.',
          'El shadow IT (sistemas y aplicaciones usados sin aprobación de TI) no es un atacante, pero crea un riesgo no gestionado: datos en servicios en la nube no aprobados, software sin parchear, sin registros.',
        ],
      },
      {
        heading: 'El phishing y sus variantes',
        body: [
          'El phishing es un mensaje fraudulento que engaña al destinatario para que actúe: hacer clic en un enlace, abrir un adjunto, introducir credenciales. El spear phishing apunta a personas concretas con detalles investigados; el whaling apunta a ejecutivos. El vishing es phishing por voz telefónica y el smishing usa SMS.',
          'El compromiso de correo empresarial (business email compromise, BEC) usa una cuenta de correo empresarial secuestrada o suplantada para solicitar pagos o cambios en los datos bancarios. La defensa es procedimental: verifica cualquier cambio de pago fuera de banda, llamando a un número conocido.',
          'El typosquatting (secuestro de URL) registra dominios parecidos como `examp1e.com` para phishing y malware. Un ataque watering hole compromete un sitio web que un grupo objetivo visita con frecuencia, alcanzando a toda una comunidad en lugar de a una sola persona.',
        ],
      },
      {
        heading: 'Pretexto e ingeniería social física',
        body: [
          'El pretexto (pretexting) inventa un escenario creíble para extraer información o acceso, como una llamada de alguien que se hace pasar por soporte de TI y necesita tu contraseña para «arreglar tu cuenta».',
          'El tailgating (piggybacking) sigue a una persona autorizada a través de una puerta segura. Los vestíbulos de control de acceso (mantraps), las políticas de tarjetas y la formación lo reducen.',
          'La defensa más eficaz contra la ingeniería social es la formación de concienciación en seguridad combinada con procedimientos de verificación. Los filtros técnicos ayudan, pero el objetivo son las personas.',
        ],
      },
      {
        heading: 'Superficie de ataque',
        body: [
          'La superficie de ataque es todo punto por el que un atacante podría intentar entrar: servicios expuestos, puertos abiertos, cuentas de usuario, API, integraciones de terceros y las propias personas. Redúcela eliminando servicios, puertos y cuentas sin uso, y sabiendo qué ejecutas realmente.',
        ],
      },
    ],
    examples: [
      {
        title: 'Diseccionar un correo de spear phishing',
        code: 'From: "Anna Cole (CFO)" <anna.cole@examp1e-corp.com>\nReply-To: anna.cole.cfo@gmail.com\nSubject: URGENTE - transferencia antes de las 15:00\n\nPor favor paga la factura adjunta hoy. Estoy en una\nreunión del consejo, así que solo correo - no llames.',
        explanation: 'Cuatro señales: un dominio parecido (examp1e), un Reply-To distinto del From, urgencia fabricada y una petición de evitar el teléfono. La defensa es una regla de proceso: verifica los cambios de pago llamando a un número conocido.',
      },
    ],
    cheatSheet: [
      ['Actor estatal', 'Mayores recursos; APT'],
      ['Hacktivista', 'Motivado por ideología'],
      ['Shadow IT', 'Sistemas no aprobados: riesgo no gestionado'],
      ['Spear phishing / whaling', 'Personas concretas / ejecutivos'],
      ['Vishing / smishing', 'Phishing por voz / SMS'],
      ['Pretexto', 'Escenario inventado para extraer información'],
      ['Watering hole', 'Comprometer un sitio que visita el grupo'],
      ['Typosquatting', 'Dominios parecidos'],
      ['BEC', 'Solicitudes de pago falsas; verifica fuera de banda'],
      ['Tailgating', 'Seguir a alguien por una puerta segura'],
      ['Superficie de ataque', 'Todos los puntos de entrada; redúcela'],
    ],
    further_reading: [
      { title: 'MITRE ATT&CK', url: 'https://attack.mitre.org/' },
      { title: 'CISA — Mejores prácticas de ciberseguridad', url: 'https://www.cisa.gov/topics/cybersecurity-best-practices' },
      { title: 'Phishing scams — NCSC', url: 'https://www.ncsc.gov.uk/collection/phishing-scams' },
    ],
  },

  'sec-malware': {
    overview: [
      'El malware es cómo la mayoría de los ataques convierten el acceso en daño. Reconocer las familias y las señales que dejan, y saber cómo se abusa de las credenciales a gran escala, es el trabajo diario de un analista de seguridad.',
      'Esta lección cubre gusanos, virus, troyanos, ransomware, rootkits, bombas lógicas, malware sin archivos y botnets; credential stuffing y password spraying; indicadores de compromiso; y ataques a la cadena de suministro.',
    ],
    learn: [
      {
        heading: 'Familias de malware',
        body: [
          'Las familias difieren en cómo llegan, cómo se ocultan y qué hacen después, y el examen evalúa exactamente esas distinciones. Los colores las agrupan por comportamiento: cálidos para los que se propagan solos, fríos para los sigilosos y su propio color de alarma para la extorsión.',
          { stack: {
            title: 'Familias de malware',
            items: [
              { badge: 'Gusano', name: 'Gusano (worm)', tag: 'se autorreplica', tone: 4, does: 'Se copia entre redes sin ninguna acción del usuario: escanea, explota y se mueve solo, por eso los gusanos se propagan de forma explosiva. Parchea con agresividad y segmenta la red para que un host no pueda alcanzarlos a todos.', examples: 'WannaCry (2017) explotó el fallo SMB EternalBlue' },
              { badge: 'Virus', name: 'Virus', tag: 'necesita anfitrión + clic', tone: 4, does: 'Se adjunta a un archivo anfitrión y necesita que un usuario lo abra o ejecute antes de poder propagarse: sin anfitrión ni acción, no hay infección. Las firmas antivirus clásicas y no abrir adjuntos no confiables son las defensas centrales.', examples: 'El gusano se propaga solo; un virus necesita tu ayuda' },
              { badge: 'Troyano', name: 'Troyano (incl. RAT — Remote Access Trojan)', tag: 'disfrazado de legítimo', tone: 3, does: 'Finge ser software útil mientras oculta una carga maliciosa. Un RAT va más lejos: entrega al atacante el control remoto interactivo de la máquina, como si estuviera ante el teclado.', examples: 'Verifica las descargas; lista blanca de aplicaciones' },
              { badge: 'Ransom', name: 'Ransomware', tag: 'cifra a cambio de pago', tone: 5, does: 'Cifra archivos (a menudo tras robarlos primero: doble extorsión) y exige un pago por la clave. El control de recuperación clave son copias de seguridad sin conexión o inmutables que realmente se prueben; pagar financia la siguiente campaña.', examples: 'Copias sin conexión + probadas = recuperación' },
              { badge: 'Rootkit', name: 'Rootkit', tag: 'se oculta en lo profundo del SO', tone: 1, does: 'Se entierra en el sistema operativo —los rootkits de kernel se sitúan por debajo de las propias herramientas que los detectarían— para ocultarse a sí mismo y a otro malware. Cuando es a nivel de kernel, limpiar es una apuesta: reinstala desde medios conocidos como buenos.', examples: 'Si posee el kernel, reinstala, no limpies' },
              { badge: 'Lógica', name: 'Bomba lógica', tag: 'activada por condición', tone: 3, does: 'Código malicioso dormido que se activa ante una condición o fecha: una cuenta de administrador eliminada, la fecha de fin de un contrato. A menudo lo planta un insider con acceso legítimo, así que importan la revisión de código y la baja rápida de accesos.', examples: 'Clásico de la amenaza interna' },
              { badge: 'Sin archivo', name: 'Malware sin archivos', tag: 'se ejecuta en memoria', tone: 2, does: 'Vive en la RAM y abusa de herramientas legítimas como PowerShell y WMI, dejando casi nada en disco para que lo escanee el antivirus tradicional. El escaneo de archivos lo pierde; la monitorización de comportamiento EDR detecta lo que hace.', examples: 'El AV ve archivos; el EDR ve comportamiento' },
              { badge: 'Botnet', name: 'Botnet', tag: 'ejército controlado por C2', tone: 7, does: 'Una red de máquinas comprometidas que recibe órdenes de servidores de comando y control (C2), alquilada para DDoS, spam y credential stuffing. Defiéndete bloqueando los C2 conocidos en el borde, parcheando y cazando tráfico de balizamiento regular.', examples: 'C2 = comando y control' },
            ],
          } },
        ],
      },
      {
        heading: 'Ataques a las credenciales',
        body: [
          'El credential stuffing prueba pares de usuario y contraseña filtrados de un sitio contra otros sitios. Funciona porque la gente reutiliza contraseñas; la autenticación multifactor (MFA) detiene la mayor parte.',
          'El password spraying prueba unas pocas contraseñas comunes contra muchas cuentas, manteniéndose bajo los umbrales de bloqueo. Se detecta por fallos repartidos entre muchas cuentas desde la misma fuente, en lugar de muchos fallos en una sola cuenta.',
        ],
      },
      {
        heading: 'Indicadores de compromiso',
        body: [
          'Un indicador de compromiso (IoC) es evidencia de que un sistema puede haber sido vulnerado: hashes de archivos maliciosos conocidos, conexiones a direcciones IP o dominios C2 conocidos, bloqueos de cuentas inusuales, nuevas cuentas de administrador inesperadas o viaje imposible (impossible travel).',
          'Viaje imposible significa inicios de sesión de una cuenta desde lugares demasiado alejados para viajar entre ellos en el tiempo transcurrido, por ejemplo Londres y luego Singapur veinte minutos después. Es una señal clave de detección de amenazas de identidad de una credencial o sesión robada.',
        ],
      },
      {
        heading: 'Ataques a la cadena de suministro',
        body: [
          'Un ataque a la cadena de suministro compromete a un proveedor o componente para llegar a sus clientes. SolarWinds (2020) envió una actualización con puerta trasera a miles de organizaciones; la puerta trasera de xz Utils (2024) fue introducida en una biblioteca de código abierto muy usada por un colaborador paciente. Las defensas incluyen la gestión de riesgos de proveedores, las listas de materiales de software (SBOM) y verificar lo que instalas.',
        ],
      },
      {
        heading: 'Errores comunes: en qué se equivocan los analistas',
        body: [
          'El error más caro es pagar un rescate antes de comprobar si las copias de seguridad funcionan. Los atacantes saben que las copias son la vía de recuperación, así que el ransomware moderno las cifra o elimina primero: una copia que nunca has probado a restaurar es una esperanza, no un plan. Verifica la restauración y luego decide.',
          'Un segundo error es limpiar un host profundamente comprometido en lugar de reinstalarlo. Un rootkit de kernel se sitúa por debajo de las herramientas que lo encontrarían, así que un escaneo «limpio» no prueba nada; reconstruye desde medios conocidos como buenos y restablece las credenciales que ese host tocó.',
          'Un tercero es tratar el veredicto de un solo antivirus como la respuesta. Un único resultado limpio significa que ese motor no reconoció el archivo, no que el archivo sea seguro: comprueba el comportamiento (un documento de Word que lanza PowerShell, una DLL sin firmar que emite balizas cada minuto) antes de cerrar la alerta.',
        ],
      },
    ],
    examples: [
      {
        title: 'Leer indicadores de una alerta EDR',
        code: 'parent: WINWORD.EXE\nchild:  powershell.exe -nop -w hidden -enc SQBFAFgAIAAoAE4A...\nnet:    TLS to 185.220.101.4:443 every 60s (+/-2s)\nfile:   C:\\Users\\ana\\AppData\\Roaming\\upd.dll  (unsigned)',
        explanation: 'Office lanzando PowerShell codificado, una conexión saliente periódica (balizamiento) y una DLL sin firmar en una ruta escribible por el usuario apuntan juntos a un dropper de macro con C2. Aísla el host antes de limpiarlo.',
      },
    ],
    cheatSheet: [
      ['Gusano', 'Se autorreplica, sin acción del usuario'],
      ['Virus', 'Necesita un archivo anfitrión y acción del usuario'],
      ['Troyano / RAT', 'Software disfrazado / control remoto'],
      ['Ransomware', 'Cifra a cambio de pago; copias sin conexión'],
      ['Rootkit', 'Se oculta en el SO; reinstala'],
      ['Bomba lógica', 'Activada por condición o fecha'],
      ['Sin archivos', 'En memoria, usa PowerShell; EDR'],
      ['Botnet', 'Máquinas comprometidas vía C2'],
      ['Credential stuffing', 'Pares filtrados reutilizados; la MFA lo detiene'],
      ['Password spraying', 'Pocas contraseñas, muchas cuentas'],
      ['Viaje imposible', 'Inicios de sesión demasiado lejos, demasiado rápido'],
      ['Cadena de suministro', 'SolarWinds 2020, xz Utils 2024'],
    ],
    further_reading: [
      { title: 'CISA — Avisos de ciberseguridad', url: 'https://www.cisa.gov/news-events/cybersecurity-advisories' },
      { title: 'Microsoft Defender Antivirus en Windows', url: 'https://learn.microsoft.com/en-us/defender-endpoint/microsoft-defender-antivirus-windows' },
      { title: 'MITRE ATT&CK Techniques — Enterprise', url: 'https://attack.mitre.org/techniques/enterprise/' },
    ],
  },
};
