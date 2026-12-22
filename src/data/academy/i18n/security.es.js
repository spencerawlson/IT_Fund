// Traducción es (español neutro), registro « tú » de los decks de
// Security+ (sec-concepts … sec-ai-apps: 9 decks, 124 tarjetas, 6 puzzles)
// — segunda tanda de contenido de tarjetas (2026-12-17), tras los decks
// gratuitos. SOLO FUENTE DE AUTORÍA: la lee scripts/export-content.mjs vía
// cardsI18n.js; nunca importar desde el código de la aplicación (las
// respuestas premium no deben entrar en el bundle público).
// Regla del UUID compartido: cada traducción recubre el UUID inglés de la
// misma tarjeta/puzzle (el progreso se clavea por UUID), nunca un UUID
// nuevo ni un rev aumentado. Comandos, rutas y siglas de examen quedan en
// inglés (docs/LOCALIZATION-GLOSSARY.md).
// Authoring source only — exporter-read; shared-UUID overlays, see cardsI18n.js.
export default {
  "sec-concepts": {
    "title": "Conceptos de seguridad",
    "summary": "CIA, AAA, controles, confianza cero (zero trust) y gestión de cambios. (Dominio 1.0)",
    "cards": {
      "10450ac1-3d74-45f8-963e-e978073be8e8": {
        "q": "¿Qué significa la tríada CIA?",
        "a": "Confidencialidad, integridad, disponibilidad",
        "x": "Las tres metas centrales de la seguridad de la información.",
        "wrong": [
          "Control, identidad, acceso",
          "Cifrado, integridad, autenticación",
          "Confidencialidad, identidad, responsabilidad, en este marco"
        ]
      },
      "65a0ec93-3e41-4a0f-80e6-c5f15e19ee9f": {
        "q": "El cifrado protege principalmente ¿qué meta de la tríada CIA?",
        "a": "La confidencialidad",
        "x": "El hashing protege la integridad; la redundancia protege la disponibilidad.",
        "wrong": [
          "La integridad",
          "La disponibilidad (en operación rutinaria)",
          "El no repudio"
        ]
      },
      "cf69eafe-e3c0-4346-b862-ee7edfaa02e6": {
        "q": "El hashing protege principalmente ¿qué meta?",
        "a": "La integridad",
        "x": "Un archivo modificado produce un hash diferente.",
        "wrong": [
          "La confidencialidad",
          "La disponibilidad",
          "La autorización"
        ]
      },
      "7e02807d-4008-4df1-896b-489d858a7f54": {
        "q": "¿Qué significa el no repudio?",
        "a": "El remitente no puede negar haberlo enviado",
        "x": "Las firmas digitales proporcionan no repudio.",
        "wrong": [
          "Los datos no pueden leerlos personas no autorizadas",
          "El servicio se mantiene disponible durante un ataque",
          "Los usuarios pueden restablecer sus contraseñas cuando las olvidan"
        ]
      },
      "46312b8b-a6ea-46ee-a914-b3cf746188f2": {
        "q": "¿Cuáles son las partes de AAA?",
        "a": "Autenticación, autorización, registro",
        "x": "Pruebas quién eres, decides qué puedes hacer, registras lo que hiciste.",
        "wrong": [
          "Acceso, auditoría, alerta",
          "Autorización, disponibilidad, auditoría: las tres A",
          "Autenticar, autorizar, archivar"
        ]
      },
      "b5e90f7e-c550-4df0-8c2d-367693081dbf": {
        "q": "¿Categorías de controles (SY0-701)?",
        "a": "Técnico, gerencial, operativo, físico",
        "x": "Técnico = cortafuegos; gerencial = política; operativo = rotación de guardias; físico = cerraduras.",
        "wrong": [
          "Preventivo, detectivo, correctivo: por función del control",
          "Hardware, software, personas: las cosas mismas",
          "Fuerte, medio, débil: según su dureza, para este servicio"
        ]
      },
      "31c62f8c-6af6-465e-80f0-ca01faaa6206": {
        "q": "Una cámara de seguridad es principalmente ¿qué tipo de control?",
        "a": "Detectivo",
        "x": "Tipos: preventivo, disuasorio, detectivo, correctivo, compensatorio, directivo.",
        "wrong": [
          "Preventivo",
          "Correctivo",
          "Directivo (la forma convencional)"
        ]
      },
      "5117b6af-dddc-403d-8f37-639d1667e239": {
        "q": "¿Qué es un control compensatorio?",
        "a": "Un control alternativo cuando el principal no es viable",
        "x": "Ejemplo: aislar un sistema heredado que no se puede parchear.",
        "wrong": [
          "Un control de respaldo que duplica exactamente el primero",
          "Un control que paga los daños después de un incidente",
          "Un control detectivo, que detecta problemas después de que ocurren"
        ]
      },
      "f67adf3b-2519-47c4-be0e-e8e45f76bcc1": {
        "q": "¿Cuál es la idea central de la confianza cero (zero trust)?",
        "a": "Nunca confiar, siempre verificar, en cada solicitud",
        "x": "Plano de control (motor/administrador de políticas) y plano de datos (punto de aplicación de políticas).",
        "wrong": [
          "Confiar en todo lo que está dentro del cortafuegos, en principio",
          "Confiar para siempre en los usuarios verificados, para esta red",
          "Bloquear todo el tráfico"
        ]
      },
      "0b5b2c72-c47a-4198-aac8-6fb51839dcf3": {
        "q": "¿Qué es un análisis de brechas (gap analysis)?",
        "a": "Comparar la postura actual con un estándar deseado",
        "x": "A menudo se mide contra marcos como NIST CSF o ISO 27001.",
        "wrong": [
          "Una prueba de penetración, que explota activamente las debilidades encontradas",
          "Una transferencia de riesgo, que entrega el riesgo a una aseguradora",
          "Un escaneo de vulnerabilidades, que enumera debilidades sin explotarlas"
        ]
      },
      "364ec301-abbc-4a55-bfc1-9ce165d97985": {
        "q": "¿Por qué una alerta de un honeypot se considera de alta fidelidad, a diferencia de una alerta de un IDS de producción?",
        "a": "Ningún usuario legítimo toca jamás un honeypot, así que cualquier interacción es casi con seguridad maliciosa",
        "x": "Los honeynets, honeyfiles y honeytokens son tecnología de engaño relacionada.",
        "wrong": [
          "Porque un honeypot bloquea al atacante automáticamente",
          "Porque los honeypots solo se ejecutan en servidores de producción con datos reales: un señuelo necesita tráfico real para atraer atacantes, así que sus alertas son tan ruidosas como las de un IDS de producción",
          "Porque un honeypot es una firma de IDS, un patrón que coincide con ataques conocidos"
        ]
      },
      "d141b74e-e147-4cad-a9d7-cad9a64b2965": {
        "q": "¿Por qué importa la gestión de cambios para la seguridad?",
        "a": "Los cambios sin revisar causan interrupciones y vulnerabilidades",
        "x": "Aprobación, análisis de impacto, resultados de pruebas y plan de reversión.",
        "wrong": [
          "Acelera las entregas eliminando pasos de revisión",
          "Elimina la necesidad de parches regulares",
          "Principalmente sigue la aprobación del presupuesto de compras de TI"
        ]
      }
    }
  },
  "sec-threats": {
    "title": "Actores de amenaza e ingeniería social",
    "summary": "Quién ataca, por qué y cómo se engaña a las personas. (Objetivos 2.1, 2.2)",
    "cards": {
      "b8421503-7b33-43f7-8e60-c3a627043c9f": {
        "q": "¿Qué actor de amenaza tiene más recursos y persistencia?",
        "a": "El Estado-nación",
        "x": "A menudo detrás de las APT (amenazas persistentes avanzadas).",
        "wrong": [
          "El atacante poco calificado",
          "El hacktivista (para esta aplicación)",
          "El insider"
        ]
      },
      "d66c3670-681d-47c8-a04f-b0c5cfb60dea": {
        "q": "¿Qué actor está motivado por ideología o causas?",
        "a": "El hacktivista",
        "x": "Las desfiguraciones y los DDoS son tácticas comunes.",
        "wrong": [
          "El crimen organizado",
          "El Estado-nación",
          "El shadow IT"
        ]
      },
      "6be694c1-0251-43d4-a823-e4d960baa203": {
        "q": "¿Qué es el shadow IT?",
        "a": "Sistemas o aplicaciones usados sin aprobación de TI",
        "x": "Crea riesgo no gestionado y fuga de datos.",
        "wrong": [
          "Hacking de la dark web",
          "Un tipo de malware",
          "Copias de seguridad cifradas"
        ]
      },
      "f9e82f10-2818-45a0-8c00-d71dc00ace1a": {
        "q": "¿Qué es el phishing?",
        "a": "Mensajes fraudulentos que engañan a los usuarios para que actúen",
        "x": "El spear phishing apunta a individuos; el whaling, a ejecutivos.",
        "wrong": [
          "Forzar contraseñas, adivinarlas una y otra vez",
          "Escanear puertos para encontrar servicios abiertos",
          "Escuchar el tráfico Wi-Fi en redes públicas"
        ]
      },
      "91a83869-37eb-4038-8ff2-1d167bede01a": {
        "q": "¿En qué se diferencia el vishing del smishing?",
        "a": "El vishing usa llamadas de voz; el smishing usa mensajes SMS: ambos son phishing por otro canal",
        "x": "El smishing es por SMS; el phishing, por correo.",
        "wrong": [
          "El vishing usa videollamadas con un rostro clonado; el smishing usa llamadas de voz: el atacante hace deepfake de una videollamada para el vishing y lee un guion por teléfono para el smishing",
          "El vishing es malware difundido por correo; el smishing es malware difundido por SMS",
          "El vishing apunta a inicios de sesión VPN; el smishing, a buzones de voz"
        ]
      },
      "2485c179-4b63-4a14-af90-d725a53f2d59": {
        "q": "Una persona llama diciendo ser de TI, afirma que hay un incidente de seguridad y pide tu contraseña para «verificar tu cuenta». ¿Qué técnica es esta?",
        "a": "Pretexting: inventar un escenario creíble para extraer información o acceso",
        "x": "Ejemplo: hacerse pasar por soporte de TI que necesita tu contraseña.",
        "wrong": [
          "Tailgating, seguir a alguien por una puerta",
          "Typosquatting, registrar un dominio parecido",
          "Watering hole, comprometer un sitio que visita el objetivo: el atacante envenenó el portal de soporte de TI, así que quien llama ya sabe tu nombre cuando telefona"
        ]
      },
      "84ab8eeb-c5a8-4fe3-b709-3b7133b6d1ce": {
        "q": "¿En qué se diferencia un ataque watering hole de un correo de spear phishing?",
        "a": "Un watering hole compromete un sitio que el grupo objetivo ya visita, en lugar de contactar directamente a la víctima",
        "x": "Apunta a una comunidad más que a una persona.",
        "wrong": [
          "Un watering hole inunda de tráfico el sitio del grupo",
          "Un watering hole envía directamente al grupo un adjunto malicioso: el atacante envía la carga útil a cada miembro en lugar de esperar a que visiten el sitio comprometido",
          "Un watering hole registra un dominio parecido al propio dominio del grupo"
        ]
      },
      "dc417025-6f47-4d08-a39d-b07472d0ed28": {
        "q": "Un usuario escribe «gooogle.com» y llega a una página falsa de inicio de sesión que roba su contraseña. ¿Cómo se llama este ataque?",
        "a": "Typosquatting: registrar dominios parecidos para atrapar URL mal escritas",
        "x": "También llamado secuestro de URL; usado para phishing y malware.",
        "wrong": [
          "Envenenamiento DNS, que corrompe las entradas de caché del resolutor: el resolutor envía a los visitantes de gooogle.com al servidor del atacante, así que el dominio mal escrito nunca importa",
          "Corregir errores tipográficos en documentos antes de publicarlos",
          "Forzar URL para encontrar páginas ocultas"
        ]
      },
      "1205c3ba-5933-4248-a964-ead64d75e3e8": {
        "q": "Finanzas recibe un correo urgente del «CEO» pidiendo una transferencia a una nueva cuenta de proveedor. No hay malware adjunto. ¿Qué ataque es este?",
        "a": "Compromiso de correo empresarial (BEC): un correo empresarial secuestrado o suplantado que solicita pagos fraudulentos",
        "x": "Verifica los cambios de pago fuera de banda, por teléfono.",
        "wrong": [
          "Filtrado de spam, que bloquea el correo basura antes de la entrega",
          "Cifrado de correo, que cifra las facturas en tránsito: el mensaje del CEO estaba cifrado, así que finanzas no pudo verificar la nueva cuenta del proveedor antes de transferir el dinero",
          "Una caída del servidor de correo que bloquea todo el correo"
        ]
      },
      "672ef428-4196-411b-8328-57852380d099": {
        "q": "Un atacante espera junto a la entrada de la oficina y se cuela detrás de un empleado que acaba de pasar su tarjeta. ¿Cómo se llama esto?",
        "a": "Tailgating (piggybacking): seguir a una persona autorizada por una puerta segura",
        "x": "Se mitiga con vestíbulos de control de acceso (mantraps) y capacitación.",
        "wrong": [
          "Shoulder surfing, mirar contraseñas por encima del hombro",
          "Dumpster diving, buscar secretos en papeles desechados",
          "Pretexting, inventar un escenario para extraer información: el atacante dijo ser un repartidor con un paquete y el empleado le sostuvo la puerta"
        ]
      },
      "5cb8e812-1f51-447b-b68f-7d3b7a0c39d1": {
        "q": "¿Cuál es la defensa más eficaz contra la ingeniería social?",
        "a": "Capacitación en concientización de seguridad más procedimientos de verificación",
        "x": "Los filtros técnicos ayudan, pero el objetivo son las personas.",
        "wrong": [
          "Un cortafuegos de nueva generación con inspección SSL",
          "Parches más rápidos en cada endpoint y servidor",
          "Requisitos de contraseñas más largas para todo el personal"
        ]
      },
      "29e38a7b-68fc-45e4-a6b1-8032ba15af9f": {
        "q": "¿Qué es una superficie de ataque?",
        "a": "Cada punto por donde un atacante podría entrar",
        "x": "Redúcela eliminando servicios, puertos y cuentas sin uso.",
        "wrong": [
          "Un sitio desfigurado, su página principal reemplazada por hackers",
          "Una regla de cortafuegos, que bloquea un punto de entrada a la vez",
          "Solo un objetivo DDoS, inundado hasta que deja de responder"
        ]
      }
    }
  },
  "sec-malware": {
    "title": "Malware e indicadores de ataque",
    "summary": "Tipos de malware y señales de compromiso. (Objetivo 2.4)",
    "cards": {
      "4db6b3c3-ab69-4767-a194-b44365c9405c": {
        "q": "¿Qué malware se autorreplica por las redes sin acción del usuario?",
        "a": "El gusano (worm)",
        "x": "Un virus necesita un archivo anfitrión y acción del usuario para propagarse.",
        "wrong": [
          "El virus",
          "El troyano",
          "La bomba lógica (en condiciones normales)"
        ]
      },
      "210fb70b-421a-4214-9975-5bd1a85fb0ab": {
        "q": "¿Qué malware se disfraza de software legítimo?",
        "a": "El troyano",
        "x": "Los troyanos de acceso remoto (RAT) dan control a los atacantes.",
        "wrong": [
          "El gusano (para este despliegue)",
          "El rootkit (en un uso corriente)",
          "El adware"
        ]
      },
      "86d25b82-89be-4567-8db7-5c47de63098d": {
        "q": "¿Qué malware cifra archivos y exige un pago?",
        "a": "El ransomware",
        "x": "Las copias de seguridad fuera de línea y probadas son el control clave de recuperación.",
        "wrong": [
          "El spyware",
          "El keylogger, que registra cada tecla pulsada",
          "El bloatware (para esta configuración)"
        ]
      },
      "16bc159c-1bb9-4eed-aff1-90797c974dff": {
        "q": "¿Qué malware se esconde en lo profundo del sistema operativo para ocultarse?",
        "a": "El rootkit",
        "x": "Los rootkits de kernel pueden evadir las herramientas normales; reinstalar suele ser lo más seguro.",
        "wrong": [
          "El gusano (en la práctica habitual)",
          "El adware",
          "La bomba lógica"
        ]
      },
      "d56f5346-49e3-4349-b288-2176934493d6": {
        "q": "Un administrador descontento planta código que borra la base de datos de clientes el día en que se desactiva su cuenta. ¿Cómo se llama este malware?",
        "a": "Una bomba lógica: código malicioso que se activa por una condición o fecha",
        "x": "A menudo plantada por insiders.",
        "wrong": [
          "Una herramienta DDoS, que inunda servidores con tráfico basura",
          "Un kit de phishing, páginas falsas de inicio de sesión listas para usar, como regla general",
          "Un gusano autopropagado, que se copia por las redes: el código se propaga a cada máquina que puede alcanzar y borra la base de datos en cada una el día en que el administrador se va"
        ]
      },
      "1ce8b862-79ea-460f-98a3-ed25295dc41d": {
        "q": "¿Por qué el malware sin archivos (fileless) evade el antivirus tradicional que escanea archivos en disco?",
        "a": "Se ejecuta en memoria usando herramientas legítimas, sin dejar ningún binario en disco que el escáner pueda encontrar",
        "x": "Deja pocos archivos en disco; la monitorización de comportamiento EDR ayuda.",
        "wrong": [
          "Porque no tiene carga útil y no hace nada dañino",
          "Porque solo se propaga por memorias USB: el malware vive en medios extraíbles, así que un escáner de disco en la estación nunca ve sus archivos",
          "Porque se esconde dentro de anuncios del navegador"
        ]
      },
      "0712b79c-18d3-45e4-b001-b0c129285081": {
        "q": "Un atacante alquila miles de routers domésticos comprometidos para inundar un objetivo. ¿Cómo se llama esa red alquilada?",
        "a": "Una botnet: una red de máquinas comprometidas bajo el mando de un atacante, usada para DDoS, spam y credential stuffing",
        "x": "Usada para DDoS, spam y credential stuffing. Controlada vía C2.",
        "wrong": [
          "Un clúster de cortafuegos que comparte una política",
          "Un conjunto de servidores tras un balanceador de carga: miles de routers domésticos alquilados comparten una dirección pública, así que la inundación parece tráfico legítimo balanceado",
          "Una plataforma distribuida de escaneo de vulnerabilidades"
        ]
      },
      "95f5c54b-0001-4dbf-bcb5-63bce8f0be8f": {
        "q": "¿Qué es el credential stuffing?",
        "a": "Probar pares de usuario/contraseña filtrados en otros sitios",
        "x": "La reutilización de contraseñas lo hace funcionar. MFA detiene la mayoría.",
        "wrong": [
          "Adivinar una contraseña en muchas cuentas a la vez",
          "Robar cookies, secuestrar sesiones de navegador iniciadas",
          "Phishing, engañar a usuarios con contraseñas filtradas"
        ]
      },
      "5d012073-c48a-4ea7-8996-421998d3c92d": {
        "q": "¿Qué es el password spraying?",
        "a": "Unas pocas contraseñas comunes probadas contra muchas cuentas",
        "x": "Evita los bloqueos. Se detecta por fallos repartidos entre cuentas.",
        "wrong": [
          "Probar muchas contraseñas en una cuenta hasta que una funciona",
          "Tablas arcoíris, hashes precalculados para craqueo rápido, según la práctica habitual",
          "Keylogging, registrar cada tecla que pulsa un usuario"
        ]
      },
      "0466f3f0-2f2d-407b-b63d-497cc248969c": {
        "q": "¿Qué es un indicador de compromiso (IoC)?",
        "a": "Evidencia de que un sistema puede haber sido comprometido",
        "x": "Ejemplos: hashes conocidos como maliciosos, IP de C2, viaje imposible, bloqueos de cuenta extraños.",
        "wrong": [
          "Una puntuación de vulnerabilidad, que califica qué tan grave ya es la brecha",
          "Una regla de cortafuegos, que solo permite tráfico conocido como bueno",
          "Una nota de parche, que describe qué arregla una actualización"
        ]
      },
      "8c780fba-8d4f-4df7-afcc-1ee8dcde40a6": {
        "q": "¿Qué sugiere un «viaje imposible»?",
        "a": "Compromiso de cuenta: inicios de sesión desde lugares lejanos demasiado rápido",
        "x": "Una señal clave de detección de amenazas de identidad.",
        "wrong": [
          "Una puerta de enlace VPN que rota la IP de salida del usuario",
          "Un resolutor DNS que devuelve la región equivocada",
          "Comportamiento normal de un usuario que viaja con frecuencia"
        ]
      },
      "4894f7d2-e63a-43d8-92b0-a22a39dff2ee": {
        "q": "Una actualización de software confiable es envenenada en el proveedor y cada cliente que la instala queda comprometido. ¿Qué ataque es este?",
        "a": "Un ataque a la cadena de suministro: comprometer a un proveedor o canal de actualización para llegar a sus clientes",
        "x": "Ejemplos: SolarWinds (2020), la puerta trasera de xz Utils (2024).",
        "wrong": [
          "Robar camiones de reparto llenos de envíos de hardware",
          "Phishing solo a proveedores, nunca directamente a los clientes: el atacante envía correos al personal del proveedor para robar contraseñas, pero los clientes nunca son tocados por el ataque",
          "DDoS a un almacén, que inunda sus sistemas de pedidos"
        ]
      }
    }
  },
  "sec-crypto": {
    "title": "Criptografía y PKI",
    "summary": "Simétrico, asimétrico, hashing, certificados. (Objetivo 1.4)",
    "cards": {
      "80e752a6-05e4-47de-aa93-f3f723e57976": {
        "q": "El cifrado simétrico usa…",
        "a": "Una clave compartida para cifrar y descifrar",
        "x": "Rápido; AES es el estándar. La distribución de claves es la parte difícil.",
        "wrong": [
          "Un par de claves pública y privada, dos claves juntas",
          "Ninguna clave; el algoritmo mismo es secreto, en los hechos",
          "Un hash y una sal, para guardar contraseñas de forma segura"
        ]
      },
      "7b13c5e6-ce22-4938-8871-4e91e5fde8a8": {
        "q": "El cifrado asimétrico usa…",
        "a": "Un par de claves pública/privada",
        "x": "RSA y curva elíptica (ECC). Más lento, usado para intercambio de claves y firmas.",
        "wrong": [
          "Una clave compartida usada por ambos lados",
          "Una función hash y una sal",
          "Una libreta de un solo uso compartida de antemano"
        ]
      },
      "c62d6851-e223-4dea-9f85-df8164247db0": {
        "q": "Para enviar a alguien un mensaje confidencial con criptografía asimétrica, cifra con…",
        "a": "La clave pública del destinatario",
        "x": "Solo la clave privada del destinatario puede descifrarlo.",
        "wrong": [
          "Tu clave privada",
          "Tu clave pública",
          "La clave privada del destinatario, en este servicio"
        ]
      },
      "189e819e-0b43-4b09-89c4-4efc76a6b25a": {
        "q": "Para firmar digitalmente un mensaje, usas…",
        "a": "Tu clave privada",
        "x": "Cualquiera verifica con tu clave pública: integridad, autenticación, no repudio.",
        "wrong": [
          "Tu clave pública (la forma habitual)",
          "La clave pública del destinatario",
          "Una clave simétrica compartida"
        ]
      },
      "a7f9c006-f5d8-45d8-957c-9bb2e0d8895c": {
        "q": "¿Cuál es un cifrado simétrico recomendado actualmente?",
        "a": "AES-256",
        "x": "DES y 3DES están obsoletos.",
        "wrong": [
          "DES",
          "RC4",
          "3DES"
        ]
      },
      "5364d20e-431b-43c3-8833-26da21ca343a": {
        "q": "¿Por qué MD5 no es apto para seguridad?",
        "a": "Es vulnerable a colisiones",
        "x": "Usa SHA-256 o SHA-3.",
        "wrong": [
          "Es demasiado lento",
          "Es cifrado, no hashing: cifra los datos de forma reversible",
          "Necesita una clave"
        ]
      },
      "192908c0-0adf-4a9a-9903-be69d8af1cb8": {
        "q": "¿Qué hace una sal en el hashing de contraseñas?",
        "a": "Añade datos aleatorios para que contraseñas idénticas den hashes diferentes",
        "x": "Derrota las tablas arcoíris precalculadas.",
        "wrong": [
          "Cifra la contraseña antes de aplicar el hash",
          "Acelera el hashing para inicios de sesión más rápidos",
          "Acorta el hash para que ocupe menos almacenamiento"
        ]
      },
      "673351c5-c009-4e1e-ae94-e3e4a275c4a2": {
        "q": "¿Qué hace el estiramiento de clave (key stretching)?",
        "a": "Hace cada hash deliberadamente lento",
        "x": "PBKDF2, bcrypt y Argon2 ralentizan la fuerza bruta.",
        "wrong": [
          "Hace las claves más largas en disco, para un uso general",
          "Divide las claves",
          "Rota las claves"
        ]
      },
      "ce9e3fda-b8e5-42f7-ab2a-92a160eff4fc": {
        "q": "¿Qué emite y firma certificados digitales?",
        "a": "Una Autoridad de Certificación (CA)",
        "x": "Las cadenas de confianza van de la CA raíz, por las intermedias, hasta la hoja.",
        "wrong": [
          "Un servidor DNS",
          "Solo una autoridad de registro",
          "Un navegador web"
        ]
      },
      "35079471-d8a6-4430-98af-b64ed640d1c3": {
        "q": "¿Cómo se verifica rápidamente un certificado revocado?",
        "a": "OCSP (a menudo con OCSP stapling)",
        "x": "El cliente pregunta al respondedor OCSP de la CA por un certificado; el stapling permite al servidor adjuntar una respuesta firmada reciente. Las CRL son el método antiguo basado en listas. Desde 2025 algunas CA públicas (por ejemplo Let's Encrypt) han abandonado OCSP a favor de las CRL por motivos de privacidad.",
        "wrong": [
          "DNSSEC, que firma registros DNS para probar autenticidad",
          "Una CSR, una solicitud de firma de certificado",
          "Búsqueda SAN, que revisa la lista de nombres del certificado"
        ]
      },
      "c2e68b1d-2a6a-4a4d-bc81-0c915dcc2465": {
        "q": "¿Qué es una CSR?",
        "a": "Una solicitud de firma de certificado enviada a una CA",
        "x": "Contiene la clave pública y los datos del sujeto; la clave privada se queda contigo.",
        "wrong": [
          "Una lista de certificados revocados, certificados que ya no son válidos",
          "Una copia de seguridad de clave privada, guardada en algún lugar seguro fuera de línea",
          "Un certificado autofirmado, firmado por su propio dueño"
        ]
      },
      "87f5ebbc-7e74-4643-a39a-f78cc99da028": {
        "q": "¿Qué es el secreto perfecto hacia adelante (perfect forward secrecy)?",
        "a": "Claves efímeras por sesión, inútiles para sesiones pasadas",
        "x": "Lo proporciona Diffie-Hellman efímero (DHE/ECDHE). TLS 1.3 eliminó los intercambios de claves RSA estático y Diffie-Hellman estático que carecían de secreto hacia adelante.",
        "wrong": [
          "Claves de larga vida que nunca se rotan",
          "Cifrar las claves dos veces, envolverlas doblemente por seguridad extra",
          "Guardar las claves fuera de línea, encerradas en un lugar seguro para siempre"
        ]
      },
      "edf93277-aaee-46d6-a40e-1ea456c4efb3": {
        "q": "¿Qué es la criptografía poscuántica?",
        "a": "Algoritmos diseñados para resistir ataques de computadoras cuánticas",
        "x": "NIST estandarizó ML-KEM (FIPS 203) y ML-DSA (FIPS 204) en 2024.",
        "wrong": [
          "Cifrado usando computadoras cuánticas",
          "Un AES más rápido",
          "Un método de hashing"
        ]
      }
    },
    "puzzles": {
      "b99feb18-03b1-4a53-b406-03129f154c86": {
        "prompt": "El hashing protege la integridad. Altera el mensaje cambiando un solo carácter.",
        "x": "Cualquier cambio produce un resumen completamente diferente, así que comparar hashes detecta la alteración."
      },
      "bf2145ea-bfe1-463d-bd8f-f69230963f02": {
        "prompt": "Las claves son solo bits. Cada bit duplica el espacio de búsqueda. Pon a 1 el bit más significativo de este byte.",
        "x": "Un bit, 128 en decimal. AES-256 tiene 2^256 claves posibles, muy lejos de cualquier fuerza bruta."
      }
    }
  },
  "sec-iam": {
    "title": "Gestión de identidades y accesos",
    "summary": "MFA, SSO, federación y modelos de acceso. (Objetivo 4.6)",
    "cards": {
      "ed7adf91-9288-4eb0-a883-3997dd695fa6": {
        "q": "¿Cuáles son las categorías de factores MFA?",
        "a": "Algo que sabes, tienes o eres",
        "x": "Dos contraseñas siguen siendo un solo factor.",
        "wrong": [
          "Usuario, contraseña, PIN: tres secretos que memorizas",
          "Correo, SMS, llamada: tres canales para recibir códigos",
          "Dispositivo, red, aplicación: tres cosas que podrías tener"
        ]
      },
      "1c7908fc-f807-42e0-b02f-d2adba837358": {
        "q": "¿Qué método MFA resiste mejor el phishing?",
        "a": "FIDO2 / llaves de acceso (passkeys) (autenticadores de hardware o plataforma)",
        "x": "Los códigos SMS pueden interceptarse mediante intercambio de SIM.",
        "wrong": [
          "Códigos SMS, enviados al número móvil registrado",
          "Códigos por correo, enviados a la bandeja registrada",
          "Preguntas de seguridad, como el nombre de tu primera mascota"
        ]
      },
      "2e99476c-0489-4fe6-b89a-91e1fa47acdf": {
        "q": "¿Qué es SSO?",
        "a": "Un inicio de sesión da acceso a muchas aplicaciones",
        "x": "Reduce la fatiga de contraseñas; protege mucho el IdP.",
        "wrong": [
          "Una contraseña por aplicación, memorizada por separado",
          "Una cuenta administradora compartida usada por todo el equipo",
          "Una VPN, que tuneliza los inicios de sesión hacia la red de la oficina"
        ]
      },
      "fb0bc458-7fe0-4f0c-8c1c-abe5ec266d98": {
        "q": "¿Para qué se usa SAML?",
        "a": "SSO web federado basado en XML",
        "x": "El IdP emite aserciones a un proveedor de servicio.",
        "wrong": [
          "Cifrar discos",
          "Autorizar solo API",
          "Enrutar correo"
        ]
      },
      "11a9c174-32e1-45f0-b974-9ba063096053": {
        "q": "OAuth 2.0 es principalmente para…",
        "a": "Autorización delegada",
        "x": "OpenID Connect añade autenticación (un token de identidad) sobre OAuth.",
        "wrong": [
          "Autenticación: probar quién es el usuario",
          "Cifrado",
          "Hashing de contraseñas"
        ]
      },
      "45ebc0de-a90f-40e9-9b4b-ef641113753c": {
        "q": "¿Qué modelo de control de acceso usa etiquetas y habilitaciones?",
        "a": "Control de Acceso Obligatorio (MAC)",
        "x": "Usado en sistemas militares; los usuarios no pueden cambiar permisos.",
        "wrong": [
          "DAC, donde los dueños deciden quién tiene acceso",
          "RBAC, donde los roles deciden quién tiene acceso",
          "ABAC, donde las etiquetas y habilitaciones deciden el acceso"
        ]
      },
      "8fb8b218-96bb-4428-a9da-e5a00d733b91": {
        "q": "¿Qué modelo deja que el dueño de los datos fije los permisos?",
        "a": "Control de Acceso Discrecional (DAC)",
        "x": "Típico de los recursos compartidos de archivos NTFS.",
        "wrong": [
          "MAC, donde los dueños deciden quién tiene acceso",
          "RBAC, donde los roles laborales deciden quién tiene acceso",
          "Basado en reglas, donde reglas fijas deciden cada solicitud"
        ]
      },
      "b5a05b89-f849-4e2d-b836-f4ed5f0e4ba9": {
        "q": "¿Qué modelo concede permisos según la función laboral?",
        "a": "Control de Acceso Basado en Roles (RBAC)",
        "x": "Asigna usuarios a roles; asigna permisos a roles.",
        "wrong": [
          "DAC, donde los dueños de datos fijan sus propios permisos",
          "MAC, donde los roles y habilitaciones deciden el acceso",
          "ABAC, donde los atributos laborales deciden quién tiene acceso"
        ]
      },
      "9cefb751-2676-4cff-adc5-132b0da49feb": {
        "q": "¿Qué modelo evalúa atributos como departamento, hora y dispositivo?",
        "a": "Control de Acceso Basado en Atributos (ABAC)",
        "x": "El más granular y flexible; común en políticas IAM en la nube.",
        "wrong": [
          "Control de Acceso Basado en Roles (RBAC)",
          "Control de Acceso Discrecional (DAC)",
          "Control de Acceso Obligatorio (MAC)"
        ]
      },
      "1a33534b-0447-44ba-b8b7-8e7555c45c2a": {
        "q": "¿Qué proporciona PAM (gestión de acceso privilegiado)?",
        "a": "Bóveda de credenciales, elevación justo a tiempo, grabación de sesiones",
        "x": "Reduce el privilegio permanente.",
        "wrong": [
          "Solo complejidad de contraseñas, contraseñas más largas para administradores",
          "Antivirus, que escanea las estaciones de administradores en busca de malware",
          "Filtrado de correo, que bloquea el phishing dirigido a administradores"
        ]
      },
      "4123beed-3b70-4312-ad4a-172a956c19c2": {
        "q": "¿Qué es el aprovisionamiento y desaprovisionamiento de cuentas?",
        "a": "Crear cuentas al contratar, retirar el acceso al salir",
        "x": "Las cuentas huérfanas tras las salidas son un hallazgo común.",
        "wrong": [
          "Restablecimientos de contraseña, ayudar a usuarios que olvidaron la suya",
          "Registro MFA, registrar aplicaciones autenticadoras para cada usuario",
          "Respaldar cuentas, copiar perfiles de usuario para guardarlos"
        ]
      },
      "1d358b79-34ac-4ee3-8c29-185bc3d5afe7": {
        "q": "¿Cuál es el principio de privilegio mínimo?",
        "a": "Solo el acceso necesario para hacer el trabajo",
        "x": "Combínalo con revisiones de acceso regulares para detectar la acumulación de privilegios.",
        "wrong": [
          "Dar todo a los administradores, derechos completos desde el primer día",
          "Retirar todo acceso, nadie puede hacer nada",
          "Compartir cuentas, un inicio de sesión para todo el equipo"
        ]
      },
      "615416f8-1d4a-4615-b2fb-e8818b77c6c6": {
        "q": "¿Cuándo se usa el flujo de código de autorización OAuth (con PKCE)?",
        "a": "Siempre que un usuario inicia sesión por navegador: aplicaciones web, móviles y de una sola página",
        "x": "RFC 9700 (OAuth 2.0 Security Best Current Practice, 2025) recomienda el flujo de código de autorización con PKCE para todos los clientes. Los flujos implícito y de contraseña del propietario del recurso están obsoletos.",
        "wrong": [
          "Solo para llamadas máquina a máquina sin usuario presente",
          "Solo para dispositivos con entrada limitada como televisores inteligentes",
          "Solo cuando la aplicación recopila ella misma la contraseña del usuario"
        ]
      },
      "d6a1b7cc-b136-4278-bc0c-706e25f246c4": {
        "q": "¿Cuándo se usa el flujo de credenciales de cliente OAuth?",
        "a": "Comunicación máquina a máquina, sin usuario involucrado",
        "x": "Un servicio se autentica como sí mismo para llamar a una API.",
        "wrong": [
          "Inicio de sesión de usuario en un sitio web, entrar personalmente cada vez",
          "Inicio de sesión en televisor inteligente, escribir un código de la pantalla",
          "Restablecimientos de contraseña, ayudar a usuarios que olvidaron la suya"
        ]
      },
      "eab8bce3-3d9d-4eed-9ae4-53a63ddd44df": {
        "q": "¿Cuándo se usa el flujo de autorización de dispositivo OAuth?",
        "a": "Dispositivos con entrada limitada como televisores inteligentes",
        "x": "El usuario aprueba en un segundo dispositivo ingresando un código.",
        "wrong": [
          "Servidores web, que alojan sitios y API",
          "Replicación de bases de datos, copiar datos entre servidores",
          "Servidores de correo, que envían y reciben mensajes"
        ]
      },
      "382bc510-7359-42ae-8c09-c489b338ee02": {
        "q": "¿Para qué es PKCE en OAuth?",
        "a": "Para proteger el flujo de código en clientes públicos",
        "x": "Un secreto por solicitud (el verificador de código) prueba que la solicitud de token vino del mismo cliente que inició el flujo. RFC 9700 ahora recomienda PKCE también para clientes confidenciales, no solo públicos.",
        "wrong": [
          "Para cifrar contraseñas, cifrarlas antes de guardarlas",
          "Para inicios de sesión más rápidos, saltando por completo el paso de contraseña",
          "Para bloquear bots, detener el tráfico automatizado en el borde"
        ]
      },
      "972aa846-5db2-4a2e-842f-0b3c1ba9703c": {
        "q": "OIDC o SAML: ¿cuándo elegir cuál?",
        "a": "OIDC para aplicaciones y API modernas (JSON/JWT); SAML para SSO web empresarial heredado (XML)",
        "x": "Ambos son protocolos de federación; OIDC es más ligero y apto para móvil.",
        "wrong": [
          "SAML para aplicaciones móviles y API; OIDC para SSO empresarial heredado",
          "OIDC solo para inicios de sesión en dominio Windows local",
          "Son protocolos idénticos con nombres diferentes"
        ]
      },
      "bd8540e5-8aa4-4665-a461-9c21911d5116": {
        "q": "Kerberos, SAML, OIDC: ¿dónde encaja cada uno?",
        "a": "Kerberos en Windows local; SAML/OIDC para federación web",
        "x": "Kerberos necesita conectividad directa con el KDC, que Internet no proporciona.",
        "wrong": [
          "Kerberos para SSO web, navegadores hablando directo con el KDC",
          "SAML para recursos compartidos, entrar a carpetas de red, en conjunto",
          "OIDC para inicio de sesión Windows, entrar al escritorio, en el caso descrito"
        ]
      },
      "6175697c-9f22-4b98-8710-280da86c7613": {
        "q": "¿Qué ocurre en el intercambio AS de Kerberos?",
        "a": "El cliente se autentica y recibe un TGT",
        "x": "El TGT está cifrado para que solo el cliente pueda usarlo.",
        "wrong": [
          "El servidor envía su contraseña por la red",
          "Se emite un ticket de servicio para el servidor de archivos",
          "El usuario cierra sesión y debe empezar de nuevo"
        ]
      },
      "18828ec9-b743-4e16-835e-8d17fbb6c785": {
        "q": "¿Qué ocurre en el intercambio TGS de Kerberos?",
        "a": "Presenta su TGT, recibe un ticket de servicio",
        "x": "Un TGT produce muchos tickets de servicio sin volver a ingresar credenciales.",
        "wrong": [
          "El KDC se evita por completo, no se necesitan tickets",
          "La contraseña se envía de nuevo en texto claro",
          "Se emite un nuevo TGT, reemplazando el antiguo"
        ]
      },
      "8110a438-39f9-4c2a-991e-8b61f99e1b13": {
        "q": "¿Qué es el autenticador de Kerberos?",
        "a": "Una marca de tiempo cifrada con la clave de sesión, que prueba que el cliente tiene el ticket",
        "x": "Evita la repetición sin reenviar la contraseña.",
        "wrong": [
          "Un hash de la contraseña del usuario enviado al servicio",
          "Un certificado X.509 presentado por el cliente",
          "Un segundo ticket de concesión de tickets para el mismo servicio"
        ]
      },
      "34d1983f-4f6b-4223-8189-5d275f6ced6a": {
        "q": "¿Para qué se usa RADIUS?",
        "a": "AAA centralizado para acceso a la red",
        "x": "Basado en UDP; cifra solo la contraseña, no todo el paquete.",
        "wrong": [
          "SSO web entre aplicaciones SaaS",
          "Firmar y cifrar mensajes de correo, en breve",
          "Emitir certificados a dispositivos de red"
        ]
      },
      "a003d22d-7408-4ece-844f-7c3deb702272": {
        "q": "¿Qué es TACACS+ y en qué se diferencia de RADIUS?",
        "a": "AAA de Cisco para administración de dispositivos, basado en TCP",
        "x": "RADIUS combina autenticación y autorización; TACACS+ las mantiene distintas.",
        "wrong": [
          "Un estándar Wi-Fi, cómo se conectan los clientes inalámbricos, con este enfoque",
          "Idéntico a RADIUS pero sobre UDP",
          "Un protocolo VPN, que tuneliza tráfico a la oficina"
        ]
      },
      "84f23502-8ed5-4030-807a-f305b07c07f7": {
        "q": "¿RADIUS o TACACS+ para inicios de administración de routers?",
        "a": "TACACS+: autorización por comando en dispositivos de red",
        "x": "Usa RADIUS para acceso a la red (802.1X); TACACS+ para administración de dispositivos.",
        "wrong": [
          "RADIUS siempre, para todo tipo de inicio de sesión",
          "Ninguno; usa Telnet, es más simple y mucho más rápido",
          "Ambos están mal, usa cuentas locales en su lugar"
        ]
      },
      "8f1d6722-a5cf-494c-b72e-de22e11f7b58": {
        "q": "¿Qué es la fatiga MFA y cómo la detienes?",
        "a": "Los atacantes inundan con aprobaciones push hasta que el usuario acepta; deténla con coincidencia de números o MFA resistente al phishing",
        "x": "FIDO2/las llaves de acceso eliminan por completo el aviso de aprobación.",
        "wrong": [
          "Los usuarios olvidan contraseñas tras demasiados restablecimientos forzados; deténla con intervalos de restablecimiento más largos",
          "Demasiadas reglas de complejidad de contraseña; deténla eliminando requisitos de caracteres especiales",
          "Las páginas de inicio de sesión se ralentizan bajo carga; deténla con un CDN frente al IdP"
        ]
      },
      "8aab5e69-2d9b-4828-9ed7-772d0bb010b3": {
        "q": "¿Qué es SCIM?",
        "a": "Aprovisionamiento automatizado de usuarios entre aplicaciones SaaS",
        "x": "Impulsa la automatización de ingreso-movimiento-salida desde el proveedor de identidad.",
        "wrong": [
          "Una regla de cortafuegos, que bloquea o permite inicios SaaS",
          "Un formato de copia de seguridad, cómo se guardan las copias en disco",
          "Un cliente VPN, que tuneliza tráfico a la oficina"
        ]
      },
      "80f4d78b-d7cb-4d73-aef8-724b84f36185": {
        "q": "¿Cuál es el riesgo principal de SSO?",
        "a": "Una credencial comprometida desbloquea cada aplicación conectada",
        "x": "Protege el IdP con MFA resistente al phishing, acceso condicional y monitorización.",
        "wrong": [
          "Inicios de sesión más lentos, esperar más en cada inicio",
          "Demasiadas contraseñas, una por cada aplicación que usas",
          "Cifrado más débil, más fácil de romper para los atacantes"
        ]
      }
    }
  },
  "sec-architecture": {
    "title": "Arquitectura de seguridad",
    "summary": "Diseño seguro, nube, IoT/OT y protección de datos. (Dominio 3.0)",
    "cards": {
      "2eb33188-a7ce-4112-b66d-573568ca434a": {
        "q": "¿Cuáles son los tres estados de los datos?",
        "a": "En reposo, en tránsito, en uso",
        "x": "Cifra en reposo (disco), en tránsito (TLS); en uso se protege con enclaves seguros.",
        "wrong": [
          "Público, privado, secreto: los niveles de clasificación",
          "Caliente, tibio, frío: con qué frecuencia se accede a los datos",
          "Crudo, procesado, archivado: las etapas del pipeline"
        ]
      },
      "1565665d-922f-4bc4-ba8e-7e08282c0727": {
        "q": "¿Qué hace la tokenización?",
        "a": "Reemplaza datos sensibles con un token no sensible",
        "x": "Común para números de tarjeta; la correspondencia vive en una bóveda.",
        "wrong": [
          "Cifra los datos con AES para poder descifrarlos después",
          "Aplica hash a los datos para que nunca puedan recuperarse",
          "Comprime los datos antes de guardarlos"
        ]
      },
      "b80f35df-2645-483a-94c9-e83739bee43a": {
        "q": "¿Qué hace el enmascaramiento de datos?",
        "a": "Oculta parte de los datos, por ejemplo ****-1234",
        "x": "Usado para visualización y entornos que no son de producción.",
        "wrong": [
          "Borra datos, los elimina por completo del disco, en resumen",
          "Cifra datos, los cifra con una clave secreta, en la operación diaria",
          "Respalda datos, los copia a un lugar seguro"
        ]
      },
      "a109d399-1d73-4750-bad4-392e5c3a241d": {
        "q": "¿Qué hace DLP?",
        "a": "Bloquea que datos sensibles salgan de la organización",
        "x": "DLP en endpoint, red y nube.",
        "wrong": [
          "Bloquea todo el correo, nada entra ni sale",
          "Cifra discos, cifra todo lo guardado localmente",
          "Escanea archivos salientes en busca de malware"
        ]
      },
      "67a61bd8-de5d-4db1-98f9-aef561446982": {
        "q": "¿Cuál es el riesgo clave con los sistemas ICS/SCADA?",
        "a": "Sistemas viejos, difíciles de parchear, con disponibilidad crítica",
        "x": "Segmenta OT de las redes de TI.",
        "wrong": [
          "Demasiado cifrado, que ralentiza todo",
          "Demasiadas actualizaciones, que rompen cosas cada semana",
          "Siempre están alojados en la nube, nunca locales"
        ]
      },
      "a9f72fd3-ed5a-4cfe-b89f-0267eb657677": {
        "q": "¿Cuál es el beneficio de seguridad de la infraestructura como código?",
        "a": "Configuración consistente, revisable y repetible",
        "x": "Escanea las plantillas en busca de configuraciones incorrectas antes del despliegue.",
        "wrong": [
          "Elimina la necesidad de control de acceso en el pipeline",
          "Hace que los servidores corran más rápido en producción",
          "Reemplaza el registro, ya que cada cambio está en git"
        ]
      },
      "05ced832-7789-4a99-aa1e-24bcaef7b718": {
        "q": "¿Qué protege un WAF?",
        "a": "Aplicaciones web, en la capa 7",
        "x": "Bloquea inyección SQL, XSS y ataques similares.",
        "wrong": [
          "Redes inalámbricas, en la capa 2",
          "Resolutores DNS, en la capa 7",
          "Servidores físicos, a nivel de hardware"
        ]
      },
      "387dc1cd-55c9-4385-827a-ac918eedea28": {
        "q": "¿Por qué un IPS nuevo debería primero correr en modo IDS (solo monitorización) antes de empezar a bloquear?",
        "a": "Para eliminar falsos positivos: bloquear en línea con reglas sin ajustar puede descartar tráfico legítimo y causar interrupciones",
        "x": "Detección por firma, anomalía y comportamiento.",
        "wrong": [
          "Porque un IPS no puede bloquear hasta tener una licencia IDS",
          "Porque el modo IDS es solo para inalámbrico, nunca para redes cableadas",
          "Porque IPS e IDS son el mismo dispositivo, así que el modo no importa: un IPS en solo monitorización sigue bloqueando tráfico en línea, solo que sin registrarlo primero"
        ]
      },
      "889d13fe-1d13-4736-ae5b-a76ca97a6b58": {
        "q": "¿Qué es fail-open frente a fail-closed?",
        "a": "Permitir el tráfico ante una falla frente a bloquearlo",
        "x": "Los dispositivos de seguridad suelen fallar cerrados (fail-closed); los sistemas de seguridad vital fallan abiertos (fail-open).",
        "wrong": [
          "Dos marcas de cortafuegos, productos competidores en el mercado",
          "Modos VPN, túnel o transporte para acceso remoto",
          "Tipos de copia de seguridad, completa, incremental o diferencial"
        ]
      },
      "88fa28be-3d73-4dd8-85d9-c177fb34d485": {
        "q": "¿Qué es la alta disponibilidad?",
        "a": "Sistemas que siguen funcionando a pesar de fallas",
        "x": "Redundancia, clustering, balanceo de carga y conmutación por error.",
        "wrong": [
          "Velocidad máxima, el rendimiento más rápido posible",
          "Siempre cifrado, cada byte cifrado en reposo",
          "Copias de seguridad diarias tomadas cada noche, en esta red"
        ]
      },
      "fce0773c-c3e6-47b0-af8b-cd77880c4803": {
        "q": "¿Qué dice la regla de copia 3-2-1?",
        "a": "3 copias, 2 tipos de medio, 1 fuera del sitio, en conjunto",
        "x": "Mantén una copia fuera de línea o inmutable contra el ransomware.",
        "wrong": [
          "3 copias al día",
          "3 servidores, 2 sitios, 1 nube",
          "3 meses de retención"
        ]
      },
      "99b4209f-ecc7-49bf-8d2d-8ec0b30cb3da": {
        "q": "¿Qué es una arquitectura SASE?",
        "a": "Red y seguridad entregadas desde la nube",
        "x": "Secure Access Service Edge; SSE es el subconjunto solo de seguridad.",
        "wrong": [
          "Un sitio de respaldo, listo para tomar el relevo tras un desastre",
          "Un tipo de VLAN, que separa tráfico por puerto de switch",
          "Un producto SIEM, que recopila registros de todas partes"
        ]
      }
    }
  },
  "sec-ops": {
    "title": "Operaciones de seguridad",
    "summary": "Endurecimiento, gestión de vulnerabilidades, monitorización y respuesta a incidentes. (Dominio 4.0, 28 %)",
    "cards": {
      "aa087b23-ebd1-4039-938a-2f35de6b1428": {
        "q": "Dos vulnerabilidades puntúan CVSS 9,8, pero solo una está en la lista Known Exploited de CISA. ¿Cuál parcheas primero y por qué?",
        "a": "La de la lista KEV: CVSS mide gravedad, no si la falla realmente se está explotando",
        "x": "Prioriza con contexto: explotabilidad (por ejemplo CISA KEV) y valor del activo.",
        "wrong": [
          "No parchees ninguna: un 9,8 sin explotación no es un riesgo, porque CVSS solo mide gravedad y una falla que nadie explota puede esperar a la próxima ventana de parches",
          "Parchea primero la del número CVE más bajo",
          "Parchea ambas al mismo tiempo, así que el orden no importa"
        ]
      },
      "ded9fe84-1aaa-4451-bdda-4081b26cdab4": {
        "q": "¿En qué se diferencia un CVE de una puntuación CVSS?",
        "a": "Un CVE es el identificador público único de una vulnerabilidad conocida; una puntuación CVSS califica la gravedad de esa vulnerabilidad de 0 a 10, en esta arquitectura",
        "x": "Formato CVE-AAAA-NNNN, donde el número de secuencia tiene cuatro o más dígitos.",
        "wrong": [
          "Un CVE es una puntuación de gravedad; una puntuación CVSS es el identificador",
          "Un CVE es un kit de exploit; una puntuación CVSS es un parche del proveedor",
          "Un CVE y una puntuación CVSS son lo mismo con dos nombres: cada entrada CVE lleva su puntuación CVSS, así que el identificador y la puntuación se refieren al mismo registro"
        ]
      },
      "fc2509b3-5938-4b45-97a3-ccb5b30a615b": {
        "q": "¿Qué es un falso positivo en el escaneo?",
        "a": "Reportar una vulnerabilidad que no existe",
        "x": "Un falso negativo pierde una real, lo cual es peor.",
        "wrong": [
          "Perder una vulnerabilidad real",
          "Una falla encontrada correctamente",
          "Un zero-day"
        ]
      },
      "8dcc644f-1238-4d77-a097-e1ee6f6c0095": {
        "q": "¿Escaneo con credenciales o sin credenciales?",
        "a": "Con credenciales inicia sesión y ve mucho más detalle",
        "x": "Sin credenciales muestra la vista externa del atacante.",
        "wrong": [
          "Mismos resultados, sin diferencia entre ambos",
          "Sin credenciales es más preciso, ve el sistema real, en este flujo de trabajo",
          "Con credenciales es ilegal, prohibido por cada estándar"
        ]
      },
      "c8e229de-6fc6-4915-85cb-55c8e68a76f5": {
        "q": "Un SIEM marca un inicio de sesión sospechoso, pero nada bloquea el ataque. ¿Por qué el SIEM no lo detuvo?",
        "a": "Un SIEM agrega y correlaciona registros para detectar incidentes: no bloquea tráfico en línea; bloquear es trabajo de un IPS o cortafuegos",
        "x": "SOAR añade playbooks de respuesta automatizada.",
        "wrong": [
          "Porque el SIEM cifra los registros en lugar de inspeccionarlos",
          "Porque el SIEM reemplaza los agentes antivirus de endpoint",
          "Porque un SIEM solo guarda registros para cumplimiento y nunca los analiza: el inicio sospechoso queda en almacenamiento frío hasta que un auditor lo pide, meses después"
        ]
      },
      "5f6a00a5-badd-48fb-a9f2-13212c10f8c2": {
        "q": "¿Qué proporciona EDR?",
        "a": "Monitorización de comportamiento de endpoints, detección y respuesta",
        "x": "XDR extiende esto a red, nube e identidad.",
        "wrong": [
          "Filtrado de correo, que bloquea el phishing antes de la entrega",
          "Solo cifrado de disco, que cifra los datos guardados",
          "Enrutamiento de red, que envía paquetes al host destino correcto"
        ]
      },
      "562a20e0-d31d-4982-a829-f7ea84ae1020": {
        "q": "¿Cuáles son las fases clásicas de respuesta a incidentes de NIST (SP 800-61 Rev. 2)?",
        "a": "Preparación; Detección y análisis; Contención, erradicación y recuperación; Posterior al incidente, en la configuración habitual",
        "x": "La Rev. 2 fue reemplazada por SP 800-61 Rev. 3 (abril de 2025), que relaciona la respuesta a incidentes con las funciones de NIST CSF 2.0. Security+ SY0-701 enumera el mismo ciclo como preparación, detección, análisis, contención, erradicación, recuperación y lecciones aprendidas.",
        "wrong": [
          "Planificar; Hacer; Verificar; Actuar: el ciclo de mejora continua",
          "Identificar; Escanear; Explotar; Reportar: las etapas de la prueba de penetración",
          "Detección; Notificación; Restauración; Cierre: las etapas del ticket de mesa de servicio"
        ]
      },
      "36820513-cc56-4e40-85b4-b466377b17f4": {
        "q": "¿Cuál es la primera prioridad tras detectar ransomware en un host?",
        "a": "Contenerlo: aislar el host de la red",
        "x": "Preserva la evidencia; no apagues simplemente si importa el análisis forense de memoria.",
        "wrong": [
          "Pagar el rescate, esperando que los atacantes cumplan su palabra",
          "Reiniciar todo, todos los servidores al mismo tiempo",
          "Borrar registros, ocultar lo que hicieron los atacantes"
        ]
      },
      "51d1a03b-81ee-4dba-9e5f-bd1e5b35b141": {
        "q": "Llegas a un servidor en marcha y comprometido. ¿Qué evidencia recopilas primero y qué pasa si lo reinicias?",
        "a": "RAM y caché de CPU primero: la evidencia más volátil; reiniciarlo la destruye",
        "x": "Orden RFC 3227: registros y caché de CPU, memoria (RAM), sistemas de archivos temporales, disco, registros remotos y luego medios de archivo.",
        "wrong": [
          "Disco primero, luego RAM, trabajando desde lo más lento: la imagen de disco guarda la mayor evidencia, así que la capturas antes de que la memoria volátil desaparezca",
          "Copias de seguridad primero, restaurar sistemas antes de investigar",
          "Cualquier orden, lo que sea más conveniente"
        ]
      },
      "01843071-8667-4f98-8ae0-a65b609f00f4": {
        "q": "¿Qué documenta la cadena de custodia?",
        "a": "Quién manipuló la evidencia, cuándo y cómo",
        "x": "Requerida para que la evidencia sea admisible.",
        "wrong": [
          "La ruta de ataque, cómo se movieron los intrusos por los sistemas",
          "Reglas de cortafuegos, que bloquean o permiten flujos de tráfico",
          "Horarios de copia, cuándo se toman las copias cada noche"
        ]
      },
      "46fd59d5-094b-4572-80d8-5e33b308357c": {
        "q": "¿En qué se diferencia la caza de amenazas de clasificar alertas SIEM?",
        "a": "La caza de amenazas busca proactivamente amenazas que evadieron la detección; clasificar alertas solo reacciona a lo que el SIEM ya marcó",
        "x": "Guiada por hipótesis, a menudo relacionada con MITRE ATT&CK.",
        "wrong": [
          "La caza de amenazas espera alertas SIEM y las clasifica",
          "La caza de amenazas ejecuta escaneos antivirus programados",
          "La caza de amenazas es prueba de penetración contra sistemas de producción: los cazadores atacan el entorno real para encontrar las amenazas que el SIEM perdió y luego reportan lo que rompieron"
        ]
      },
      "0692719f-8f02-4f6a-9ae8-87552d779770": {
        "q": "¿En qué se diferencia un ejercicio de mesa de una prueba real de conmutación?",
        "a": "Un ejercicio de mesa es un recorrido basado en discusión de un escenario; una prueba real de conmutación realmente cambia los sistemas al sitio de recuperación",
        "x": "Barato y eficaz para probar planes y roles.",
        "wrong": [
          "Un ejercicio de mesa es una conmutación real al sitio de recuperación",
          "Un ejercicio de mesa es un ataque de equipo rojo, adversarios probando defensas en vivo: el equipo ataca el sitio de recuperación mientras todos miran, para ver si el plan de conmutación se sostiene",
          "Un ejercicio de mesa es una revisión de código, leer cada línea a ojo"
        ]
      }
    },
    "puzzles": {
      "3edf16b3-8905-46a4-bbce-51a40b3fc2b0": {
        "prompt": "Ordena las fases de respuesta a incidentes de NIST SP 800-61r2.",
        "x": "Las lecciones de la actividad posterior al incidente alimentan la preparación.",
        "items": [
          "Preparación",
          "Detección y análisis",
          "Contención, erradicación y recuperación",
          "Actividad posterior al incidente"
        ]
      },
      "09c634b9-2562-46e8-a71f-8267ef7de762": {
        "prompt": "Recopila evidencia en orden de volatilidad, la más volátil primero.",
        "x": "Captura lo que desaparece primero antes de que se pierda.",
        "items": [
          "Registros y caché de CPU",
          "RAM",
          "Archivos swap / temporales",
          "Disco",
          "Registros remotos",
          "Medios de archivo"
        ]
      }
    }
  },
  "sec-governance": {
    "title": "Gobernanza, riesgo y cumplimiento",
    "summary": "Gestión de riesgos, políticas, terceros y auditorías. (Dominio 5.0, 20 %)",
    "cards": {
      "07f3d839-14d1-4a61-9b9c-7eec3b8ca7f4": {
        "q": "¿Cuál es la fórmula de la expectativa de pérdida anualizada (ALE)?",
        "a": "ALE = SLE × ARO",
        "x": "SLE = valor del activo × factor de exposición.",
        "wrong": [
          "ALE = SLE + ARO (en este caso)",
          "ALE = AV × ARO",
          "ALE = SLE / ARO (en el uso diario)"
        ]
      },
      "053dc783-992e-4b9b-89fa-ab5d68f63f96": {
        "q": "Activo de $100 mil, factor de exposición del 25 %. ¿Cuál es el SLE?",
        "a": "$25 000",
        "x": "SLE = AV × EF.",
        "wrong": [
          "$75 000 (para este sistema)",
          "$100 000",
          "$4 000"
        ]
      },
      "3febe0ea-dc51-4356-aa31-fa7eb6cdf6b1": {
        "q": "¿Cuáles son las cuatro respuestas al riesgo?",
        "a": "Aceptar, evitar, transferir, mitigar",
        "x": "Comprar ciberseguro es transferir.",
        "wrong": [
          "Ignorar, borrar, ocultar, reportar",
          "Planificar, hacer, verificar, actuar, en condiciones estándar",
          "Detectar, negar, retrasar, defender, para este fin"
        ]
      },
      "a3c79655-d313-4888-b905-c65a7ec0594b": {
        "q": "¿Qué es el apetito de riesgo?",
        "a": "El riesgo que una organización está dispuesta a aceptar",
        "x": "La tolerancia es la variación aceptable a su alrededor.",
        "wrong": [
          "El número total de riesgos, contados en todo el entorno, en este escenario",
          "El presupuesto de seguro, lo que cuestan las primas cada año",
          "El umbral CVSS, la puntuación que activa la acción"
        ]
      },
      "ee61629c-f21b-4b0e-ad6f-bb1666aefbee": {
        "q": "¿Qué es un registro de riesgos?",
        "a": "Riesgos identificados, dueños, calificaciones y respuestas",
        "x": "Un documento vivo revisado regularmente.",
        "wrong": [
          "Una lista de contraseñas, cada credencial en un solo lugar, en el caso presente",
          "Un registro de cortafuegos, cada conexión bloqueada registrada",
          "Solo un inventario de activos, cada dispositivo enumerado, tal como se indica aquí"
        ]
      },
      "dc48229e-2108-4c9e-9066-a3ce7697b08c": {
        "q": "¿Política, estándar o procedimiento?",
        "a": "Política = qué y por qué; estándar = detalles obligatorios; procedimiento = cómo, paso a paso",
        "x": "Las directrices son recomendaciones, no obligatorias.",
        "wrong": [
          "Son lo mismo en diferentes longitudes",
          "El procedimiento es el nivel más alto; la política da los pasos",
          "Los estándares son consejos opcionales; las políticas son sugerencias"
        ]
      },
      "0f711c29-fec8-4fb5-955d-22270e1284b2": {
        "q": "¿Qué es un MSA frente a un SOW?",
        "a": "Términos marco frente al trabajo específico por hacer",
        "x": "El SLA fija niveles de servicio; el NDA protege la confidencialidad; el MOU es menos formal.",
        "wrong": [
          "Dos tipos de malware, virus y troyanos juntos",
          "Un MSA y un SOW son el mismo documento",
          "Informes de auditoría, hallazgos de una revisión externa"
        ]
      },
      "331aa776-ea13-4674-8f28-00cb7d1b3519": {
        "q": "¿Qué regula el GDPR?",
        "a": "Datos personales de personas en la UE",
        "x": "Notificación de brecha en 72 horas; multas de hasta el 4 % de la facturación global.",
        "wrong": [
          "Historiales de salud de EE. UU., protegidos por HIPAA en su lugar",
          "Solo datos de tarjetas de crédito, nada sobre otras personas",
          "Secretos de gobierno, documentos y planes clasificados"
        ]
      },
      "e2f5ed75-7716-4424-adcb-c2ceb4dc60b5": {
        "q": "¿Qué protege PCI DSS?",
        "a": "Datos de tarjetas de pago",
        "x": "Un estándar de la industria, no una ley.",
        "wrong": [
          "Historiales de salud",
          "Datos personales de la UE, protegidos por las reglas del GDPR",
          "Registros de estudiantes (en esta plataforma)"
        ]
      },
      "bce5b7fc-9504-4eae-81e4-0f54c17b3ffa": {
        "q": "¿Dueño de datos o custodio de datos?",
        "a": "El dueño es responsable y clasifica; el custodio protege",
        "x": "El encargado del tratamiento procesa datos en nombre del responsable.",
        "wrong": [
          "El mismo rol, una persona haciendo ambos trabajos a la vez",
          "El custodio es responsable, responde por cada brecha que ocurre",
          "El dueño hace copias de seguridad, copia datos cada noche"
        ]
      },
      "185f3baf-edf2-445f-8f92-d804cf865045": {
        "q": "¿Qué muestra un informe SOC 2 Tipo II?",
        "a": "Los controles operaron eficazmente durante un período",
        "x": "El Tipo I verifica el diseño en un solo momento.",
        "wrong": [
          "Los controles se diseñaron correctamente en un solo día",
          "Los estados financieros de la empresa son exactos",
          "Los resultados de una prueba de penetración externa, en un despliegue habitual"
        ]
      },
      "2183a46d-a1fe-4df2-b7d2-0aee68525715": {
        "q": "¿Qué determina un BIA (análisis de impacto en el negocio)?",
        "a": "Funciones críticas y el impacto de perderlas",
        "x": "Base de la planificación de continuidad del negocio.",
        "wrong": [
          "Qué reglas de cortafuegos ajustar primero",
          "Qué sistemas puede cubrir una prueba de penetración",
          "Cómo se presupuestan los salarios entre departamentos"
        ]
      }
    },
    "puzzles": {
      "be0c0c34-1430-45cf-872b-fd3d11325981": {
        "prompt": "Un servidor de $200 000 tiene un factor de exposición del 40 %. ¿Cuál es el SLE en dólares?",
        "x": "SLE = valor del activo × factor de exposición = 200 000 × 0,4 = $80 000."
      },
      "b4233e3d-e404-414e-b7cc-36a737c16c0a": {
        "prompt": "Con ese SLE de $80 000 y un ARO de 0,5 (una vez cada dos años), ¿cuál es el ALE?",
        "x": "ALE = SLE × ARO = 80 000 × 0,5 = $40 000 al año. Controles que cuestan más que eso al año son difíciles de justificar."
      }
    }
  },
  "sec-ai-apps": {
    "title": "Seguridad de aplicaciones e IA",
    "summary": "Codificación segura, ataques web y amenazas de IA (nuevo en SY0-801).",
    "cards": {
      "2e14b583-ac27-49e3-81c8-b04095f69a9b": {
        "q": "Un formulario de inicio de sesión construye su consulta pegando el nombre de usuario directamente en la cadena SQL. Un atacante entra como admin sin contraseña. ¿Qué falla explotó?",
        "a": "Inyección SQL: SQL malicioso introducido por entrada sin sanitizar y ejecutado por la base de datos",
        "x": "Corrige con consultas parametrizadas: nunca concatenes entrada del usuario en SQL.",
        "wrong": [
          "Cross-site scripting: la página de inicio refleja el nombre de usuario en la página, así que un script en el nombre se ejecuta en el navegador del siguiente visitante",
          "Falsificación de solicitud entre sitios, forjar una solicitud desde un navegador con sesión iniciada",
          "Un desbordamiento de búfer, escribir más allá de los límites de un búfer de memoria"
        ]
      },
      "6ca6e08f-629a-453c-a04e-9e67843e3212": {
        "q": "Un campo de comentarios en un foro permite a un atacante guardar un script que se ejecuta en el navegador de cada visitante. ¿Qué vulnerabilidad es esta?",
        "a": "Cross-site scripting (XSS): scripts inyectados para ejecutarse en navegadores de otros usuarios; corrige con codificación de salida y una Content Security Policy",
        "x": "Corrige con codificación de salida y una Content Security Policy.",
        "wrong": [
          "Forjar solicitudes desde una víctima, usando su sesión iniciada: el campo de comentarios envía una solicitud de transferencia como la víctima, así que el foro gasta el dinero de la víctima",
          "Inyectar SQL, introducir código en consultas de base de datos",
          "Secuestrar DNS, redirigir usuarios a sitios falsos"
        ]
      },
      "0d77163b-45b1-4f42-9382-57a0ebe9e41f": {
        "q": "Una víctima visita una página maliciosa mientras tiene sesión en su banco y la página envía silenciosamente una solicitud de transferencia. ¿Qué ataque es este?",
        "a": "CSRF: engañar al navegador de un usuario con sesión para que envíe una solicitud no deseada; corrige con tokens anti-CSRF y cookies SameSite",
        "x": "Corrige con tokens anti-CSRF y cookies SameSite.",
        "wrong": [
          "Inyectar script que se ejecuta en navegadores de otros usuarios: la página maliciosa guarda un script en el campo de comentarios del banco y se ejecuta después para cada visitante",
          "Robar contraseñas con una página de phishing",
          "Desbordar un búfer para ejecutar código inyectado"
        ]
      },
      "c8506f72-dd0e-4b72-a5fe-70e35eb28b17": {
        "q": "¿Por qué escribir en un lenguaje seguro en memoria como Rust o Python evita la mayoría de los desbordamientos de búfer?",
        "a": "Los lenguajes seguros en memoria verifican límites automáticamente, así que el código no puede escribir más allá de los límites de un búfer para corromper memoria o secuestrar la ejecución",
        "x": "Mitigado por lenguajes seguros en memoria, ASLR y DEP.",
        "wrong": [
          "Porque los lenguajes seguros en memoria no usan búferes",
          "Porque los desbordamientos de búfer solo ocurren en discos llenos: cuando el disco se llena, el programa no tiene dónde escribir, así que escribe más allá de los límites del búfer",
          "Porque los desbordamientos de búfer solo ocurren en bases de datos SQL"
        ]
      },
      "72a503de-2bdc-426a-86ed-dea9bf9e344e": {
        "q": "¿Qué es la validación de entradas?",
        "a": "Verificar tipo, longitud y formato de la entrada",
        "x": "Valida en el servidor; las verificaciones del cliente se evitan fácilmente.",
        "wrong": [
          "Cifrar la entrada, cifrarla antes de guardarla",
          "Registrar la entrada, grabar todo lo que escriben los usuarios",
          "Aplicar hash a la entrada, convertirla en un resumen fijo"
        ]
      },
      "0c8ce493-b193-44ad-8c89-cf739f1cbd5d": {
        "q": "¿Para qué es la firma de código?",
        "a": "Para probar que el software vino del editor sin alterar",
        "x": "Protege la cadena de suministro y a los usuarios.",
        "wrong": [
          "Para cifrar el código y que no pueda leerse",
          "Para que el código corra más rápido tras instalar",
          "Para ofuscar el código contra ingeniería inversa"
        ]
      },
      "a717af53-aa1a-4e44-bfe8-ef56ef16ed80": {
        "q": "¿Qué es SAST frente a DAST?",
        "a": "Análisis estático del código fuente frente a prueba dinámica de una aplicación en ejecución",
        "x": "Usa ambos en CI/CD.",
        "wrong": [
          "Dos nombres para el mismo escaneo",
          "DAST lee el código fuente; SAST prueba la aplicación en ejecución",
          "SAST ataca producción; DAST corre en una laptop"
        ]
      },
      "86fa5e6d-1de6-4755-b635-78684e096bb0": {
        "q": "¿Qué es la inyección de prompt?",
        "a": "Entrada que sobrescribe las instrucciones de un LLM",
        "x": "OWASP LLM01. La inyección indirecta oculta instrucciones en documentos o páginas web.",
        "wrong": [
          "Inyección SQL en una base de datos de IA",
          "Sobrecargar una GPU",
          "Robar pesos del modelo"
        ]
      },
      "382ee1f0-044b-4619-b486-80b28038b0de": {
        "q": "¿Qué es el envenenamiento de datos?",
        "a": "Corromper datos de entrenamiento para manipular un modelo",
        "x": "Controla la procedencia e integridad de los datos de entrenamiento.",
        "wrong": [
          "Cifrar datos de entrenamiento, cifrarlos antes de entrenar",
          "Borrar registros, ocultar lo que hicieron los atacantes, en la mayoría de los casos",
          "Un DDoS al modelo, inundarlo de solicitudes"
        ]
      },
      "e34c3761-7210-4c2a-b749-ec19d289e439": {
        "q": "¿Por qué la agencia excesiva es un riesgo en agentes de IA?",
        "a": "Un agente manipulado con herramientas amplias actúa dañinamente",
        "x": "Limita herramientas y permisos; exige aprobación humana para acciones de alto impacto.",
        "wrong": [
          "Los agentes responden demasiado lento para uso en tiempo real, en general",
          "Los agentes usan demasiada memoria en el servidor",
          "Los agentes no pueden escribir ningún registro de auditoría"
        ]
      },
      "e1bc0a79-1a88-4eee-bf9e-57c9adfd2aef": {
        "q": "¿Qué es una amenaza habilitada por IA cubierta por objetivos más nuevos de Security+?",
        "a": "Deepfakes y phishing generado por IA a escala",
        "x": "Verifica solicitudes fuera de banda; capacita al personal sobre medios sintéticos.",
        "wrong": [
          "Antivirus más rápido, que escanea archivos en milisegundos",
          "Agotamiento de IPv6, quedarse sin direcciones, en sí",
          "Intervención de fibra, empalmar cables para escuchar"
        ]
      },
      "07249447-b808-4c14-bef9-d1d42b078595": {
        "q": "¿Qué es un SBOM?",
        "a": "Una lista de materiales de software: un inventario de componentes",
        "x": "Te permite encontrar rápido los sistemas afectados cuando cae un CVE de una biblioteca.",
        "wrong": [
          "Un horario de copias para servidores de build",
          "Un informe de facturación del proveedor de nube",
          "Una política de cortafuegos para el pipeline de build"
        ]
      }
    }
  }
};
