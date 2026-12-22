// Traducción es (español neutro, registro « tú ») de las lecciones
// CySA+ (8/8: cysa-soc-foundations … cysa-reporting en orden de
// lecciones; las 3 últimas añadidas el 2026-12-22, curso completo)
// — fuente de autoría únicamente, leída por
// scripts/export-content.mjs. Nunca importar desde el código de la
// aplicación: los cuerpos premium traducidos pasan por la API de
// contenido con derecho de acceso, como el inglés. Estructura
// estrictamente paralela a ../cysa.js — la prueba de paridad
// src/i18n/lessonI18n.test.js lo verifica. Los comandos, el código
// y las siglas quedan en inglés; los comentarios y etiquetas se
// traducen.

/** @type {Record<string, import('../../schema').LessonContent>} */
export default {
  "cysa-soc-foundations": {
    "cheatSheet": [
      [
        "Niveles del SOC",
        "El nivel 1 clasifica alertas; el nivel 2 investiga escalaciones; el nivel 3 caza amenazas y apoya la respuesta."
      ],
      [
        "Verdadero positivo / falso positivo / falso negativo",
        "Ataque real alertado / actividad benigna alertada / ataque real perdido. Los falsos negativos son los más peligrosos."
      ],
      [
        "Fatiga de alertas",
        "Desensibilización por exceso de falsos positivos; se cura con ajuste, correlación y automatización."
      ],
      [
        "SIEM",
        "Recoge, normaliza y correlaciona registros para detección central; no bloquea tráfico en línea."
      ],
      [
        "Evento frente a incidente",
        "Un evento es cualquier ocurrencia observable; un incidente es una violación de política o seguridad confirmada."
      ],
      [
        "Gravedad frente a prioridad",
        "La gravedad es el impacto técnico; la prioridad es el orden de respuesta incluido el contexto de negocio."
      ],
      [
        "Runbook frente a playbook",
        "Un runbook es paso a paso para un tipo de alerta; un playbook es un plan de respuesta condicional más amplio."
      ],
      [
        "MTTD / MTTR / tiempo de permanencia",
        "Tiempo medio de detección, tiempo medio de respuesta y cuánto permanece un atacante sin detectar."
      ],
      [
        "Línea base",
        "Un perfil de comportamiento normal usado para detectar anomalías."
      ],
      [
        "Enriquecimiento",
        "Añadir automáticamente contexto de activo, inteligencia de amenazas y alertas relacionadas a un ticket."
      ],
      [
        "ZTNA",
        "Arquitectura de red Zero Trust: acceso por usuario, dispositivo y aplicación tras verificación."
      ],
      [
        "SASE",
        "Secure access service edge: red + seguridad (SWG, CASB, ZTNA) entregadas desde la nube."
      ],
      [
        "Conceptos de registro",
        "Ingesta, configuración, integridad y seguridad, sincronización horaria (NTP), retención."
      ],
      [
        "PAM / gestión de secretos",
        "Guardar y rotar credenciales privilegiadas; mantener claves API y secretos fuera del código."
      ],
      [
        "OT / ICS / SCADA",
        "Tecnología operativa: disponibilidad primero; parcheo y escaneo siguen restricciones de producción."
      ]
    ],
    "examples": [
      {
        "code": "Alerta: 25 inicios fallidos para svc_backup desde 10.4.2.88, luego 1 éxito\n1. ¿Es real?           El origen es una estación; svc_backup solo inicia desde BKP01\n2. ¿Qué está afectado? Cuenta de dominio con derechos de copia (alto valor)\n3. ¿Se está propagando? El mismo origen tocó 3 servidores en 10 min\n4. ¿Gravedad/prioridad? Compromiso de credenciales en cuenta privilegiada -> P1\n5. ¿Escalar?           Sí: nivel 2 + desactivar la cuenta según el runbook",
        "explanation": "Un guion de clasificación coherente convierte una cola ruidosa en decisiones; el valor del activo y la propagación fijan la prioridad, no la gravedad predeterminada de la alerta.",
        "title": "Clasificar una alerta en cinco preguntas"
      }
    ],
    "further_reading": [
      {
        "title": "CompTIA Cybersecurity Analyst (CySA+)",
        "url": "https://www.comptia.org/certifications/cybersecurity-analyst"
      },
      {
        "title": "Marco de Ciberseguridad del NIST",
        "url": "https://www.nist.gov/cyberframework"
      },
      {
        "title": "NIST SP 800-61 Rev. 3 — Respuesta a incidentes",
        "url": "https://csrc.nist.gov/pubs/sp/800/61/r3/final"
      }
    ],
    "learn": [
      {
        "body": [
          "Un SOC suele estructurarse en niveles porque no toda alerta merece la misma profundidad de atención. Los analistas de nivel 1 son la primera línea: supervisan la cola de alertas, hacen la clasificación inicial, enriquecen los tickets con contexto y escalan cualquier cosa que parezca genuinamente maliciosa. Su trabajo es filtrar: separar la señal del ruido en volumen, y hacerlo con coherencia.",
          "Los analistas de nivel 2 toman los casos escalados y hacen la investigación profunda: correlacionar registros entre fuentes, extraer capturas de paquetes, examinar telemetría de endpoints y determinar el alcance. El nivel 3 es donde viven la caza de amenazas y el trabajo proactivo —búsqueda basada en hipótesis de amenazas que evadieron la automatización— junto al apoyo a la respuesta a incidentes y la ingeniería de detección. La ruta de escalación va del nivel 1 al nivel 2 al nivel 3 a la dirección, y está definida en el plan de respuesta a incidentes para que nadie improvise la cadena de mando durante una crisis.",
          "Lo que hace funcionar la clasificación es la priorización, y la priorización requiere contexto. Una alerta nunca es solo una alerta: es un evento sobre un activo, con una gravedad adjunta, enriquecido por inteligencia de amenazas. La gravedad es el impacto técnico del evento; la prioridad es el orden de respuesta, que incorpora el contexto de negocio. Una alerta crítica en un controlador de dominio supera a la misma alerta en un servidor de impresión, porque la criticidad del activo cambia lo que significa el evento. Los analistas que clasifican sin contexto del activo están adivinando."
        ],
        "heading": "Cómo se organiza el SOC"
      },
      {
        "body": [
          "La precisión empieza por el vocabulario. Un evento es cualquier ocurrencia observable: un inicio de sesión, una conexión bloqueada, una coincidencia de hash de archivo. Un incidente es un evento confirmado como violación de política o de seguridad. Solo los incidentes activan el proceso formal de respuesta a incidentes; todo lo demás es clasificación, investigación o ajuste. Confundirlos desperdicia recursos de respuesta o priva de ellos a los incidentes reales.",
          "Cada alerta también lleva una clasificación. Un verdadero positivo es una alerta por un evento malicioso real. Un falso positivo señala actividad benigna: molesto, pero el costo es tiempo de analista. Un falso negativo es el peligroso: un ataque real que no produjo ninguna alerta. La fatiga de alertas —la desensibilización que viene de ahogarse en falsos positivos— es cómo se pierden los verdaderos positivos. El ajuste, la correlación y la automatización son las curas, no pedir a los analistas que simplemente se esfuercen más.",
          "Los runbooks y playbooks mantienen coherente la clasificación. Un runbook es un procedimiento documentado paso a paso para un tipo de alerta específico: revisa este registro, busca ese hash, escala si X. Un playbook es más amplio: un plan de respuesta condicional que enlaza varios runbooks, herramientas y decisiones. Los runbooks hacen coherente al nivel 1; los playbooks hacen repetibles las respuestas complejas. Y el enriquecimiento —añadir automáticamente propietario del activo, inteligencia de amenazas y alertas relacionadas a un ticket— es lo que permite a un analista de nivel 1 tomar una buena decisión en dos minutos en lugar de veinte."
        ],
        "heading": "Alertas, eventos y la anatomía de la clasificación"
      },
      {
        "body": [
          "El SIEM —gestión de información y eventos de seguridad— es el sistema nervioso del SOC. Recoge registros de firewalls, IDS/IPS, EDR, servidores, sistemas de identidad y pistas de auditoría en la nube, los normaliza en un esquema común para que los registros de distintos proveedores puedan buscarse y compararse juntos, y los correlaciona: enlaza eventos relacionados entre fuentes en un solo incidente para que un ataque produzca un caso en lugar de cincuenta alertas.",
          "La normalización merece énfasis porque es invisible cuando funciona. Un firewall llama a una dirección de origen src_ip, un agente de endpoint la llama srcAddr, y sin normalización el analista no puede preguntar «muéstrame todo lo que tocó esta IP» en ambos. Los analizadores extraen campos de los registros brutos al esquema del SIEM, y la calidad de esos analizadores determina en silencio la calidad de cada detección construida encima.",
          "Conoce lo que el SIEM no hace. No bloquea tráfico en línea: ese es el trabajo del IPS, y los bloqueos del IPS se convierten en eventos por verificar, no en verdad confiable. No reemplaza a los agentes de endpoint. Proporciona visibilidad central, y su valor está enteramente aguas abajo de la calidad de los registros, la cobertura y el ajuste. Un SIEM con mala telemetría es una fábrica de alertas muy cara."
        ],
        "heading": "El SIEM en el centro"
      },
      {
        "body": [
          "El registro empieza antes del SIEM: la ingesta debe capturar los eventos correctos, la configuración decide qué se registra y con qué detalle, la integridad y la seguridad protegen los registros contra manipulación —hashing, acceso restringido, reenvío a un almacén separado—, la sincronización horaria (NTP) mantiene las marcas de tiempo comparables entre fuentes y la retención fija cuánto tiempo los registros siguen siendo buscables, que es la ventana de revisión forense. Una alerta con el reloj mal es evidencia que no puedes usar.",
          "El acceso ha superado el perímetro. La arquitectura de red Zero Trust (ZTNA) concede acceso por usuario, dispositivo y aplicación tras verificación, en lugar de confiar en cualquier cosa dentro de la red. El secure access service edge (SASE) combina funciones de red y seguridad —puerta de enlace web segura, agente de seguridad de acceso a la nube, ZTNA— entregadas desde la nube, para que un trabajador remoto obtenga los mismos controles que uno en la oficina. La nube híbrida divide cargas entre local y nube, y el SOC debe ver ambos lados con la misma telemetría.",
          "En el host, el endurecimiento elimina lo que no hace falta, la estructura de archivos define dónde viven la configuración y los registros, y un puñado de archivos críticos —/etc/passwd, /etc/shadow, la base de datos SAM, los almacenes de tareas programadas— son lo primero que ataca un intruso y lo primero que revisa un analista. Los procesos del sistema revelan compromiso cuando se comportan anormalmente. La identidad es el otro plano de control: la autenticación prueba quién eres, la autorización decide qué puedes hacer, la gestión de acceso privilegiado (PAM) guarda y rota credenciales de administrador, y la gestión de secretos mantiene claves API y contraseñas fuera del código y la configuración.",
          "El cifrado protege los datos en reposo y en tránsito; los conceptos de protección de datos —clasificación, manejo y prevención de pérdidas— deciden qué recibe los controles más fuertes. La infraestructura debajo es cada vez más nativa de la nube, virtualizada o en contenedores, y se alcanza por API que son en sí mismas una superficie de ataque por supervisar. La gestión de dispositivos cubre flotas móviles y de endpoints: un dispositivo no gestionado es un riesgo no gestionado.",
          "Por último, la tecnología operativa (OT) —sistemas de control industrial (ICS) y supervisión y adquisición de datos (SCADA)— hace funcionar fábricas, servicios públicos y tuberías, y sigue reglas distintas: la disponibilidad supera a la confidencialidad, las ventanas de parcheo se miden en paradas planificadas y un escaneo rutinario en TI puede detener una línea de producción. El trabajo del analista es supervisar la OT con la misma disciplina, usando el mismo registro y detección, sin tratarla como otra red de oficina."
        ],
        "heading": "Conceptos de arquitectura de seguridad (1.1)"
      },
      {
        "body": [
          "Tres métricas dominan los informes del SOC. El tiempo medio de detección (MTTD) es el tiempo medio desde el compromiso hasta la detección: un MTTD menor limita cuánto opera un atacante sin ser visto. El tiempo medio de respuesta (MTTR) es el tiempo medio desde la detección hasta la contención o remediación: la velocidad con que el SOC convierte conocimiento en acción. El tiempo de permanencia es cuánto permanece un atacante sin detectar en el entorno, y los promedios del sector se miden en días a semanas, razón por la que existe la caza de amenazas.",
          "Las líneas base hacen significativas estas métricas. Una línea base es un perfil de comportamiento normal —horarios de inicio normales, volúmenes de tráfico normales, árboles de procesos normales— y las desviaciones de ella activan la investigación. Sin línea base, cada anomalía es cara o cruz; con una, el analista puede decir cómo se ve lo «anormal» en este entorno específico.",
          "Por último, la supervisión continua es la postura permanente del SOC: recogida y análisis continuos de telemetría de seguridad, no una auditoría anual ni una revisión trimestral. Marcos como NIST CSF la esperan, y todo el sentido de la estructura por niveles, los runbooks y el SIEM es hacer sostenible la supervisión continua: bastante precisa para confiar, bastante automatizada para escalar y bastante medida para mejorar."
        ],
        "heading": "Medir el SOC"
      }
    ],
    "overview": [
      "Un centro de operaciones de seguridad (SOC) es donde la detección se convierte en acción. Cada alerta que produce un firewall, un agente de endpoint o un sistema de identidad llega al SOC, y los analistas deciden —normalmente en minutos— si es ruido, una mala configuración o la primera señal de un intruso. La diferencia entre un evento contenido y una brecha a menudo se decide en esa cola de clasificación.",
      "Esta lección cubre cómo se organiza el SOC, cómo se clasifican y escalan las alertas, qué hace realmente un SIEM con toda esa telemetría y las métricas —MTTD, MTTR, tiempo de permanencia— con las que se mide la eficacia de un SOC."
    ]
  },
  "cysa-vuln-basics": {
    "cheatSheet": [
      [
        "Escaneo de vulnerabilidades",
        "Descubrimiento automatizado de debilidades conocidas en sistemas."
      ],
      [
        "Con credenciales frente a sin credenciales",
        "Los escaneos con credenciales se autentican y ven niveles de parche y configuraciones; los sin credenciales solo ven debilidades expuestas en red. Ejecuta ambos."
      ],
      [
        "Escaneo basado en agente",
        "Un agente ligero en el host informa de vulnerabilidades continuamente; cubre sistemas fuera de línea y efímeros."
      ],
      [
        "CVSS",
        "Estándar abierto que puntúa gravedad 0,0–10,0; grupos de métricas base, temporales y ambientales. 9,0–10,0 es crítico."
      ],
      [
        "CVE",
        "Identificador público único para una vulnerabilidad conocida, con formato CVE-AAAA-NNNNN."
      ],
      [
        "NVD",
        "Base de datos del NIST que enriquece los CVE con puntuaciones CVSS y referencias."
      ],
      [
        "Remediación frente a mitigación frente a aceptación",
        "Corregir la causa raíz / reducir exposición sin corregir / aceptar formalmente el riesgo con aprobación y expiración."
      ],
      [
        "Control compensatorio",
        "Segmentación, firmas IPS o supervisión que hacen sobrevivible un fallo imposible de parchear."
      ],
      [
        "Evaluación de vulnerabilidades frente a prueba de penetración",
        "La evaluación encuentra e informa; la prueba de penetración explota para probar impacto."
      ],
      [
        "CIS Benchmarks",
        "Guía de configuración segura basada en consenso usada para escaneo de cumplimiento."
      ],
      [
        "Inventario de activos",
        "No puedes escanear lo que no sabes que existe."
      ],
      [
        "Escaneo interno frente a externo",
        "Vista interior (tras compromiso) frente a vista del atacante desde fuera."
      ],
      [
        "Escaneo pasivo frente a activo",
        "Escuchar sin sondear frente a enviar tráfico para respuestas más completas."
      ],
      [
        "Escaneo de línea base",
        "Revisar la configuración contra PCI DSS, CIS Benchmarks o ISO 27000."
      ],
      [
        "Nmap / Masscan / Angry IP Scanner",
        "Herramientas de escaneo y mapeo de red."
      ],
      [
        "Burp Suite / ZAP / Nikto",
        "Escáneres de aplicaciones web."
      ],
      [
        "Nessus / Nuclei / OpenVAS",
        "Escáneres de vulnerabilidades."
      ],
      [
        "ScoutSuite / Prowler / Trivy / Checkov",
        "Herramientas de evaluación de infraestructura en la nube."
      ],
      [
        "Atomic Red Team / Caldera",
        "Simulación de ataque por brecha: ejecutar técnicas de adversario para probar detecciones."
      ]
    ],
    "examples": [
      {
        "code": "Host 10.0.5.20 (Ubuntu 22.04)\nSin credenciales:  22/tcp OpenSSH 8.9p1 (banner)  -> 3 CVE «posibles»\nCon credenciales:  openssh-server 1:8.9p1-3ubuntu0.10 (dpkg)\n                   -> 0 CVE; el proveedor retroportó las correcciones",
        "explanation": "Las comprobaciones de banner adivinan desde cadenas de versión y pierden los retroportes de distribución; el escaneo autenticado lee la base de datos de paquetes y elimina los falsos positivos.",
        "title": "Comparar escaneos con y sin credenciales"
      }
    ],
    "further_reading": [
      {
        "title": "Base de Datos Nacional de Vulnerabilidades",
        "url": "https://nvd.nist.gov/"
      },
      {
        "title": "Programa CVE",
        "url": "https://www.cve.org/"
      },
      {
        "title": "FIRST — CVSS",
        "url": "https://www.first.org/cvss/"
      }
    ],
    "learn": [
      {
        "body": [
          "Un escáner de vulnerabilidades sondea sistemas y compara lo que encuentra con una base de datos de debilidades conocidas: parches faltantes, malas configuraciones, credenciales débiles, servicios expuestos. Es descubrimiento automatizado, y su valor es la cobertura: revisa cada activo en alcance, de la misma manera, cada vez, sin cansarse ni saltarse los servidores aburridos.",
          "Los escaneos con credenciales se autentican en el objetivo con las credenciales proporcionadas y ven lo que el escáner nunca podría observar desde fuera: niveles de parche instalados, ajustes del registro, política de seguridad local, correcciones urgentes faltantes. Los escaneos sin credenciales solo ven lo expuesto por la red. Ninguno basta solo —los autenticados encuentran los parches faltantes, los no autenticados confirman qué puede alcanzar realmente un atacante—, así que los programas maduros ejecutan ambos.",
          "El escaneo basado en agente añade una tercera opción: un agente ligero en el host que informa continuamente de vulnerabilidades sin un escaneo de red programado. Los agentes resuelven los puntos ciegos del escaneo periódico —portátiles dormidos durante la ventana de escaneo, instancias en la nube que viven horas— y recogen continuamente en lugar de según un horario. El compromiso es el despliegue y mantenimiento de la propia flota de agentes.",
          "El alcance del escaneo es una decisión formal, no una ocurrencia tardía: el conjunto definido de activos incluidos en un escaneo. Escanear fuera de alcance puede violar contratos, normativas o el sentido común, y el escaneo suele programarse fuera de horario porque un escaneo agresivo puede degradar el rendimiento o tumbar sistemas heredados frágiles. Un escaneo que tumba producción no es un escaneo exitoso."
        ],
        "heading": "Cómo funciona el escaneo de vulnerabilidades"
      },
      {
        "body": [
          "Cada hallazgo necesita un lenguaje común para «qué tan malo es esto». CVSS —el Sistema Común de Puntuación de Vulnerabilidades— es el estándar abierto para puntuar la gravedad de vulnerabilidades de 0,0 a 10,0. Tiene tres grupos de métricas: las métricas base describen las propiedades intrínsecas del fallo (vector de ataque, complejidad, privilegios requeridos, impacto), las métricas temporales ajustan factores que cambian con el tiempo (madurez del código de explotación, nivel de remediación) y las métricas ambientales ajustan tu despliegue específico. Una puntuación de 9,0 a 10,0 es crítica; 7,0 a 8,9 es alta.",
          "Conoce los límites de CVSS, porque el examen los evalúa. CVSS mide gravedad —qué tan mala es la vulnerabilidad en abstracto—, no probabilidad de explotación en tu entorno. Un 9,8 en un sistema aislado sin código de explotación en circulación puede importar menos que un 7,5 con explotación activa. La puntuación guía la atención; no reemplaza el juicio.",
          "CVE y la NVD son la capa de identificación bajo la puntuación. Un CVE es un identificador público único para una vulnerabilidad conocida, con formato CVE-AAAA-NNNNN, para que todo el sector pueda referirse al mismo fallo sin ambigüedad. La NVD —la Base de Datos Nacional de Vulnerabilidades del NIST— es la principal fuente estadounidense que enriquece cada CVE con puntuaciones CVSS, referencias y productos afectados. Cuando un escáner informa de un hallazgo, en última instancia apunta a una entrada CVE en la NVD."
        ],
        "heading": "CVSS, CVE y la NVD"
      },
      {
        "body": [
          "Cada hallazgo confirmado termina en una de tres disposiciones, y confundirlas es un fallo operativo y de auditoría. La remediación corrige la causa raíz —normalmente parcheando o reconfigurando— para que la vulnerabilidad ya no exista. La mitigación reduce la exposición sin corregir del todo el fallo: una firma IPS, segmentación de red, desactivar una función vulnerable. Una excepción, o aceptación del riesgo, es la aceptación formal documentada de la vulnerabilidad sin corregirla, aprobada por un propietario del riesgo con fecha de expiración.",
          "La mitigación se prefiere cuando no existe parche: un zero-day, un sistema heredado que el proveedor ya no respalda o un cambio que no puede hacerse en un periodo de negocio crítico. La herramienta elegida es el control compensatorio: segmentación que aísla el servidor imposible de parchear, una firma IPS que bloquea la explotación, supervisión reforzada que detectaría su uso. Los controles compensatorios no hacen desaparecer el hallazgo; lo hacen sobrevivible hasta que la remediación sea posible.",
          "Las excepciones necesitan un flujo de trabajo, o se vuelven permanentes. Un proceso de excepción sólido exige una solicitud, una evaluación de riesgo, la aprobación de un propietario y una fecha de expiración que fuerce la reevaluación. El riesgo de las excepciones indefinidas es la acumulación silenciosa: cada riesgo aceptado es pequeño, pero la cartera crece hasta convertirse en la ruta de ataque. La aceptación del riesgo es una decisión con vida útil."
        ],
        "heading": "Remediación, mitigación y aceptación"
      },
      {
        "body": [
          "Una evaluación de vulnerabilidades encuentra e informa debilidades; una prueba de penetración intenta explotarlas para probar impacto. La evaluación responde «qué está mal», la prueba de penetración responde «qué puede hacer realmente un atacante con ello». Las evaluaciones son más amplias y seguras de ejecutar con regularidad; las pruebas de penetración son más profundas y normalmente puntuales. Los programas necesitan ambas, con cadencias distintas.",
          "El escaneo de cumplimiento de configuración revisa sistemas contra líneas base seguras en lugar de CVE conocidos, preguntando «¿está este sistema configurado como decidimos que debía estar?». Los CIS Benchmarks son la referencia estándar aquí: guía de configuración segura basada en consenso para plataformas y aplicaciones, construida por profesionales y disponible gratuitamente. Un sistema puede estar totalmente parcheado y seguir siendo inseguro porque su configuración se desvió de la línea base.",
          "Esa deriva merece nombrarse explícitamente. La deriva de configuración es que los sistemas divergen gradualmente de sus líneas base seguras con el tiempo: la regla de firewall añadida para un proyecto y nunca retirada, el servicio reactivado por una actualización. El escaneo continuo de cumplimiento existe porque la deriva es constante, y la gestión de vulnerabilidades que solo sigue CVE pierde las malas configuraciones que los atacantes realmente explotan. Y el encadenamiento de vulnerabilidades es por qué incluso los hallazgos de baja gravedad importan: los atacantes combinan varios fallos menores en una ruta de explotación seria, así que el «bajo» que aplazaste puede ser el trampolín al «crítico» que temías."
        ],
        "heading": "El escaneo en contexto"
      },
      {
        "body": [
          "El escaneo empieza con el inventario de activos: no puedes escanear lo que no sabes que existe, y los activos no gestionados son los que los atacantes encuentran primero. La planificación luego sopesa la programación (cuándo se ejecutan los escaneos), las operaciones (qué funciones de negocio se ven afectadas), el rendimiento (el tráfico de escaneo puede saturar enlaces), los niveles de sensibilidad (con qué agresividad sondear), la segmentación (qué zonas de red están en alcance) y los requisitos regulatorios (los escaneos PCI DSS tienen sus propias reglas).",
          "Los tipos de escaneo se eligen según la pregunta. Los escaneos internos se ejecutan desde dentro de la red y ven lo que vería un host comprometido; los externos se ejecutan desde fuera y ven la vista del atacante. Los escaneos basados en agente informan continuamente desde el host; los sin agente sondean por la red. Los escaneos con credenciales se autentican y ven niveles de parche; los sin credenciales solo ven lo expuesto. Los escaneos pasivos escuchan sin enviar sondas —seguros para sistemas frágiles— mientras que los activos envían tráfico y obtienen respuestas más completas. Los escaneos de descubrimiento y mapeo enumeran hosts y servicios; la huella de dispositivo identifica sistemas operativos y versiones; el escaneo de línea base de seguridad revisa la configuración contra un estándar: PCI DSS, CIS Benchmarks o la serie ISO 27000.",
          "Las herramientas mismas caen en familias. Escaneo y mapeo de red: Angry IP Scanner y Masscan para descubrimiento rápido de hosts y puertos. Herramientas multipropósito: Nmap para sondear, el Metasploit Framework para validar explotabilidad, Maltego para análisis de enlaces, Recon-ng para reconocimiento basado en OSINT. Escáneres de aplicaciones web: Burp Suite, Zed Attack Proxy (ZAP) y Nikto para encontrar fallos en aplicaciones web. Escáneres de vulnerabilidades: Nessus, Nuclei y OpenVAS para la caza sistemática de CVE. Evaluación de infraestructura en la nube: ScoutSuite, Prowler, Trivy y Checkov para malas configuraciones en cuentas en la nube e infraestructura como código. Simulación de ataque por brecha (BAS): Atomic Red Team y Caldera para ejecutar con seguridad técnicas reales de adversario contra tus propias defensas y probar si las detecciones se activan."
        ],
        "heading": "Métodos de escaneo y herramientas de evaluación (2.1 / 2.2)"
      }
    ],
    "overview": [
      "No puedes defender lo que no has inventariado, y no puedes corregir lo que no has encontrado. El escaneo de vulnerabilidades es el descubrimiento automatizado y sistemático de debilidades conocidas en los sistemas: la linterna que convierte una superficie de ataque desconocida en una lista priorizada de problemas.",
      "Esta lección cubre cómo funcionan los escaneos, cómo se puntúan y nombran los hallazgos mediante CVSS y CVE, y la decisión fundamental que impone cada hallazgo: remediarlo, mitigarlo o aceptar formalmente el riesgo."
    ]
  },
  "cysa-siem-soar": {
    "cheatSheet": [
      [
        "Correlación",
        "Enlazar eventos relacionados entre fuentes en un solo incidente."
      ],
      [
        "Regla de correlación",
        "Lógica que dispara una alerta cuando ocurre un patrón definido de eventos."
      ],
      [
        "Caso de uso SIEM",
        "Un escenario de detección definido mapeado a una amenaza específica."
      ],
      [
        "Ajuste",
        "Ajustar umbrales, añadir listas de permitidos y exigir condiciones para reducir falsos positivos."
      ],
      [
        "SOAR",
        "Orquestación, automatización y respuesta de seguridad: playbooks automatizados que actúan sobre alertas."
      ],
      [
        "Activador de playbook",
        "La condición de alerta que inicia una secuencia de acciones automatizadas."
      ],
      [
        "Riesgo de automatización",
        "La contención totalmente automatizada puede perturbar el negocio legítimo; condiciona por confianza y reversibilidad."
      ],
      [
        "IOC frente a IOA",
        "Un IOC es un artefacto de compromiso (hash, IP); un IOA describe comportamiento de ataque. Los IOA son más duraderos."
      ],
      [
        "STIX / TAXII",
        "STIX es el formato de inteligencia de amenazas; TAXII es el protocolo para intercambiarla."
      ],
      [
        "UEBA",
        "Establece la línea base del comportamiento normal de usuarios y entidades para señalar anomalías."
      ],
      [
        "Wireshark / tcpdump",
        "Captura y análisis de paquetes; Zeek registra conexiones/DNS/archivos, Snort y Suricata son IDS de firmas."
      ],
      [
        "CyberChef",
        "Decodificación y análisis en el navegador de cargas útiles codificadas."
      ],
      [
        "OTX / MISP / OpenCTI",
        "Plataformas de inteligencia de amenazas que agregan indicadores y contexto."
      ],
      [
        "EDR / XDR / MDM",
        "Detección y respuesta en endpoints; XDR la extiende entre telemetrías; MDM cubre dispositivos móviles."
      ],
      [
        "WHOIS / AbuseIPDB / GEO-IP",
        "Propiedad de dominio, abuso informado y geolocalización IP: comprobaciones de reputación."
      ],
      [
        "Strings / VirusTotal / YARA",
        "Análisis de archivos: extraer texto, comprobar hashes contra motores, comparar patrones."
      ],
      [
        "Joe Sandbox / Cuckoo Sandbox",
        "Detonar archivos sospechosos en aislamiento y registrar comportamiento."
      ],
      [
        "EVTX / JSON / YAML",
        "Registros de eventos de Windows, datos API/registros, configuración: los formatos que leen los analistas."
      ],
      [
        "Riesgos de IA",
        "Alucinaciones, exposición de datos, envenenamiento de modelo, indicaciones maliciosas (inyección de indicaciones)."
      ],
      [
        "Gobernanza de IA",
        "El cumplimiento legal/regulatorio y las políticas de uso de IA limitan qué puede ir a un modelo."
      ],
      [
        "API / webhooks / complementos",
        "Cómo SOAR integra SIEM, firewall, EDR y tickets."
      ]
    ],
    "examples": [
      {
        "code": "title: Fuerza bruta y luego éxito desde un origen\nlogsource: { product: windows, service: security }\ndetection:\n  fail:    { EventID: 4625 }\n  success: { EventID: 4624 }\n  condition: fail | count(TargetUserName) by IpAddress > 10 and success\ntimeframe: 10m\nlevel: high",
        "explanation": "Ningún evento solo es interesante; la secuencia desde una IP en diez minutos sí. Escribir reglas en Sigma te permite convertir la misma lógica a Splunk, Sentinel o Elastic.",
        "title": "Una regla de correlación (Sigma)"
      }
    ],
    "further_reading": [
      {
        "title": "Tutorial de búsqueda de Splunk",
        "url": "https://docs.splunk.com/Documentation/Splunk/latest/SearchTutorial/Aboutthesearchapp"
      },
      {
        "title": "Información general de Microsoft Sentinel",
        "url": "https://learn.microsoft.com/en-us/azure/sentinel/overview"
      },
      {
        "title": "Elastic Security — Motor de detección",
        "url": "https://www.elastic.co/guide/en/security/current/detection-engine-overview.html"
      }
    ],
    "learn": [
      {
        "body": [
          "La correlación de eventos es la propuesta de valor central del SIEM: enlazar eventos relacionados entre fuentes en un solo incidente. Cinco inicios fallidos en la VPN, un inicio exitoso desde un país nuevo y una alerta de viaje imposible para el mismo usuario son tres eventos y una historia. Sin correlación, el analista trabaja tres tickets; con ella, trabaja un caso con narrativa.",
          "Una regla de correlación es la lógica que dispara una alerta cuando ocurre un patrón definido de eventos: una secuencia, un umbral, una combinación entre fuentes. Un caso de uso SIEM es el escenario de detección definido tras la regla, mapeado a una amenaza específica: viaje imposible, fuerza bruta seguida de éxito, patrones de devolución de llamada de malware. Los buenos programas escriben primero los casos de uso y después las reglas, porque una regla sin modelo de amenaza es solo una adivinanza con sintaxis.",
          "La agregación se sienta junto a la correlación en la caja de herramientas de reducción de ruido: combinar eventos similares en uno para reducir el volumen de alertas. Diez mil denegaciones idénticas de firewall se convierten en un evento agregado con un conteo. La agregación no detecta nada nuevo: hace manejable lo detectable. Y una lista de vigilancia es la lente personalizada del analista: una lista de entidades como IP, usuarios o dominios sobre los que el SIEM alerta cada vez que aparecen, útil para seguir personas de interés, activos críticos o infraestructura de actores de amenaza."
        ],
        "heading": "Correlación: convertir eventos en incidentes"
      },
      {
        "body": [
          "Ninguna regla de correlación sobrevive al primer contacto con un entorno real. El ajuste es cómo una detección ruidosa se vuelve útil: ajustar umbrales para que el comportamiento normal deje de disparar, añadir listas de permitidos para entidades conocidas buenas y exigir condiciones adicionales antes de que una alerta se active. Una regla que se dispara cien veces al día con un verdadero positivo no es una detección: está entrenando a los analistas para ignorarla.",
          "El ajuste es continuo porque los entornos cambian. Nuevas aplicaciones, nuevos usuarios, nueva infraestructura desplazan la línea base, y cada cambio puede volver ruidosa una regla ajustada, o peor, cegar una regla que funcionaba. La disciplina es revisar regularmente el rendimiento de detección: tasa de verdaderos positivos por regla, tendencias de volumen de alertas y brechas de cobertura frente a las amenazas que realmente enfrentas.",
          "Conoce los modos de fallo. Una regla sobreajustada suprime ataques reales: los falsos negativos que nadie nota hasta el incidente. Una regla infraajustada ahoga a los analistas: fatiga de alertas que deja pasar verdaderos positivos. El ajuste es el intercambio entre ambos, y nunca termina, solo se mantiene."
        ],
        "heading": "Ajuste: el trabajo interminable"
      },
      {
        "body": [
          "SOAR —orquestación, automatización y respuesta de seguridad— es lo que ocurre cuando los playbooks se vuelven ejecutables. Donde un SIEM detecta, SOAR actúa: ejecuta playbooks automatizados que enriquecen tickets, crean casos, bloquean IP, desactivan cuentas y aíslan endpoints en respuesta a alertas. El activador es la condición de alerta que inicia una secuencia de acciones automatizadas; el playbook es el flujo de trabajo mismo.",
          "Los objetivos realistas de automatización son las partes repetitivas y de bajo juicio de la clasificación: el enriquecimiento (traer automáticamente propietario del activo, inteligencia de amenazas y alertas relacionadas al ticket), la creación de tickets y la contención reversible como bloquear una IP conocida maliciosa. Son las tareas que consumen horas de analista sin requerir juicio de analista, y automatizarlas es cómo un SOC escala sin contratar linealmente.",
          "El riesgo principal de la respuesta totalmente automatizada es equivocarse a velocidad de máquina. La contención automatizada puede perturbar el negocio legítimo: aislar el portátil del CEO durante una reunión de la junta por un falso positivo es un evento de carrera. Los programas maduros condicionan la automatización a la confianza: totalmente automática para acciones de alta confianza y reversibles; aprobación humana para las destructivas o que impactan el negocio. La automatización debe multiplicar el juicio del analista, no reemplazarlo.",
          "La integración es lo que hace real a SOAR: las API conectan el SIEM con el firewall, el EDR y el sistema de tickets; los webhooks empujan eventos entre herramientas en tiempo real; los complementos extienden la plataforma a nuevos productos. Estandarizar procesos —playbooks y runbooks documentados, coordinación clara de equipo— y racionalizar operaciones mediante automatización, enriquecimiento de datos, ajuste de reglas y alertas y paneles es cómo un SOC se vuelve más rápido sin volverse más grande."
        ],
        "heading": "SOAR: automatización con juicio"
      },
      {
        "body": [
          "La integración de fuentes de inteligencia de amenazas da automáticamente a cada alerta su contexto: el SIEM compara indicadores observados —IP, dominios, hashes— contra fuentes de artefactos conocidos maliciosos y adjunta los resultados a la alerta. Una alerta de «la estación habló con 203.0.113.44» se convierte en «la estación habló con un servidor C2 de ransomware conocido», y la primera decisión del analista está medio tomada.",
          "Dos vocabularios importan aquí. Un IOC —indicador de compromiso— es un artefacto de compromiso como un hash, una IP o un dominio; es evidencia de que algo ya ocurrió. Un IOA —indicador de ataque— describe comportamiento en curso, como un patrón de proceso sospechoso. Los IOC son específicos y expiran rápido cuando los atacantes rotan infraestructura; los IOA describen comportamiento y siguen siendo relevantes más tiempo. Las detecciones construidas sobre IOA son más duraderas que las construidas sobre IOC.",
          "STIX y TAXII son los estándares que permiten que esta inteligencia se mueva entre organizaciones y herramientas: STIX es el formato para expresar inteligencia de amenazas, TAXII es el protocolo para intercambiarla. Juntos son cómo una fuente de un proveedor, una agencia gubernamental o un grupo de intercambio sectorial llega a tu SIEM en forma legible por máquina. Y UEBA —análisis de comportamiento de usuarios y entidades— extiende la misma idea al comportamiento: establecer la línea base de la actividad normal de usuarios y dispositivos para señalar anomalías, que es cómo atrapas al insider y la cuenta comprometida que ninguna firma reconocería."
        ],
        "heading": "Inteligencia de amenazas en el pipeline"
      },
      {
        "body": [
          "El análisis de paquetes es la primera parada cuando la red cuenta la historia: Wireshark y tcpdump capturan y diseccionan tráfico, mientras Snort, Suricata y Zeek lo vigilan continuamente: Snort y Suricata como detección de intrusiones basada en firmas, Zeek como monitor de seguridad de red que registra conexiones, DNS y archivos en forma estructurada. Cuando una carga útil parece codificada, CyberChef la decodifica y analiza en el navegador sin tocar la red de producción.",
          "El análisis de registros es el trabajo del SIEM, alimentado por plataformas de inteligencia de amenazas —AlienVault OTX (Open Threat Exchange), MISP (Malware Information Sharing Platform) y OpenCTI (Open Cyber Threat Intelligence)— que agregan indicadores y contexto de la comunidad. La seguridad de endpoints es EDR y su extensión XDR, que correlacionan telemetría de endpoint, red e identidad; la gestión de dispositivos móviles (MDM) cubre teléfonos y tabletas. Las comprobaciones de reputación empiezan con WHOIS para propiedad de dominio, AbuseIPDB para abuso informado y GEO-IP para dónde dice estar una dirección.",
          "El análisis de archivos responde «¿es malicioso este binario?»: el comando strings extrae texto legible, VirusTotal comprueba un hash contra docenas de motores y las reglas YARA comparan patrones en archivos y memoria. Cuando un archivo o URL debe ejecutarse para entenderse, el sandboxing —Joe Sandbox, Cuckoo Sandbox— lo detona en aislamiento y registra lo que hace. El reconocimiento de patrones lo une todo: las expresiones regulares extraen indicadores de los registros, y leer un comando sospechoso —un one-liner de PowerShell en base64, un curl a un sitio de pegado en bruto— es una habilidad en sí misma. El análisis de correo tiene su propia herramienta en MXToolbox, que comprueba DNS, listas negras y configuración del servidor de correo. El análisis de comportamiento de usuarios y entidades (UEBA), en forma abierta OpenUBA, establece la línea base del comportamiento normal de usuarios y dispositivos para señalar las anomalías que las firmas pierden.",
          "Los datos mismos vienen en formatos que el analista debe leer: JSON y XML para API y registros, YAML para configuración y EVTX —el formato de registro de eventos de Windows— para evidencia del host. Y cuando las herramientas se acaban, los scripts llenan el hueco: Python para análisis de registros y automatización de API, PowerShell para investigación en Windows, script de shell para Linux."
        ],
        "heading": "La caja de herramientas del analista (1.3)"
      },
      {
        "body": [
          "La IA ha entrado al SOC como herramienta y como riesgo. Del lado de la herramienta, los analistas la usan para comparar artefactos —¿se parece este binario a una muestra conocida?—, para analizar archivos de registro en un volumen que ningún humano puede leer, para redactar documentos e informes, para investigar incidentes correlacionando eventos entre fuentes y para impulsar automatización y orquestación en playbooks SOAR.",
          "Los riesgos son específicos y evaluables. Las alucinaciones son salidas seguras, plausibles y erróneas: una IA que inventa un indicador o una línea de registro que nunca existió. La exposición de datos ocurre cuando registros sensibles o detalles de incidentes se pegan en un modelo cuyo operador los retiene. El envenenamiento de modelo corrompe los datos de entrenamiento para que el modelo clasifique mal a demanda. Las indicaciones maliciosas —inyección de indicaciones— engañan al modelo para que ignore sus instrucciones, por ejemplo mediante texto oculto en un archivo de registro o un ticket que se le pide resumir.",
          "La gobernanza es la respuesta: el cumplimiento legal o regulatorio limita qué datos pueden enviarse a un modelo, y las políticas de uso de IA definen qué herramientas están aprobadas, qué puede pegarse en ellas y cuándo un humano debe verificar la salida. La regla para el analista es la misma que para cualquier automatización: la IA acelera el juicio, no lo reemplaza: cada hallazgo asistido por IA se verifica contra la evidencia bruta antes de convertirse en decisión."
        ],
        "heading": "IA en operaciones de seguridad (1.6)"
      }
    ],
    "overview": [
      "Un SIEM que dispara diez mil alertas al día no es una capacidad de detección: es un generador de ruido. La diferencia entre un SIEM que funciona y uno que los analistas ignoran es la correlación, la lógica que convierte eventos dispersos en incidentes coherentes, y el ajuste, la disciplina que mantiene honesta esa lógica.",
      "Esta lección cubre correlación y ajuste, la automatización SOAR que los extiende y la inteligencia de amenazas que da a cada alerta su contexto, desde IOC e IOA hasta STIX y TAXII."
    ]
  },
  "cysa-threat-hunting": {
    "cheatSheet": [
      [
        "Caza de amenazas",
        "Búsqueda proactiva, basada en hipótesis, de amenazas que evadieron la detección automatizada."
      ],
      [
        "Bucle de caza",
        "Hipotetizar, investigar, descubrir e informar."
      ],
      [
        "Impulsada por inteligencia frente a impulsada por datos",
        "La impulsada por inteligencia parte de informes de amenazas y TTP; la impulsada por datos explora telemetría en busca de anomalías."
      ],
      [
        "Balizamiento C2",
        "Devoluciones regulares de bajo volumen a intervalos fijos a dominios raros."
      ],
      [
        "Tunneling DNS",
        "Subdominios largos codificados con alto volumen de consultas a dominios raros."
      ],
      [
        "Análisis NetFlow",
        "Quién habló con quién, cuándo y cuánto, sin contenido de paquetes."
      ],
      [
        "Living-off-the-land",
        "Atacantes usando herramientas legítimas (PowerShell, WMI) para evadir detección. Detecta el mal uso, no la herramienta."
      ],
      [
        "Encabezados de correo",
        "Return-Path, la cadena Received y SPF/DKIM/DMARC muestran el origen verdadero de un mensaje."
      ],
      [
        "Orden de volatilidad",
        "Recoge primero la evidencia más volátil: caché y RAM antes que disco y registros."
      ],
      [
        "Análisis de línea de tiempo",
        "Ordenar artefactos por marca de tiempo para reconstruir el ataque."
      ],
      [
        "APT / amenaza interna",
        "Actor paciente bien dotado frente a persona confiable que malusa acceso."
      ],
      [
        "Pirámide del Dolor",
        "Hashes e IP son baratos de cambiar para atacantes; las TTP son caras."
      ],
      [
        "Confianza: actualidad, relevancia, exactitud",
        "Qué tan fresco, aplicable y corroborado es un informe de inteligencia."
      ],
      [
        "OSINT / fuentes cerradas / intercambio",
        "Fuentes públicas, fuentes privadas e inteligencia compartida entre organizaciones."
      ],
      [
        "IoC atómico frente a conductual",
        "Un solo hecho (hash, IP) frente a un patrón de actividad; el conductual dura más."
      ],
      [
        "STRIDE",
        "Suplantación, manipulación, repudio, divulgación de información, DoS, elevación de privilegios."
      ],
      [
        "Mapeo de amenazas / mapas de calor",
        "Trazar amenazas contra sistemas; visualizar cobertura de detección y puntos ciegos."
      ],
      [
        "Engaño cibernético",
        "Honeypots y credenciales señuelo que desperdician tiempo del atacante y revelan métodos."
      ],
      [
        "BEC / typosquatting / acortadores de URL",
        "Fraude por suplantación, dominios parecidos, destinos de enlace ocultos."
      ],
      [
        "Viaje imposible",
        "Misma cuenta en dos lugares distantes más rápido de lo que una persona podría viajar."
      ]
    ],
    "examples": [
      {
        "code": "SELECT run_key_value, COUNT(DISTINCT host) AS hosts\nFROM autoruns\nGROUP BY run_key_value\nORDER BY hosts ASC\nLIMIT 10;\n\n-- resultado: C:\\Users\\Public\\svchost.exe   hosts = 1",
        "explanation": "El software legítimo se ejecuta en cientos de máquinas; un autorun visto en un host, en una carpeta pública, con nombre de binario del sistema, es donde mirar primero.",
        "title": "Contar pilas para encontrar autoruns raros"
      }
    ],
    "further_reading": [
      {
        "title": "MITRE ATT&CK",
        "url": "https://attack.mitre.org/"
      },
      {
        "title": "MITRE ATT&CK — Técnicas empresariales",
        "url": "https://attack.mitre.org/techniques/enterprise/"
      },
      {
        "title": "CISA — Amenazas y avisos cibernéticos",
        "url": "https://www.cisa.gov/topics/cyber-threats-and-advisories"
      }
    ],
    "learn": [
      {
        "body": [
          "Una cacería empieza con una hipótesis: una conjetura educada sobre comportamiento atacante para probar contra la telemetría. «Los afiliados de ransomware están abusando de nuestra puerta RDP» es una hipótesis; «miremos los registros» no lo es. La hipótesis enfoca la cacería, define qué evidencia la confirmaría o refutaría y evita que el analista se ahogue en datos.",
          "El bucle mismo tiene cuatro movimientos: hipotetizar, investigar, descubrir e informar. Formas la hipótesis, excavas en la telemetría para probarla, descubres actividad maliciosa o una hipótesis refutada, e informas a la organización: nuevas detecciones, configuraciones endurecidas, runbooks actualizados. Una cacería que no encuentra nada aún tiene valor si produce una detección o cierra un punto ciego; la única cacería fallida es la que no enseña nada.",
          "Las cacerías vienen de dos direcciones. La caza impulsada por inteligencia parte de informes de amenazas y TTP conocidas de actores: mapear un playbook de ransomware publicado contra tu propia telemetría. La caza impulsada por datos explora la telemetría en busca de anomalías sin una pista de inteligencia específica, buscando la rareza estadística que resulta ser un intruso. Los programas maduros hacen ambas: la inteligencia te dice dónde mirar primero, los datos te dicen qué no estabas buscando."
        ],
        "heading": "El bucle de caza"
      },
      {
        "body": [
          "La inteligencia de amenazas empieza por quién ataca. Una amenaza persistente avanzada (APT) es un actor paciente y bien dotado —normalmente patrocinado por un Estado— que trabaja un objetivo durante meses. Una amenaza interna es el empleado, contratista o socio que ya tiene acceso y lo malusa. Ambos se juzgan por sus tácticas, técnicas y procedimientos (TTP): qué hacen, cómo lo hacen y las herramientas y comandos específicos que usan.",
          "No toda la inteligencia es igual de útil. La Pirámide del Dolor clasifica indicadores por cuánto le cuesta al atacante cambiarlos: hashes e IP abajo (triviales de rotar), nombres de dominio y artefactos de red en medio, y TTP arriba: cambiar cómo operas es caro. La confianza en un informe de inteligencia viene de tres factores: actualidad (qué tan fresco es), relevancia (si aplica a tu sector y sistemas) y exactitud (si ha sido corroborado). Baja confianza no significa descartarlo: significa verificar antes de actuar.",
          "Los métodos de recogida se dividen en tres: inteligencia de fuentes abiertas (OSINT) de material público, inteligencia de fuentes cerradas de fuentes privadas o clasificadas e intercambio de inteligencia de amenazas entre organizaciones: ISAC, fuentes de proveedores, avisos gubernamentales. Los indicadores de compromiso (IoC) vienen en dos tipos: indicadores atómicos (un hash, una IP, un dominio: un solo hecho) e indicadores conductuales (un patrón de actividad). Los atómicos expiran rápido; los conductuales duran.",
          "El modelado de amenazas hace explícito el pensamiento: STRIDE recorre suplantación, manipulación, repudio, divulgación de información, denegación de servicio y elevación de privilegios para cada componente. El mapeo de amenazas traza esas amenazas contra tus sistemas, y los mapas de calor —incluida la cobertura de ATT&CK Navigator— muestran dónde la detección es fuerte y dónde es ciega. El engaño cibernético completa el conjunto: honeypots y credenciales señuelo que desperdician el tiempo del atacante y revelan sus métodos. El sentido de todo es el mismo: entender al adversario lo bastante para cazarlo, no solo reaccionar a él."
        ],
        "heading": "Conceptos de inteligencia de amenazas (1.4)"
      },
      {
        "body": [
          "La red recuerda lo que los endpoints intentan olvidar. El balizamiento de comando y control (C2) tiene una forma reconocible en los registros: devoluciones regulares de bajo volumen a intervalos fijos, a menudo a dominios raros o recién registrados, con conteos pequeños y coherentes de bytes. Los humanos navegan irregularmente; el malware llama a casa según un horario. Esa regularidad es la señal.",
          "El tunneling DNS abusa del único protocolo que casi toda red permite en todas partes. En los registros se ve como subdominios largos codificados con alto volumen de consultas a dominios raros: datos exfiltrados o comandos recibidos dentro de consultas DNS que ningún resolvedor legítimo generaría. Diez mil consultas a subdominios de aspecto aleatorio de un solo dominio en una hora no es una mala configuración; es un canal de exfiltración o un túnel estableciéndose.",
          "El análisis NetFlow responde la pregunta estructural: quién habló con quién, cuándo y cuánto, sin contenido de paquetes. Así detectas la estación subiendo gigabytes a una IP externa a las 2 a. m., el servidor hablando con una dirección que nunca contactó, el patrón de movimiento lateral de un host escaneando a sus vecinos. Los datos de flujo son bastante compactos para retenerse meses, lo que los convierte en el terreno de caza para intrusiones lentas y de larga permanencia."
        ],
        "heading": "Leer la telemetría de red"
      },
      {
        "body": [
          "En el endpoint, las relaciones entre procesos cuentan la historia. Las relaciones padre-hijo inesperadas —Word generando PowerShell, rundll32.exe ejecutándose sin línea de comando y haciendo conexiones externas— son signos clásicos de inyección de procesos y ejecución de carga útil. Los atacantes practican cada vez más living-off-the-land: usar herramientas legítimas del sistema como PowerShell, WMI y PsExec en lugar de malware personalizado, porque las herramientas confiables evaden listas de permitidos y dejan menos residuo forense. La defensa no es bloquear la herramienta sino detectar su mal uso.",
          "El correo sigue siendo el vector de acceso inicial más común, y los encabezados son la evidencia. Return-Path, la cadena Received y los resultados SPF, DKIM y DMARC muestran de dónde vino realmente un mensaje frente a dónde dice venir. Un correo de «banco» cuya cadena Received empieza en un ISP residencial y falla las tres comprobaciones de autenticación no es un correo de banco. La detonación de URL —abrir con seguridad un enlace sospechoso en un sandbox para observar su comportamiento— responde qué hace el enlace sin arriesgar una estación.",
          "La persistencia en sistemas de correo es más sutil que el malware: los atacantes crean reglas de reenvío automático o reglas que ocultan su actividad, copiando en silencio el correo entrante a direcciones externas o moviendo notificaciones de seguridad fuera de la bandeja. La revisión de reglas de buzón pertenece a toda investigación de compromiso, porque el atacante que sigue leyendo el correo de la víctima mantiene su acceso a restablecimientos de contraseña.",
          "Los indicadores de ingeniería social merecen su propio vocabulario. El compromiso de correo empresarial (BEC) es fraude por suplantación: un mensaje que parece venir de un ejecutivo o proveedor, ordenando un pago o un restablecimiento de credenciales. El typosquatting registra dominios parecidos (rnicrosoft.com, your-bank-secure.com) para atrapar el clic descuidado, y los acortadores de URL ocultan el destino real tras un enlace de aspecto confiable. Los indicadores basados en identidad completan el cuadro: un compromiso de cuenta IAM, acceso no autorizado y viaje imposible: la misma cuenta iniciando sesión desde dos lugares distantes más rápido de lo que una persona podría viajar."
        ],
        "heading": "Evidencia de endpoint y correo"
      },
      {
        "body": [
          "Cuando la caza saca a la superficie una pista, la forense la confirma. La forense de memoria encuentra lo que la forense de disco no puede: malware sin archivos, código inyectado y claves de cifrado que solo existen en RAM. Un proceso que se ve limpio en disco pero tiene hilos inyectados en memoria es la firma del oficio moderno, y la captura de memoria a menudo es la única manera de verlo.",
          "La recogida sigue el orden de volatilidad: reúne primero la evidencia más efímera —caché y registros de CPU, RAM, conexiones de red, procesos en ejecución— antes de pasar a disco y registros. La evidencia volátil desaparece en cuanto un sistema se apaga o reinicia, así que el orden no es una sugerencia. Un analista que hace imagen del disco antes de capturar la memoria ya perdió la carga útil sin archivos.",
          "El análisis de línea de tiempo reconstruye luego el ataque ordenando artefactos por marca de tiempo —modificaciones de archivos, entradas de registro, cambios de registro— en una sola narrativa de qué pasó cuándo. Y el tallado de archivos (file carving) recupera archivos eliminados del espacio de disco no asignado, útil cuando los atacantes intentan cubrir sus huellas. Juntos convierten un compromiso confirmado en una historia completa: acceso inicial, persistencia, movimiento lateral y exfiltración, cada uno con su marca de tiempo."
        ],
        "heading": "Confirmar con forense"
      }
    ],
    "overview": [
      "La detección automatizada atrapa lo conocido. La caza de amenazas existe para todo lo demás: el malware novedoso, la herramienta legítima mal usada, la exfiltración lenta que ninguna firma describe. Es búsqueda proactiva, basada en hipótesis, en la telemetría de amenazas que evadieron las defensas automatizadas.",
      "Esta lección cubre cómo se estructuran las cacerías, cómo se ve el comportamiento atacante en telemetría de red, endpoint y correo, y las técnicas forenses que confirman lo que la caza descubre."
    ]
  },
  "cysa-vuln-management": {
    "cheatSheet": [
      [
        "EPSS",
        "Sistema de Puntuación de Predicción de Explotación: probabilidad estimada de que una vulnerabilidad sea explotada en los próximos 30 días."
      ],
      [
        "KEV de CISA",
        "Catálogo de vulnerabilidades conocidas por ser explotadas activamente; las inclusiones KEV superan la priorización solo por CVSS."
      ],
      [
        "CVSS frente a probabilidad",
        "CVSS mide gravedad, no probabilidad de explotación. Emparejalo con EPSS y KEV."
      ],
      [
        "Validación",
        "Confirmar que un hallazgo del escáner es real y explotable antes de actuar."
      ],
      [
        "SLA de remediación",
        "Un plazo para corregir vulnerabilidades basado en gravedad, p. ej. críticos en días."
      ],
      [
        "Flujo de excepción",
        "Solicitud, evaluación de riesgo, aprobación del propietario, fecha de expiración. Las excepciones indefinidas se acumulan en rutas de ataque."
      ],
      [
        "Control compensatorio",
        "Segmentación, firmas IPS o supervisión que reducen exposición cuando parchear es imposible."
      ],
      [
        "Deriva de configuración",
        "Sistemas que divergen gradualmente de líneas base seguras; detectada por escaneo continuo de cumplimiento."
      ],
      [
        "Envejecimiento de vulnerabilidades",
        "Cuánto permanecen abiertas las vulnerabilidades más allá de sus SLA de remediación."
      ],
      [
        "Divulgación coordinada",
        "El investigador informa en privado, el proveedor remedia, la divulgación pública sigue a la corrección."
      ],
      [
        "Tipos de controles",
        "Administrativos (políticas), técnicos (firewalls, cifrado), físicos (cerraduras, insignias)."
      ],
      [
        "Funciones de controles",
        "Preventiva, detectiva, reactiva, correctiva."
      ],
      [
        "Apetito / inherente / residual",
        "Disposición a aceptar riesgo; riesgo antes de controles; riesgo después de controles."
      ],
      [
        "Aceptar / transferir / evitar / mitigar",
        "Las cuatro estrategias de gestión de riesgo."
      ],
      [
        "SAST frente a DAST",
        "SAST lee código fuente; DAST sondea la aplicación en ejecución."
      ],
      [
        "SAMM",
        "Modelo de Madurez de Aseguramiento de Software: mide madurez de desarrollo seguro."
      ],
      [
        "SCA / SBOM",
        "El análisis de composición de software inventaría componentes; la SBOM los lista todos."
      ],
      [
        "Gestión de superficie de ataque",
        "Descubrir y reducir continuamente lo expuesto."
      ]
    ],
    "examples": [
      {
        "code": "CVE              CVSS  EPSS   KEV  Activo          Orden\n---------------  ----  -----  ---  --------------  -----\nCVE-2023-4966    9.4   0.97   Sí   NetScaler borde 1\nCVE-2024-1111    9.8   0.01   No   Lab aislado     3\nCVE-2023-2222    7.5   0.62   No   API de pago     2",
        "explanation": "El 9,8 cae al último: casi ninguna probabilidad de explotación en un host inalcanzable. La probabilidad (EPSS, KEV) por el valor del activo impulsa el orden.",
        "title": "Clasificación basada en riesgo con EPSS y KEV"
      }
    ],
    "further_reading": [
      {
        "title": "Catálogo de Vulnerabilidades Explotadas Conocidas de CISA",
        "url": "https://www.cisa.gov/known-exploited-vulnerabilities-catalog"
      },
      {
        "title": "NIST SP 800-40 Rev. 4 — Gestión de parches",
        "url": "https://csrc.nist.gov/pubs/sp/800/40/r4/final"
      },
      {
        "title": "Base de Datos Nacional de Vulnerabilidades",
        "url": "https://nvd.nist.gov/"
      }
    ],
    "learn": [
      {
        "body": [
          "CVSS mide gravedad, no probabilidad de explotación, y esa brecha es donde vive la priorización. EPSS —el Sistema de Puntuación de Predicción de Explotación— la llena: la probabilidad estimada de que una vulnerabilidad sea explotada en circulación en los próximos treinta días, expresada como puntuación de 0 a 1. Un CVSS 9,8 con un EPSS de 0,001 es un problema teórico; un CVSS 7,5 con un EPSS de 0,9 es una emergencia operativa.",
          "El catálogo KEV de CISA es el instrumento más afilado: la lista de vulnerabilidades conocidas por ser explotadas activamente en circulación, mantenida por CISA. Una inclusión en KEV es verdad sobre el terreno, no predicción: alguien está explotando esto ahora mismo, contra objetivos reales. Las agencias federales deben remediar entradas KEV en plazos vinculantes, y toda organización debe tratar KEV como su anulación de prioridad. El escenario clásico del examen es directo: un CVSS 9,8 sin explotación conocida frente a un CVSS 7,5 listado en KEV: remedia primero la entrada KEV.",
          "La priorización informada por amenazas generaliza el principio: pondera vulnerabilidades por inteligencia activa de amenazas relevante para tu sector, no solo por puntuación. Una vulnerabilidad en el concentrador VPN que los afiliados de ransomware de tu sector atacan supera un fallo con mayor puntuación en un producto que nadie ataca. La puntuación te dice qué tan malo; la inteligencia de amenazas te dice qué tan probable; la criticidad del activo te dice cuánto te importa. La priorización es los tres multiplicados."
        ],
        "heading": "Más allá de CVSS: priorizar por riesgo"
      },
      {
        "body": [
          "Los hallazgos se mueven por un pipeline: descubrimiento, validación, priorización, remediación o mitigación y verificación. La validación de vulnerabilidad —confirmar que un hallazgo del escáner es real y explotable antes de actuar— es el paso que los programas inmaduros se saltan. Los escáneres producen falsos positivos; parchear una vulnerabilidad fantasma desperdicia una ventana de cambio y erosiona la confianza en el programa. Valida primero, especialmente hallazgos que impulsarán cambios de emergencia.",
          "La prueba de penetración desempeña un papel definido en este pipeline: valida explotabilidad y demuestra impacto. Donde el escáner dice «esto podría explotarse», la prueba de penetración dice «así es cómo, y esto es lo que rinde». Esa evidencia justifica el parcheo de emergencia ante un propietario de sistema reacio y separa los hallazgos que necesitan un fin de semana de los que pueden esperar al ciclo.",
          "La gestión continua de vulnerabilidades es el modelo operativo que reemplaza el ciclo trimestral de escanear y entrar en pánico: descubrimiento, priorización y remediación continuos como proceso permanente. Los activos cambian a diario —nuevos sistemas, nuevo software, nuevas exposiciones— y una evaluación puntual se degrada desde que termina. El objetivo es un pipeline que nunca se detiene, no un proyecto que termina."
        ],
        "heading": "El flujo de remediación"
      },
      {
        "body": [
          "Un SLA de remediación es un plazo para corregir vulnerabilidades basado en gravedad: hallazgos críticos en días, altos en semanas, medios en el ciclo. Los SLA convierten «deberíamos parchear eso» en un compromiso responsable con propietario y fecha, y la métrica que importa es el tiempo medio de remediación por gravedad: qué tan rápido cierra realmente la organización lo que prometió cerrar.",
          "El flujo de excepción maneja los hallazgos que no pueden corregirse a tiempo: una solicitud, una evaluación de riesgo, la aprobación del propietario y una fecha de expiración que fuerza reevaluación. El modo de fallo es la excepción indefinida: riesgo aceptado que nunca expira y se acumula en silencio hasta que las vulnerabilidades aceptadas se convierten en la ruta de ataque. Toda excepción debe tener próxima fecha de revisión, o no es una excepción; es rendición.",
          "La deriva de configuración es la fuga lenta en todo programa: sistemas que divergen gradualmente de sus líneas base seguras con el tiempo cuando los administradores hacen cambios, las actualizaciones reactivan servicios y las correcciones temporales se vuelven permanentes. La deriva es por qué el escaneo de cumplimiento se ejecuta continuamente y por qué «endurecimos ese servidor el año pasado» no es una postura de seguridad. La línea base es el contrato; la deriva es su ruptura."
        ],
        "heading": "SLA, excepciones y deriva"
      },
      {
        "body": [
          "Un programa de divulgación de vulnerabilidades es el canal oficial para que investigadores externos informen fallos: la página «informar de una vulnerabilidad» con alcance, puerto seguro y compromiso de respuesta. La divulgación coordinada de vulnerabilidades es el proceso que habilita: el investigador informa en privado, el proveedor remedia y el fallo se divulga públicamente solo tras existir una corrección. Las organizaciones sin programa de divulgación aún reciben informes; solo los reciben en redes sociales.",
          "La salud del programa se mide, no se siente. Las métricas que importan: tiempo medio de remediación por gravedad, porcentaje de activos cubiertos por escaneo, envejecimiento de excepciones —cuánto permanecen abiertas las vulnerabilidades más allá de sus SLA de remediación— y la propia cobertura de escaneo, el porcentaje de activos realmente escaneados durante el periodo. Los activos no escaneados son riesgo no medido, y un programa que no puede informar su cobertura no puede afirmar que gestiona sus vulnerabilidades.",
          "Une las métricas y cuentan una historia. MTTR creciente con cobertura estable significa que el pipeline de remediación es el cuello de botella. Cobertura decreciente con MTTR estable significa que el inventario de activos se degrada. Envejecimiento de vulnerabilidades creciente significa que las excepciones se acumulan. El analista que puede leer estas tendencias puede corregir el programa, no solo los hallazgos."
        ],
        "heading": "Divulgación y salud del programa"
      },
      {
        "body": [
          "Los controles vienen en tipos y funciones. Por tipo: los controles administrativos son políticas, procedimientos y formación; los controles técnicos son firewalls, cifrado y controles de acceso; los controles físicos son cerraduras, insignias y guardias. Por función: los controles preventivos detienen un evento, los detectivos lo encuentran, los reactivos lo contienen y los correctivos restauran la operación normal. Un programa de vulnerabilidades usa todos: el parche es preventivo, el escaneo es detectivo, la firma IPS es reactiva, la reconstrucción es correctiva.",
          "El riesgo tiene su propio vocabulario. El apetito de riesgo es cuánto riesgo está dispuesta a aceptar la organización; el riesgo inherente es el riesgo antes de controles; el riesgo residual es lo que queda después de ellos. Las cuatro estrategias de gestión de riesgo son aceptar (tomar el riesgo a sabiendas, con propietario y expiración), transferir (asegurarlo o contratarlo fuera), evitar (dejar de hacer lo arriesgado) y mitigar (reducirlo con controles). Toda disposición de vulnerabilidad es una de estas cuatro disfrazada.",
          "La seguridad de aplicaciones extiende la gestión de vulnerabilidades al código. Las pruebas estáticas de seguridad de aplicaciones (SAST) leen código fuente en busca de fallos antes de ejecutarse; las pruebas dinámicas de seguridad de aplicaciones (DAST) sondean la aplicación en ejecución. El Modelo de Madurez de Aseguramiento de Software (SAMM) da a las organizaciones una manera de medir cuán maduras son sus prácticas de desarrollo seguro. El riesgo de terceros es el otro flanco: la cadena de suministro —proveedores, bibliotecas y servicios que no escribiste— lleva vulnerabilidades que no creaste. El análisis de composición de software (SCA) inventaría los componentes de código abierto en tu software, y una lista de materiales de software (SBOM) es la lista resultante: cada componente y versión, para que cuando llegue el próximo Log4Shell puedas responder en minutos si estás afectado.",
          "La gestión de superficie de ataque es la disciplina continua detrás de todo: descubrir y reducir lo expuesto —servicios orientados a internet, subdominios olvidados, TI en la sombra— para que haya menos que escanear, priorizar y parchear."
        ],
        "heading": "Controles, riesgo y cadena de suministro (2.4)"
      }
    ],
    "overview": [
      "El escaneo encuentra vulnerabilidades; la gestión decide qué hacer con ellas. Un escáner informará alegremente de diez mil hallazgos, y la organización que intente corregirlos todos en orden CVSS pasará su año parcheando las cosas equivocadas mientras las explotadas esperan.",
      "Esta lección cubre la priorización basada en riesgo —EPSS, el catálogo KEV de CISA y la toma de decisiones informada por amenazas— además de los flujos de remediación, SLA y métricas que convierten hallazgos en problemas corregidos."
    ]
  },
  "cysa-incident-response": {
    "cheatSheet": [
      [
        "Fases del NIST SP 800-61",
        "Preparación; Detección y análisis; Contención, erradicación y recuperación; Actividad posterior al incidente."
      ],
      [
        "Preparación",
        "Equipo de respuesta, herramientas, playbooks, planes de comunicación y contrato de respuesta: construidos antes del incidente."
      ],
      [
        "Contención a corto vs. largo plazo",
        "La de corto plazo aísla de inmediato; la de largo plazo mantiene el negocio funcionando durante la respuesta."
      ],
      [
        "Erradicación",
        "Eliminar toda presencia del atacante —malware, puertas traseras, persistencia, credenciales comprometidas— y verificarlo."
      ],
      [
        "Recuperación",
        "Restaurar desde copias conocidas y buenas tras confirmar la erradicación, en orden de prioridad."
      ],
      [
        "Imagen forense",
        "Una copia bit a bit del medio; el análisis ocurre en la copia, nunca en el original."
      ],
      [
        "Cadena de custodia",
        "Registro documentado de quién manipuló la evidencia, cuándo y cómo. Los huecos destruyen la admisibilidad."
      ],
      [
        "Bloqueo de escritura",
        "Impide cualquier escritura en el medio de evidencia durante la recopilación."
      ],
      [
        "Incidente vs. brecha",
        "Una brecha es la adquisición no autorizada confirmada de datos; las leyes de brechas se activan con brechas."
      ],
      [
        "Regla de 72 horas del GDPR",
        "Las autoridades de control deben notificarse dentro de las 72 horas de conocer una brecha."
      ],
      [
        "Tabletop vs. simulación",
        "Conversar un escenario vs. trabajarlo en un entorno controlado."
      ],
      [
        "Retención legal",
        "Preservar los datos relevantes cuando un litigio o regulación es posible; detener el borrado normal."
      ],
      [
        "Liberación del aislamiento",
        "Devolver los sistemas al servicio solo tras verificar la erradicación."
      ],
      [
        "Análisis de causa raíz",
        "Por qué ocurrió el incidente, no solo qué ocurrió."
      ],
      [
        "Desarrollo de acciones correctivas",
        "Convertir las lecciones aprendidas en cambios con responsables y plazos."
      ],
      [
        "NIST SP 800-61 Rev. 3",
        "Revisión de abril de 2025, organizada en torno a las funciones del NIST CSF 2.0."
      ]
    ],
    "examples": [
      {
        "code": "1. EDR: aislar de la red el equipo FIN-WS-14 (mantiene el canal EDR)\n2. Capturar memoria: winpmem.exe C:\\ir\\FIN-WS-14.raw\n3. Calcular su hash:  certutil -hashfile C:\\ir\\FIN-WS-14.raw SHA256\n4. Registrar custodia: quién, cuándo, hash, lugar de almacenamiento\n5. Luego imagen del disco, luego erradicar",
        "explanation": "El aislamiento detiene la propagación manteniendo la máquina encendida, así la memoria volátil (procesos, claves, código inyectado) sobrevive para el análisis.",
        "title": "Contener un equipo comprometido sin perder evidencia"
      }
    ],
    "further_reading": [
      {
        "title": "NIST SP 800-61 Rev. 3 — Respuesta a incidentes",
        "url": "https://csrc.nist.gov/pubs/sp/800/61/r3/final"
      },
      {
        "title": "FIRST — Guías de respuesta a incidentes",
        "url": "https://www.first.org/resources/guides/"
      },
      {
        "title": "CISA — Ciberamenazas y avisos",
        "url": "https://www.cisa.gov/topics/cyber-threats-and-advisories"
      }
    ],
    "learn": [
      {
        "body": [
          "El NIST SP 800-61 define cuatro fases: Preparación; Detección y análisis; Contención, erradicación y recuperación; y Actividad posterior al incidente. Las fases son un ciclo, no una línea: las lecciones aprendidas alimentan la preparación, y la preparación determina qué tan bien funciona cada otra fase. El NIST SP 800-61 Rev. 3 (abril de 2025) sustituyó a la Rev. 2 y reorganiza la respuesta a incidentes en torno a las funciones del NIST Cybersecurity Framework 2.0; el ciclo de cuatro fases anterior sigue siendo el modelo que siguen la mayoría de los planes de respuesta y el examen.",
          "La preparación es todo lo que se construye antes del incidente: el equipo de respuesta con roles definidos, las herramientas y los accesos que necesitará, los playbooks para escenarios probables, y los planes de comunicación para las partes interesadas, el área legal y el público. También son relaciones: un contrato de respuesta a incidentes (IR retainer), una firma externa precontratada para apoyo de refuerzo, firmada antes de necesitarla, porque negociar contratos durante una brecha es como pierdes días que no tienes.",
          "La detección y el análisis es el relevo del SOC al proceso de respuesta: confirmar que un evento es un incidente, determinar el alcance y entender qué hizo el atacante. La calidad del análisis determina la calidad de la respuesta: contiene demasiado pronto y alertas al atacante antes de entender su punto de apoyo; contiene demasiado tarde y el daño se propaga. Una sala de guerra (war room) —un espacio o canal de coordinación centralizado con roles definidos— mantiene el análisis y las decisiones en un solo lugar en vez de dispersos en hilos de chat."
        ],
        "heading": "El ciclo de vida del NIST SP 800-61"
      },
      {
        "body": [
          "Cuando se confirma ransomware en un equipo, la primera prioridad es la contención: aísla el equipo de la red de inmediato. Cada minuto de retraso es movimiento lateral. La contención a corto plazo aísla la amenaza rápidamente: desconectar el cable de red, deshabilitar el puerto del switch, revocar las sesiones y claves de acceso de la cuenta en la nube. La contención a largo plazo mantiene el negocio funcionando mientras se neutraliza la amenaza —VLAN segmentadas, controles temporales endurecidos— ganando tiempo para una respuesta exhaustiva.",
          "La erradicación es eliminar toda presencia del atacante: el malware, las puertas traseras, los mecanismos de persistencia, las credenciales comprometidas. La erradicación parcial es como los incidentes se repiten: la tarea programada del atacante o su cuenta de servicio robada sobrevive, y el entorno «recuperado» se compromete de nuevo en días. La erradicación debe verificarse, no suponerse, y esa verificación es lo que separa una respuesta de una pausa.",
          "La recuperación restaura los sistemas a la operación normal desde copias de seguridad conocidas y buenas e imágenes endurecidas: nunca desde el estado comprometido, y nunca antes de confirmar la erradicación. Los sistemas vuelven en orden de prioridad, con monitoreo reforzado vigilando la recurrencia. La tensión entre preservar la evidencia y la continuidad del negocio recorre todo esto: el análisis forense quiere los sistemas congelados, el negocio los quiere de vuelta. Esa tensión se resuelve en la preparación, decidiendo de antemano qué gana y cuándo, no discutiéndolo durante el incidente."
        ],
        "heading": "Contención, erradicación, recuperación"
      },
      {
        "body": [
          "El análisis forense digital es la recopilación y el análisis científicos de evidencia digital, y su primera regla es que la evidencia debe sobrevivir al escrutinio: de la gerencia, de los reguladores y potencialmente de un tribunal. Una imagen forense es una copia bit a bit del medio de almacenamiento usada para el análisis; el original se preserva intacto y todo el examen ocurre en la copia. El bloqueo de escritura (write-blocking) —hardware o software que impide cualquier escritura en el medio de evidencia— garantiza que el original no pueda alterarse durante la creación de la imagen.",
          "La cadena de custodia es el registro documentado de quién manipuló la evidencia, cuándo y cómo, desde la recopilación hasta la presentación. Un hueco en la cadena es un argumento de que la evidencia fue alterada, y una cadena ininterrumpida es lo que hace admisible la evidencia digital. Los analistas que se saltan el papeleo no han ahorrado tiempo: han destruido el valor de la evidencia.",
          "La recopilación sigue el orden de volatilidad, el análisis forense sigue la línea de tiempo, y ambos sirven al mismo objetivo: una reconstrucción defendible de lo que ocurrió. Conoce también lo que el análisis forense no es: los analistas generalmente deben evitar la atribución definitiva de un ataque. Concéntrate en las TTP —qué hizo el atacante y cómo— porque la atribución es un juicio político y de inteligencia que la mayoría de las organizaciones no están equipadas para hacer, y equivocarse en público es peor que no hacerla."
        ],
        "heading": "Forense: evidencia que se sostiene"
      },
      {
        "body": [
          "El papel del asesor legal en la respuesta a incidentes es proteger el privilegio, gestionar las obligaciones de notificación de brechas y guiar el manejo de la evidencia para que la investigación no cree responsabilidad. Cuando el área legal dirige la investigación, sus hallazgos pueden estar protegidos por el privilegio abogado-cliente: por eso involucrar a legal temprano es una decisión estratégica, no una cortesía.",
          "Un incidente no es automáticamente una brecha. Una brecha es la adquisición no autorizada confirmada de datos: un umbral más alto con consecuencias regulatorias. La distinción importa porque las leyes de notificación de brechas se activan con brechas, no con incidentes: qué ocurrió, los tipos de datos afectados, los pasos tomados y qué deben hacer las personas afectadas. Bajo el GDPR, las autoridades de control deben notificarse dentro de las 72 horas de conocer una brecha que califique. El reloj empieza al conocerla, por eso la velocidad de detección y análisis es un asunto legal además de técnico.",
          "La actividad posterior al incidente cierra el ciclo con la revisión de lecciones aprendidas: un análisis sin culpas de qué ocurrió, qué funcionó, qué falló y qué cambia, con acciones asignadas y responsables. Lo de sin culpas no es opcional: una revisión que castiga la honestidad garantiza que la próxima revisión no escuche nada. Documenta lo que salió bien junto a lo que no; refuerza los controles y decisiones que funcionaron y le dice al equipo que la revisión trata de mejorar, no de castigar."
        ],
        "heading": "La capa legal y de negocio"
      },
      {
        "body": [
          "Un plan que nadie ha practicado es una esperanza, no un plan. La capacitación toma dos formas: ejercicios de mesa (tabletop), donde el equipo conversa un escenario alrededor de una mesa y encuentra los huecos del plan, y simulaciones, donde el equipo trabaja realmente el incidente en un entorno controlado. Ambos prueban lo mismo —quién decide, quién comunica y si los playbooks se sostienen bajo presión— y ambos devuelven sus hallazgos a la preparación.",
          "El manejo de evidencia tiene una adición que el equipo de respuesta no debe pasar por alto: una retención legal (legal hold). Cuando es posible un litigio o una acción regulatoria, los datos relevantes deben preservarse y no borrarse, rotarse ni sobrescribirse, incluidas copias de seguridad y registros que normalmente caducarían. La validación de integridad de datos —calcular el hash de la evidencia al recopilarla y volver a verificarlo después— prueba que nada cambió en el medio.",
          "Cerrar un incidente tiene sus propios pasos. La liberación del aislamiento devuelve los sistemas a la operación normal solo tras verificar que la amenaza desapareció: un equipo liberado demasiado pronto es una reinfección esperando ocurrir. La restauración devuelve los servicios en orden de prioridad con monitoreo reforzado. El análisis de causa raíz (RCA) pregunta entonces por qué ocurrió el incidente, no solo qué ocurrió: el parche faltante, la fuente de registros sin monitorear, el proceso que falló. El desarrollo de acciones correctivas convierte la respuesta en cambios —nuevas detecciones, nuevos controles, playbooks actualizados— con responsables y plazos, para que el próximo incidente sea uno diferente."
        ],
        "heading": "Capacitación, evidencia y cierre (3.3)"
      }
    ],
    "overview": [
      "Toda organización tendrá incidentes. Las que los sobreviven bien no son las que tienen las mejores herramientas: son las que decidieron, antes de la crisis, quién hace qué, en qué orden y con qué autoridad. La respuesta a incidentes es esa decisión, escrita y ensayada.",
      "Esta lección cubre el ciclo de respuesta del NIST SP 800-61, desde la contención hasta la recuperación, el análisis forense que preserva la evidencia en el camino, y las realidades legales y de negocio que dan forma a cada respuesta."
    ]
  },
  "cysa-attack-frameworks": {
    "cheatSheet": [
      [
        "MITRE ATT&CK",
        "Base de conocimiento de tácticas, técnicas y procedimientos de adversarios organizada como matriz."
      ],
      [
        "Táctica vs. técnica vs. procedimiento",
        "La táctica es el objetivo del adversario; la técnica es el método; el procedimiento es la implementación específica."
      ],
      [
        "Cyber kill chain",
        "Reconocimiento, weaponization, entrega, explotación, instalación, C2, acciones sobre los objetivos. Rompe cualquier eslabón para derrotar el ataque."
      ],
      [
        "Modelo diamante",
        "Vincula adversario, capacidad, infraestructura y víctima en cada evento de intrusión; pivota a través de él para expandir investigaciones."
      ],
      [
        "ATT&CK Navigator",
        "Visualiza la cobertura de técnicas en las defensas como mapas de calor, revelando puntos ciegos."
      ],
      [
        "Defensa informada por amenazas",
        "Priorizar controles contra las TTP más relevantes para tu sector."
      ],
      [
        "Detecciones TTP vs. IOC",
        "Las detecciones basadas en TTP describen comportamiento y son duraderas; las basadas en IOC caducan con la rotación de infraestructura."
      ],
      [
        "MITRE D3FEND",
        "Base de conocimiento de técnicas defensivas vinculadas a ATT&CK."
      ],
      [
        "Emulación de adversarios",
        "Simular las TTP de un actor de amenaza específico para probar tus defensas."
      ]
    ],
    "examples": [
      {
        "code": "Observado                                  Táctica             Técnica\n-----------------------------------------  ------------------  ----------------\nInicio VPN con contraseña robada           Acceso inicial      T1078 Valid Accounts\nDescarga PowerShell (download cradle)      Ejecución           T1059.001\nClave Run agregada                         Persistencia        T1547.001\nLectura de memoria LSASS                   Acceso credenciales T1003.001\nArchivar a C:\\temp\\out.7z                 Recopilación        T1074 Data Staged",
        "explanation": "El mapeo convierte una narrativa en brechas: si no tenías alerta para T1003.001, esa es tu próxima detección a construir.",
        "title": "Mapear un incidente a ATT&CK"
      }
    ],
    "further_reading": [
      {
        "title": "MITRE ATT&CK",
        "url": "https://attack.mitre.org/"
      },
      {
        "title": "MITRE ATT&CK — Mitigaciones empresariales",
        "url": "https://attack.mitre.org/mitigations/enterprise/"
      },
      {
        "title": "Lockheed Martin — Cyber Kill Chain",
        "url": "https://www.lockheedmartin.com/en-us/capabilities/cyber/cyber-kill-chain.html"
      }
    ],
    "learn": [
      {
        "body": [
          "MITRE ATT&CK es una base de conocimiento de tácticas, técnicas y procedimientos de adversarios, organizada como una matriz que se ha convertido en el lenguaje común de la industria. Una táctica es el objetivo del adversario —el «por qué», como acceso inicial, persistencia o exfiltración. Una técnica es cómo lo logra —el «cómo», como phishing o tareas programadas. Un procedimiento es la implementación específica: el malware, comando o secuencia real que usa un actor en particular. Táctica, técnica, procedimiento: objetivo, método, implementación.",
          "La matriz recompensa el estudio porque convierte alertas vagas en afirmaciones precisas. El volcado de credenciales mediante acceso a LSASS es acceso a credenciales (Credential Access, T1003). Las tareas programadas usadas para persistencia son persistencia (T1053). Moverse por el entorno con WMI o PsExec es movimiento lateral; ofuscar cargas útiles para evitar la detección es evasión de defensas. Cuando un analista dice «tenemos una detección T1053 disparándose», todo defensor de la industria sabe exactamente qué comportamiento se quiere decir.",
          "ATT&CK mejora los modelos antiguos al ser no lineal y granular. Las intrusiones reales no marchan por fases en orden: los atacantes retroceden, se saltan pasos y persiguen múltiples tácticas simultáneamente. ATT&CK describe esa realidad: un menú de comportamientos que pueden ocurrir en cualquier secuencia, cada uno vinculado a orientación de detección y mitigación. Es un mapa del territorio, no un guion del viaje."
        ],
        "heading": "MITRE ATT&CK: el playbook del adversario"
      },
      {
        "body": [
          "La cyber kill chain describe las siete fases de una intrusión en orden: reconocimiento, preparación del arma (weaponization), entrega, explotación, instalación, comando y control, y acciones sobre los objetivos. Su idea estratégica es que interrumpir cualquier fase única derrota el ataque: no necesitas detener todo, solo un eslabón. Su limitación es la linealidad: modela bien el compromiso inicial y mal todo lo que sigue.",
          "El modelo diamante de análisis de intrusiones complementa a ambos vinculando cuatro elementos de cada evento de intrusión: el adversario, su capacidad, la infraestructura que usa y la víctima. Cada evento es un diamante que conecta quién, con qué, a través de qué infraestructura, contra quién. Pivotar a través del diamante —de una IP maliciosa a las otras víctimas que tocó, de una capacidad al adversario conocido por usarla— es como los analistas expanden un indicador único hasta una imagen completa de la intrusión.",
          "Usa los marcos juntos. La kill chain te da la narrativa de campaña: ¿dónde estamos en la intrusión? ATT&CK te da el detalle conductual: ¿qué técnica exacta describe esta alerta? El modelo diamante te da los pivotes analíticos: ¿qué más se conecta con lo que acabamos de encontrar? Un analista fluido en los tres puede tomar una alerta y desplegarla en toda la operación."
        ],
        "heading": "La kill chain y el modelo diamante"
      },
      {
        "body": [
          "La defensa informada por amenazas es la disciplina de priorizar controles contra las TTP más relevantes para tu sector y tu panorama de amenazas, no contra cada técnica de la matriz por igual. Un hospital y un contratista de defensa enfrentan adversarios distintos; sus inversiones en detección deberían diferir en consecuencia. ATT&CK Navigator visualiza esto como mapas de calor: cobertura de técnicas en tus defensas, mostrando de un vistazo qué comportamientos adversarios puedes detectar y cuáles son puntos ciegos.",
          "El argumento de durabilidad es central. Las detecciones basadas en TTP describen el comportamiento del atacante —patrones de inyección de procesos, secuencias de autenticación inusuales— y sobreviven a cambios de infraestructura porque el comportamiento cambia lentamente. Las detecciones basadas en IOC describen artefactos —un hash, un dominio— y caducan en el momento en que el atacante rota su infraestructura. Ambas tienen usos, pero un programa de detección construido sobre todo en IOC es un programa que necesita alimentación constante; uno construido en TTP se acumula con el tiempo.",
          "MITRE D3FEND extiende la imagen al lado defensivo: una base de conocimiento de técnicas defensivas vinculadas a ATT&CK, para que cada técnica adversaria se conecte con las contramedidas que la derrotan. Y los ejercicios de emulación de adversarios cierran el ciclo: simular las TTP de un actor de amenaza específico contra tu propio entorno para probar si las defensas que afirmas tener realmente funcionan. Mapear incidentes a ATT&CK después de la respuesta estandariza los informes y revela brechas sistémicas de detección: si cada incidente involucra la misma técnica sin cubrir, la brecha es el hallazgo."
        ],
        "heading": "Defensa informada por amenazas"
      }
    ],
    "overview": [
      "Los defensores que piensan en alertas aisladas pierden contra atacantes que piensan en campañas. Marcos como MITRE ATT&CK, la cadena de ataque cibernético (cyber kill chain) y el modelo diamante dan a los analistas un lenguaje compartido para describir qué está haciendo un atacante: no solo qué alerta se disparó, sino qué paso de la intrusión representa.",
      "Esta lección cubre los tres marcos, cómo se relacionan con la detección y la respuesta, y la disciplina de la defensa informada por amenazas: priorizar controles contra los comportamientos adversarios que realmente te amenazan."
    ]
  },
  "cysa-reporting": {
    "cheatSheet": [
      [
        "Métricas vs. KPI",
        "Las métricas miden actividad; los KPI vinculan mediciones a objetivos de negocio."
      ],
      [
        "Resumen ejecutivo de incidente",
        "Impacto de negocio, alcance, acciones tomadas, próximos pasos: sin jerga técnica."
      ],
      [
        "Informes de tendencia",
        "MTTD, MTTR, volumen de alertas y tasa de verdaderos positivos graficados en el tiempo para mostrar la dirección del programa."
      ],
      [
        "Envejecimiento de vulnerabilidades",
        "Cuánto tiempo permanecen abiertas las vulnerabilidades más allá de sus SLA de remediación."
      ],
      [
        "Cobertura de escaneo",
        "El porcentaje de activos escaneados durante el período; los activos sin escanear son riesgo sin medir."
      ],
      [
        "Matriz de comunicación",
        "Define quién se entera de qué, cuándo y por quién durante un incidente."
      ],
      [
        "Notificación de brecha",
        "Qué ocurrió, tipos de datos afectados, pasos tomados, qué deben hacer las personas."
      ],
      [
        "Regla de 72 horas del GDPR",
        "Las autoridades de control deben notificarse dentro de las 72 horas de conocer una brecha."
      ],
      [
        "Privilegio abogado-cliente",
        "El asesor legal que dirige la investigación protege sus hallazgos."
      ],
      [
        "Informe de lecciones aprendidas",
        "Análisis posterior al incidente sin culpas con acciones asignadas; documenta también lo que salió bien."
      ],
      [
        "Tablero de riesgo",
        "Clasifica unidades de negocio o sistemas por exposición a vulnerabilidades."
      ],
      [
        "Inhibidores de remediación",
        "Contratos, gobernanza, interrupción de negocio, sistemas heredados o propietarios, disponibilidad de parches."
      ],
      [
        "Declaración y escalación de incidente",
        "El registro formal de que un incidente existe y quién es su responsable."
      ],
      [
        "Informe interno de inteligencia de amenazas",
        "Lo aprendido sobre el adversario, compartido para la próxima detección."
      ],
      [
        "Tiempo medio de cierre",
        "Cuánto tardan los incidentes desde la detección hasta el cierre."
      ],
      [
        "Tasa de clics de campañas de phishing",
        "Si la capa humana está mejorando."
      ]
    ],
    "examples": [
      {
        "code": "Qué ocurrió:    el phishing llevó a un buzón de finanzas comprometido (12 de mayo).\nImpacto:        ningún pago hecho; 340 correos de clientes expuestos.\nAcciones:       cuenta deshabilitada en 20 min; reglas eliminadas; MFA aplicado.\nObligaciones:   legal evalúa la notificación GDPR (reloj de 72 h desde el 12 de mayo 10:00).\nPróximos pasos: MFA resistente al phishing para finanzas antes del 30 de junio (resp.: TI Ops).",
        "explanation": "Cinco líneas en términos de negocio, con responsables y fechas. Los hashes, las IP y los extractos de registros pertenecen al informe técnico, no aquí.",
        "title": "Un resumen ejecutivo de incidente"
      }
    ],
    "further_reading": [
      {
        "title": "FIRST — CVSS",
        "url": "https://www.first.org/cvss/"
      },
      {
        "title": "NIST SP 800-53 Rev. 5 — Controles de seguridad y privacidad",
        "url": "https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final"
      },
      {
        "title": "Marco de Ciberseguridad del NIST",
        "url": "https://www.nist.gov/cyberframework"
      }
    ],
    "learn": [
      {
        "body": [
          "Empieza con la distinción que prueba el examen: las métricas miden actividad; los KPI vinculan mediciones a objetivos de negocio. «Cerramos 400 tickets» es una métrica. «Redujimos el tiempo medio de remediación de vulnerabilidades críticas de 30 días a 9 días frente a nuestro SLA de 14 días» es un KPI: conecta el trabajo con un objetivo que el negocio eligió. Los ejecutivos financian KPI; ojean métricas.",
          "MTTD y MTTR merecen su lugar en los informes como métricas de tendencia: no números únicos sino dirección en el tiempo, mostrando si la detección y la respuesta se están volviendo más rápidas o más lentas. Los informes de tendencia —volumen de alertas, tasa de verdaderos positivos y MTTR graficados por trimestres— convierten los datos operativos en una historia sobre la salud del programa. Los números de un solo trimestre son trivia; cuatro trimestres de movimiento son evidencia.",
          "Los programas de vulnerabilidades tienen sus propias métricas esenciales: el envejecimiento de vulnerabilidades, cuánto tiempo permanecen abiertos los hallazgos más allá de sus SLA de remediación; y la cobertura de escaneo, el porcentaje de activos escaneados durante el período. Los activos sin escanear son riesgo sin medir, y el envejecimiento muestra si las excepciones y los retrasos se están acumulando. Junto con el tiempo medio de remediación por gravedad, responden la única pregunta que la dirección realmente hace sobre vulnerabilidades: ¿nos estamos volviendo más seguros o no?"
        ],
        "heading": "Métricas que significan algo"
      },
      {
        "body": [
          "Distintas partes interesadas necesitan informes distintos a partir de los mismos hechos. Un resumen ejecutivo de incidente contiene impacto de negocio, alcance, acciones tomadas y próximos pasos, sin jerga técnica. Los ejecutivos necesitan decisiones, no capturas de paquetes: qué le pasó al negocio, cuánto cuesta, qué se está haciendo y qué necesitan aprobar. Los volcados completos de registros y los hashes de archivos pertenecen al apéndice técnico, no al briefing.",
          "Cuando la junta pregunta «¿estamos seguros?», la respuesta correcta es encuadrar el riesgo, nunca un sí. Ningún analista honesto afirma seguridad absoluta; la respuesta profesional describe el riesgo residual en términos de negocio: qué cubre el programa, dónde están las brechas, qué muestran las tendencias y qué cambiaría una inversión. «¿Estamos seguros?» en realidad es «¿estamos gestionando el riesgo aceptablemente?», y el trabajo del analista es hacer esa respuesta concreta.",
          "Los hallazgos técnicos llegan a audiencias no técnicas empezando por el riesgo y el impacto de negocio, y apoyando luego con el detalle justo. Una matriz de comunicación a partes interesadas hace esto sistemático: un plan que define quién se entera de qué, cuándo y por quién durante un incidente —ejecutivos, legal, relaciones públicas, TI, RR. HH., clientes— para que la notificación sea un procedimiento, no una improvisación. Y la nota de entrega de turno del SOC mantiene la continuidad entre las personas que hacen el trabajo: investigaciones abiertas, acciones pendientes y elementos a vigilar, para que nada caiga entre turnos."
        ],
        "heading": "Comunicarse con las partes interesadas"
      },
      {
        "body": [
          "Varios marcos de cumplimiento requieren informes de gestión de vulnerabilidades como condición para hacer negocios: PCI DSS, HIPAA, SOC 2 y otros exigen cada uno evidencia de que las vulnerabilidades se encuentran, se siguen y se remedian en plazos definidos. Los informes de cumplimiento no son, por tanto, una carga sobre el programa de seguridad: para las organizaciones reguladas es uno de los productos principales del programa, y las métricas anteriores son su materia prima.",
          "La notificación de brechas tiene sus propios requisitos formales. Una notificación debe cubrir qué ocurrió, los tipos de datos afectados, los pasos tomados y qué deben hacer las personas afectadas, y los plazos son ley, no cortesía. Bajo el GDPR, las autoridades de control deben notificarse dentro de las 72 horas de conocer una brecha que califique. El privilegio abogado-cliente protege la investigación misma cuando el asesor legal la dirige, por eso legal pertenece a la estructura de respuesta desde el inicio en vez de ser llamado después de que salen las notificaciones.",
          "El informe de lecciones aprendidas es el producto final de informes de cada incidente: un análisis posterior al incidente sin culpas con acciones asignadas y responsables. Difiere de un informe forense, que documenta evidencia y hallazgos técnicos para posible uso legal: el informe de incidente cubre línea de tiempo e impacto de negocio, el informe forense cubre artefactos y análisis. Documenta lo que salió bien junto a lo que falló; refuerza los controles que funcionaron y mantiene honesta la revisión. Y la comunicación de divulgación responsable —declaraciones públicas coordinadas y fácticas hechas tras la remediación— es como la organización habla del incidente al mundo exterior sin crear nueva responsabilidad."
        ],
        "heading": "Cumplimiento, legal y el registro posterior al incidente"
      },
      {
        "body": [
          "Los informes de escaneo de vulnerabilidades son los documentos de trabajo del Dominio 2.0: hallazgos de cumplimiento frente al estándar auditado, tableros de riesgo que clasifican unidades de negocio o sistemas por su exposición, y planes de acción con responsables y fechas. El plan de acción nombra sus dependencias —el parche que necesita una ventana de mantenimiento, la corrección del proveedor que aún no existe— y sus inhibidores de remediación: acuerdos contractuales que limitan el cambio, gobernanza organizacional, interrupción de procesos de negocio, degradación de funcionalidad si se aplica la corrección, sistemas heredados o propietarios que nadie puede parchear, y la propia disponibilidad del parche. Nombrar el inhibidor convierte «no corregido» de excusa en riesgo gestionado.",
          "Los informes de incidentes y operaciones de seguridad tienen sus propios productos. La declaración y escalación de incidente es el registro formal de que un incidente existe y quién es su responsable; el resumen ejecutivo lo lleva hacia arriba. El plan de comunicación nombra cada audiencia —identificación de partes interesadas, equipo legal, relaciones públicas, agencias de informes regulatorios, fuerzas del orden, clientes— y los canales que recibe cada una. La entrega de turno e incidente mantiene el trabajo continuo; el informe interno de inteligencia de amenazas convierte lo aprendido sobre el adversario en orientación para el próximo turno y la próxima detección.",
          "Las métricas detrás de ambos informes son las mismas con las que vive el SOC: volumen de alertas, tasas de falsos positivos y verdaderos positivos, tiempo medio de cierre, tiempo medio de detección, tiempo medio de respuesta y tiempo medio de remediación, más la tasa de clics de campañas de phishing, que mide si la capa humana está mejorando. Los informes posteriores al incidente cierran el ciclo: el informe posterior a la acción, las lecciones aprendidas y el análisis de causa raíz, cada uno con sus responsables y fechas. Un informe sobre el que nadie actúa es un ejercicio de archivo; un informe que cambia una decisión es el trabajo."
        ],
        "heading": "Qué contienen los informes (4.1 / 4.2)"
      }
    ],
    "overview": [
      "El mejor análisis del mundo no vale nada si nunca cambia una decisión. Los informes son como el trabajo de seguridad se convierte en acción de negocio: cómo un incidente se convierte en financiamiento, una tendencia de vulnerabilidades se convierte en un cambio de política, y el trabajo diario de un SOC se convierte en una conversación de junta directiva sobre riesgo.",
      "Esta lección cubre las métricas de seguridad y qué las hace significativas, cómo comunicarse con ejecutivos y otras partes interesadas, y las obligaciones de informes de cumplimiento y legales que dan forma a todo programa serio."
    ]
  }
};
