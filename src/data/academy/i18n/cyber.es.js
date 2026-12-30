// Traducción al español neutro, registro « tú », de los mazos Cyber
// Cyber (cy-frameworks … cy-malware, luego cy-threat-intel,
// cy-detection-labs y cy-vulns, luego cy-cloud-arch …
// secplus-soc-scenarios, luego secplus-hardening-vuln …
// secplus-thirdparty-scenarios: 31 mazos, 846 tarjetas,
// 1 rompecabezas) — cuarta entrega de contenido de tarjetas
// (2026-12-17), tras los mazos gratuitos, Security+ y CISSP, más
// los tramos del 2026-12-21 (60, 213 y luego 200 tarjetas) y del
// 2026-12-22 (191 tarjetas, Cyber completo 37/37 lecciones;
// cy-threat-actors/cy-malware y cy-crypto/cy-concepts ya estaban
// traducidos). Opciones equilibradas en
// longitud: en el tramo del 2026-12-22, el rango de longitud de
// la correcta es casi uniforme (46/48/49/48 de más larga a más
// corta).
// cy-linux ya estaba traducido (mazo gratuito). FUENTE DE AUTORÍA
// ÚNICAMENTE: la lee scripts/export-content.mjs vía cardsI18n.js;
// nunca importarla desde el código de la aplicación (las respuestas
// premium no deben entrar en el paquete público). Regla del UUID
// compartido: cada traducción recubre el UUID inglés de la misma
// tarjeta/rompecabezas (el progreso se clavea por UUID), nunca un
// UUID nuevo ni un rev aumentado. Comandos, rutas, siglas y nombres
// de tácticas de examen quedan en inglés
// (docs/LOCALIZATION-GLOSSARY.md).
// Authoring source only — exporter-read; shared-UUID overlays, see cardsI18n.js.
export default {
  "cy-frameworks": {
    "title": "Marcos de referencia: ATT&CK, Kill Chain, CSF",
    "summary": "Los mapas compartidos que usan los defensores para razonar sobre los ataques.",
    "cards": {
      "f2d7509b-c0ed-40d9-b5c7-380d73ed8092": {
        "q": "Un informe de incidente dice que el atacante usó T1059.001 (PowerShell). ¿Qué marco te permite consultar qué significa esa técnica?",
        "a": "MITRE ATT&CK: una base de conocimiento de tácticas, técnicas y procedimientos de adversarios, cada uno con un identificador",
        "x": "Las tácticas son el «por qué» (la meta); las técnicas son el «cómo».",
        "wrong": [
          "Un sistema de puntuación que califica la gravedad de las vulnerabilidades de 0 a 10: cada identificador de técnica corresponde a una puntuación de gravedad, así que T1059.001 te dice qué tan grave es el abuso de PowerShell",
          "Una lista de los riesgos más críticos de las aplicaciones web",
          "Un catálogo de contramedidas defensivas"
        ]
      },
      "7746e4f7-cb4d-4653-9324-2330945e7e19": {
        "q": "¿Qué táctica de ATT&CK cubre conseguir un primer punto de apoyo?",
        "a": "Initial Access",
        "x": "Por ejemplo, phishing, explotar aplicaciones expuestas a Internet, cuentas válidas.",
        "wrong": [
          "Execution",
          "Persistence",
          "Reconnaissance (en un uso corriente)"
        ]
      },
      "6dfdb1ad-721e-46c8-b756-2ac2705448dc": {
        "q": "¿Qué táctica de ATT&CK cubre permanecer en un sistema tras un reinicio?",
        "a": "Persistence",
        "x": "Por ejemplo, tareas programadas, claves Run, cuentas nuevas.",
        "wrong": [
          "Discovery",
          "Collection",
          "Impact"
        ]
      },
      "b59fea18-156c-48f1-a5a3-b784f52a63a8": {
        "q": "¿Qué táctica de ATT&CK cubre moverse a otros hosts?",
        "a": "Lateral Movement",
        "x": "Por ejemplo, RDP, SMB y sus recursos compartidos de administración, pass-the-hash.",
        "wrong": [
          "Privilege Escalation",
          "Initial Access (la variante habitual)",
          "Reconnaissance (la forma estándar)"
        ]
      },
      "3e53af6e-810e-431b-a447-0619929c6485": {
        "q": "¿Primera fase de la Cyber Kill Chain de Lockheed Martin?",
        "a": "Reconocimiento",
        "x": "Reconocimiento, preparación del arma, entrega, explotación, instalación, C2, acciones sobre los objetivos.",
        "wrong": [
          "Entrega",
          "Explotación",
          "Preparación del arma"
        ]
      },
      "3c900bfe-bafa-41ba-98e4-1988efe17c62": {
        "q": "¿Cuáles son las funciones del NIST CSF 2.0?",
        "a": "Gobernar, identificar, proteger, detectar, responder, recuperar",
        "x": "El CSF 2.0 (2024) agregó la función Gobernar.",
        "wrong": [
          "Planificar, hacer, verificar, actuar, en el marco de la operación diaria, sobre esta base",
          "Identificar, proteger, detectar, responder, recuperar, sin ninguna función nueva agregada",
          "Prevenir, detectar, corregir"
        ]
      },
      "dd377f4c-474d-424e-bb4f-795616d5a063": {
        "q": "¿Qué conecta el modelo Diamond?",
        "a": "El adversario, la capacidad, la infraestructura, la víctima",
        "x": "Se usa en el análisis de inteligencia de amenazas.",
        "wrong": [
          "Las personas, los procesos y la tecnología, para la mayoría de las cargas de trabajo",
          "El actor de amenaza, la vulnerabilidad, el impacto y la probabilidad",
          "La amenaza, la vulnerabilidad y el impacto, de acuerdo con la práctica habitual"
        ]
      },
      "4f17a3e6-d4ee-4c16-ab46-75e1031d6379": {
        "q": "¿Qué es la Pyramid of Pain?",
        "a": "Los tipos de indicadores de compromiso (IoC) ordenados según cuánto duele al atacante que se los bloqueen",
        "x": "Los hashes y las direcciones IP son triviales de cambiar; las TTP son las más difíciles.",
        "wrong": [
          "Una clasificación de familias de ransomware por impacto",
          "Un gráfico que convierte las puntuaciones base CVSS en niveles de riesgo para el negocio",
          "Un modelo del esfuerzo del atacante por fase de la kill chain"
        ]
      },
      "255612bc-0124-46d8-bd25-c66b284190f6": {
        "q": "¿Qué son STIX y TAXII?",
        "a": "Un formato y un transporte para compartir inteligencia de amenazas",
        "x": "Permiten que las herramientas intercambien IoC automáticamente.",
        "wrong": [
          "Un lenguaje de consulta para buscar en los datos de un SIEM, en la implementación habitual",
          "Un par de fuentes de amenazas de código abierto, en circunstancias ordinarias",
          "Un protocolo para enviar reglas de bloqueo desde un SIEM a los cortafuegos"
        ]
      },
      "8549766d-750e-4530-b04f-663b56330d5e": {
        "q": "¿Qué es un equipo morado (purple team)?",
        "a": "Los equipos rojo y azul trabajando juntos para mejorar la detección",
        "x": "Atacar, observar la detección, ajustar, repetir.",
        "wrong": [
          "Un equipo interno que audita las reglas de detección contra la política escrita",
          "Un equipo rojo externo contratado una vez al año, en los supuestos habituales",
          "El equipo de comunicaciones durante una brecha"
        ]
      },
      "590d95c6-336c-4adc-8ca1-230cc868984f": {
        "q": "¿Qué es OSINT?",
        "a": "Inteligencia de fuentes disponibles públicamente",
        "x": "Buscadores, redes sociales, DNS, registros de transparencia de certificados.",
        "wrong": [
          "Inteligencia obtenida de fuentes clasificadas, en una configuración típica",
          "Inteligencia comprada en mercados de la dark web, en sí",
          "Inteligencia de personas internas del objetivo, como regla general"
        ]
      }
    },
    "puzzles": {
      "097ec9df-7189-4090-ba04-b5f755b8d99b": {
        "prompt": "Ordena la Cyber Kill Chain de Lockheed Martin.",
        "x": "Rompe cualquier eslabón y la intrusión fracasa. Cuanto antes lo rompas, más barato sale.",
        "items": [
          "Reconocimiento",
          "Preparación del arma",
          "Entrega",
          "Explotación",
          "Instalación",
          "Comando y control",
          "Acciones sobre los objetivos"
        ]
      }
    }
  },
  "cy-crypto": {
    "title": "Criptografía a fondo",
    "summary": "Intercambio de claves, certificados, PKI y tipos de cifrado. (Dominio 1.4)",
    "cards": {
      "b0088e79-42a7-499b-adac-bbc90329c910": {
        "q": "Dos partes necesitan un secreto compartido por un canal público. ¿Qué algoritmo?",
        "a": "El intercambio de claves Diffie-Hellman",
        "x": "Cada lado combina su valor privado con el valor público del otro para derivar el mismo secreto; quien escucha no puede.",
        "wrong": [
          "El cifrado RSA",
          "SHA-256",
          "La envoltura de claves AES"
        ]
      },
      "0dd4bc87-da81-4761-9d7a-788f8186e47a": {
        "q": "¿Qué es un sobre digital?",
        "a": "Un mensaje cifrado con una clave simétrica rápida, que a su vez se cifra de forma asimétrica",
        "x": "Enfoque híbrido: la velocidad de lo simétrico más la distribución de claves de lo asimétrico.",
        "wrong": [
          "Un mensaje firmado con la clave privada del remitente y enviado dentro de una sesión TLS",
          "Un mensaje con hash antes de enviarse",
          "Un mensaje enviado por un túnel VPN cifrado"
        ]
      },
      "751f57b3-5d80-4d1e-99a4-9bcd5e1193ea": {
        "q": "¿Certificados DV, OV y EV?",
        "a": "DV prueba el control del dominio; OV también verifica la organización; EV agrega la verificación más estricta",
        "x": "DV se comprueba con un desafío por DNS, HTTP o correo electrónico. Una validación mayor significa más garantía de identidad, pero los tres cifran igual.",
        "wrong": [
          "Tres longitudes de clave: 2048, 3072 y 4096 bits",
          "Tres algoritmos de hash usados para firmar el certificado",
          "Tres niveles de servicio que cambian la velocidad de TLS"
        ]
      },
      "fc516ac3-8a56-4db0-953b-5f1a2d6bbd5c": {
        "q": "¿Cuándo es un certificado comodín (wildcard) la opción correcta?",
        "a": "Muchos subdominios de un mismo dominio, por ejemplo *.example.com",
        "x": "Una sola clave comodín comprometida afecta a todos los subdominios: limita el alcance del riesgo.",
        "wrong": [
          "Varios nombres de dominio sin relación que deben compartir un certificado",
          "Proteger servicios a los que se llega por dirección IP, en un entorno de producción típico",
          "Firmar versiones de software"
        ]
      },
      "28a40ccd-e9c6-48db-9cf6-49d6dfb32d57": {
        "q": "¿Cuándo es un certificado SAN mejor que uno comodín?",
        "a": "Varios nombres de dominio distintos en un solo certificado",
        "x": "SAN enumera cada nombre explícitamente; el comodín solo cubre los subdominios de un dominio.",
        "wrong": [
          "Cuando necesitas cubrir todos los subdominios de un solo nombre de dominio",
          "Cuando necesitas cifrar correo electrónico, en la mayoría de los entornos",
          "Cuando necesitas cifrar un disco"
        ]
      },
      "0cb1f08e-645e-482b-b7a0-b8364f590717": {
        "q": "¿Cuál es el riesgo de un certificado autofirmado en producción?",
        "a": "Ningún tercero de confianza lo avala",
        "x": "Está bien para pruebas; producción necesita una cadena de CA de confianza.",
        "wrong": [
          "No puede cifrar el tráfico (la forma convencional)",
          "Vence en 24 horas",
          "No puede usar claves de más de 1024 bits"
        ]
      },
      "77f9ea16-d2da-4e36-87c4-18b36fbb147e": {
        "q": "¿Qué significa la custodia de claves (key escrow)?",
        "a": "Un tercero de confianza guarda una copia de las claves de cifrado para recuperación",
        "x": "Permite recuperar datos, pero crea un objetivo de alto valor.",
        "wrong": [
          "Destruir las claves viejas según un calendario",
          "Dividir una clave entre dos custodios para que ninguno pueda usarla solo",
          "Envolver una clave con una segunda clave"
        ]
      },
      "d7c7905d-3d57-4cf1-a899-006e06331bd5": {
        "q": "¿HSM y TPM, en una línea cada uno?",
        "a": "HSM: hardware dedicado que guarda claves y hace criptografía para muchos sistemas; TPM: un chip que vincula las claves a un solo equipo",
        "x": "Los HSM (equipos de red o tarjetas PCIe) sirven a muchos sistemas; los TPM anclan la integridad de arranque y el cifrado de disco de una sola máquina.",
        "wrong": [
          "HSM: un chip en una sola placa base; TPM: un equipo de red compartido",
          "Ambos son almacenes de claves por software con API distintas",
          "El HSM maneja el cifrado de disco; el TPM descarga TLS"
        ]
      },
      "742bc26a-600b-459b-8c27-58dae88ad3f2": {
        "q": "¿Cifrado por bloques o cifrado por flujo?",
        "a": "Los cifrados por bloques cifran trozos de tamaño fijo; los de flujo cifran bit a bit",
        "x": "AES es un cifrado por bloques; RC4 (obsoleto) era de flujo.",
        "wrong": [
          "Los cifrados por bloques cifran bit a bit; los de flujo usan trozos fijos",
          "Los cifrados por bloques no necesitan IV; los de flujo siempre sí",
          "Los cifrados de flujo siempre son más fuertes que los de bloques"
        ]
      },
      "b2f3d564-cc07-431a-bb0b-46ed52cce6b3": {
        "q": "¿Por qué preferir AES-GCM sobre AES-CBC?",
        "a": "GCM agrega cifrado autenticado",
        "x": "CBC solo necesita un HMAC aparte para detectar alteraciones.",
        "wrong": [
          "GCM usa una clave más larga que CBC",
          "CBC es más rápido e igual de seguro",
          "CBC ya detecta alteraciones gracias a su relleno"
        ]
      },
      "cfe079e5-a814-4e0a-9889-1930c64a6a44": {
        "q": "Hashing y cifrado: ¿cuál es la diferencia fundamental?",
        "a": "El hashing es unidireccional y no tiene clave; el cifrado es reversible con una clave",
        "x": "No puedes «descifrar» un hash: solo puedes recalcularlo y compararlo.",
        "wrong": [
          "El hashing usa una clave pública para firmar; el cifrado usa una privada para ocultar, en esta arquitectura",
          "Ambos son reversibles con la clave correcta",
          "El cifrado es unidireccional; el hashing es reversible, para la mayoría de las cargas de trabajo, en uso normal"
        ]
      },
      "3b6ce132-71ff-40d6-bd7b-da4f6a622000": {
        "q": "¿Cuáles son los pasos para crear una firma digital?",
        "a": "Calcular el hash del mensaje y luego firmar el hash con la clave privada del remitente",
        "x": "Con RSA esto suele describirse como cifrar el hash. La verificación usa la clave pública del remitente, vuelve a calcular el hash del mensaje y compara.",
        "wrong": [
          "Cifrar el mensaje con la clave pública del destinatario y luego calcular el hash del texto cifrado",
          "Calcular el hash del mensaje dos veces con algoritmos distintos, en condiciones normales de operación",
          "Firmar el hash con la clave pública del remitente"
        ]
      },
      "96df2fd9-b6f4-43f6-be1d-3f197ac8c567": {
        "q": "Un navegador confía en el certificado de un sitio web. ¿Qué verificó en realidad?",
        "a": "La cadena completa: la hoja firmada por el intermedio, el intermedio por una raíz de confianza",
        "x": "Cualquier ruptura —vencido, nombre incorrecto, raíz no confiable— dispara una advertencia.",
        "wrong": [
          "Que el sitio usa la versión más reciente de TLS",
          "Que la dirección IP del servidor coincide con el DNS",
          "Que el sitio no tiene vulnerabilidades conocidas y usa la versión más reciente de TLS"
        ]
      },
      "ffa480b8-ba2b-414b-979f-e2d00f625934": {
        "q": "¿Qué pasa si una CA raíz se ve comprometida?",
        "a": "Todos los certificados que encadenan hasta ella dejan de ser confiables de golpe",
        "x": "Las claves raíz viven sin conexión en HSM precisamente porque el radio de impacto es total.",
        "wrong": [
          "Solo se ven afectados los certificados emitidos después de la fecha del compromiso",
          "Solo se ve afectado el sitio web de la propia raíz",
          "Nada, mientras los intermedios sigan siendo válidos, en condiciones normales de operación, por este medio"
        ]
      },
      "d472ce2a-4667-4b6c-8adf-f82843267d72": {
        "q": "¿Por qué las CA usan certificados intermedios?",
        "a": "Para mantener la clave raíz sin conexión: los intermedios firman los certificados del día a día",
        "x": "Un intermedio comprometido puede revocarse sin reemplazar la raíz.",
        "wrong": [
          "Para acelerar los apretones de manos TLS",
          "Para permitir claves más cortas en los certificados hoja que en la raíz",
          "Para evitar pagar las cuotas del programa raíz"
        ]
      },
      "d7401488-d192-477c-ba43-3d660487efc0": {
        "q": "Tu aplicación fija el certificado de su servidor de API, luego el servidor rota su certificado y la aplicación se rompe. ¿Qué compromiso creó la fijación?",
        "a": "La fijación derrota los ataques de CA maliciosas al aceptar solo un certificado específico, pero la aplicación se rompe cuando ese certificado rota",
        "x": "Derrota los ataques de CA maliciosas, pero se rompe cuando el certificado fijado rota.",
        "wrong": [
          "La fijación confía en cualquier certificado que acepte el almacén de confianza del sistema operativo: la aplicación fija todo el almacén en vez de un certificado, así que la rotación nunca la rompe",
          "La fijación desactiva la validación de certificados para pruebas",
          "La fijación guarda el certificado en caché para acelerar los apretones de manos"
        ]
      },
      "efc14c96-aafe-4bb7-849e-671f0f107095": {
        "q": "¿Cada cuánto deben rotarse las claves de cifrado?",
        "a": "Según un calendario definido, e inmediatamente ante una sospecha de compromiso o la salida de un empleado",
        "x": "La rotación limita cuántos datos protege una sola clave.",
        "wrong": [
          "Solo cuando la clave vence",
          "Nunca, mientras la clave sea lo bastante larga y esté guardada en un HSM",
          "Una vez cada diez años"
        ]
      },
      "98d424e5-5461-40ea-bdb2-b7326c7d7e92": {
        "q": "RSA-2048 contra ECC P-256: ¿cuál es más fuerte por bit?",
        "a": "ECC: una curva de 256 bits rivaliza con RSA-3072 con mucho menos cómputo",
        "x": "ECC conviene a los celulares y a los equipos con recursos limitados.",
        "wrong": [
          "RSA: las claves basadas en factorización son más fuertes, bit a bit, que cualquier curva",
          "Son iguales con la misma longitud en bits",
          "La longitud en bits no afecta la fortaleza, en condiciones normales de operación, en muchos casos"
        ]
      },
      "9b9da1d8-e3ad-4eb7-8932-f060f711879d": {
        "q": "¿Qué es la esteganografía?",
        "a": "Ocultar datos dentro de archivos de aspecto inocente, como texto en una imagen",
        "x": "A diferencia del cifrado, oculta la existencia del mensaje, no solo su contenido.",
        "wrong": [
          "Un modo de cifrado por bloques que oculta patrones en bloques de texto plano repetidos",
          "Una función hash unidireccional",
          "Un formato de compresión de archivos"
        ]
      },
      "0e2fd16d-0e6a-4be7-a276-3565f1bd629b": {
        "q": "¿Ofuscación o cifrado?",
        "a": "La ofuscación solo hace los datos difíciles de leer; el cifrado los hace ilegibles sin la clave",
        "x": "La seguridad por oscuridad no es un control.",
        "wrong": [
          "Son lo mismo",
          "La ofuscación es más fuerte porque los atacantes no pueden ver el algoritmo",
          "El cifrado solo oculta los datos; la ofuscación los elimina"
        ]
      },
      "69412b95-eee7-47d3-8309-5b901a5e1e10": {
        "q": "¿Qué problema NO resuelve una firma digital?",
        "a": "La confidencialidad: un mensaje firmado sigue siendo legible por cualquiera",
        "x": "Las firmas prueban origen e integridad, no secreto: cifra también si hace falta.",
        "wrong": [
          "La integridad: detectar si el mensaje cambió después de firmarse",
          "La autenticidad: probar quién lo envió",
          "El no repudio: el remitente no puede negarlo"
        ]
      },
      "a9ef53f8-82a3-46f4-8262-2c3506f8daf7": {
        "q": "HMAC: ¿qué agrega sobre un hash simple?",
        "a": "Una clave secreta, de modo que solo quienes la tienen pueden crear o verificar la etiqueta",
        "x": "Prueba tanto la integridad como la autenticidad de un mensaje.",
        "wrong": [
          "Un hashing más rápido para mensajes grandes",
          "Un resumen más largo que resiste mejor las colisiones que el hash simple",
          "El cifrado del contenido del mensaje"
        ]
      },
      "c8953f4e-2390-495e-ad64-bcf74c19554b": {
        "q": "¿Qué es la derivación de claves (por ejemplo, HKDF)?",
        "a": "Generar varias claves de trabajo a partir de un solo secreto maestro",
        "x": "TLS deriva claves de cifrado y de MAC separadas por dirección a partir del secreto del apretón de manos.",
        "wrong": [
          "Copiar una clave a un HSM de respaldo, en la mayoría de los despliegues reales, en los hechos",
          "Reemplazar una clave comprometida",
          "Publicar una clave pública en un directorio para que otros puedan derivarla"
        ]
      },
      "9063196f-69f7-48f4-a41e-6039ed8a2878": {
        "q": "¿Por qué usar claves efímeras en un apretón de manos?",
        "a": "Cada sesión recibe claves nuevas",
        "x": "Es el mecanismo detrás del secreto perfecto hacia adelante (perfect forward secrecy).",
        "wrong": [
          "Son más baratas de generar que las claves de largo plazo",
          "Nunca vencen durante la sesión, en el caso presente",
          "No necesitan aleatoriedad para crearse"
        ]
      },
      "16a85533-9c9b-4d2d-b89a-73deb800d80a": {
        "q": "Un desarrollador escribe una clave AES directamente en el código de la aplicación móvil. ¿Qué está mal?",
        "a": "Cualquiera que descargue la aplicación puede extraer la clave y descifrarlo todo",
        "x": "Las claves van en un almacén de claves, un HSM o derivadas por equipo, nunca en el código distribuido.",
        "wrong": [
          "La clave es demasiado corta: las claves AES en aplicaciones móviles deben tener al menos 4096 bits",
          "AES está roto y no debería usarse",
          "Las aplicaciones móviles no tienen permitido cifrar datos, en la mayoría de los despliegues reales"
        ]
      }
    }
  },
  "cy-concepts": {
    "title": "Conceptos fundamentales de seguridad",
    "summary": "CIA, AAA, confianza cero (zero trust), seguridad física y principios de diseño. (Dominios 1.1 a 1.3)",
    "cards": {
      "30e792f4-5f74-449f-ae6b-c0a6cf866629": {
        "q": "Un ransomware cifra el servidor de archivos. ¿Qué metas de la tríada CIA se atacan?",
        "a": "La disponibilidad primero, y luego la confidencialidad si también se roban datos",
        "x": "La doble extorsión suma una violación de la confidencialidad a la pérdida de disponibilidad.",
        "wrong": [
          "Solo la integridad, porque los archivos se modifican",
          "Ninguna, porque ningún dato sale de la red",
          "Solo la confidencialidad, porque los archivos cifrados ya no pueden leerse"
        ]
      },
      "b0e41a25-affd-45dc-b2cf-0ee3ea8c4d40": {
        "q": "Una base de datos muestra saldos de cuentas incorrectos, pero sin interrupciones. ¿Qué meta falló?",
        "a": "La integridad: los datos están presentes y accesibles, pero no son confiables",
        "x": "Las copias de seguridad restauran la disponibilidad; solo las copias limpias y verificadas restauran la integridad.",
        "wrong": [
          "La confidencialidad: mantener la información lejos de ojos no autorizados",
          "La autenticación: la base de datos nunca comprobó quién cambió los saldos",
          "La rendición de cuentas: nadie registró quién cambió los saldos"
        ]
      },
      "d11ec4d3-c93f-4484-9bb7-6655ae313291": {
        "q": "Un DDoS deja la tienda en línea fuera de servicio durante una venta. ¿Qué meta?",
        "a": "La disponibilidad",
        "x": "Se mitiga con absorción por CDN, limpieza de tráfico y limitación de velocidad.",
        "wrong": [
          "La confidencialidad",
          "La integridad",
          "La autenticación (en el uso diario)"
        ]
      },
      "494ee832-35b7-4cd2-81b2-9ea55a4de8cb": {
        "q": "Un atacante espía inicios de sesión HTTP sin cifrar en un café. ¿Qué meta?",
        "a": "La confidencialidad",
        "x": "HTTPS en todas partes es la solución; HSTS lo impone.",
        "wrong": [
          "La disponibilidad",
          "La integridad",
          "El registro"
        ]
      },
      "967819fa-0625-435e-bf7c-217719a0d6fb": {
        "q": "RAID, los clústeres y los generadores protegen ¿qué meta de la tríada CIA?",
        "a": "La disponibilidad",
        "x": "Redundancia en cada capa: energía, red, sistemas, sitios.",
        "wrong": [
          "La confidencialidad",
          "La integridad",
          "La autenticación (la forma habitual)"
        ]
      },
      "44ebe6e7-cc53-4836-bd6a-29cc1f82d562": {
        "q": "Las sumas de comprobación y el control de versiones protegen ¿qué meta?",
        "a": "La integridad",
        "x": "Detectan cambios no autorizados, no escuchas.",
        "wrong": [
          "La confidencialidad",
          "La disponibilidad",
          "La autorización"
        ]
      },
      "350a8b3a-6704-4662-84a2-11c5ec1f7105": {
        "q": "¿Autenticación, autorización y registro?",
        "a": "Probar la identidad, otorgar permisos, registrar acciones",
        "x": "Te autenticas en la VPN, te autorizan el recurso compartido de finanzas y el registro anota el acceso.",
        "wrong": [
          "Otorgar permisos, probar la identidad, registrar acciones, a diario",
          "Probar la identidad, registrar acciones, otorgar permisos, tal como se indica aquí",
          "Registrar acciones, probar la identidad, otorgar permisos, en este servicio"
        ]
      },
      "28930d6f-50d0-426e-8afe-14fa575424a4": {
        "q": "¿Qué permite la parte de registro de AAA?",
        "a": "Pistas de auditoría, facturación y reconstrucción forense",
        "x": "Sin registro no puedes probar quién hizo qué.",
        "wrong": [
          "Inicios de sesión más rápidos, porque las sesiones pueden guardarse en caché y reproducirse de forma segura",
          "Una aplicación más estricta de contraseñas, en condiciones ordinarias de operación",
          "El cifrado del tráfico entre usuarios"
        ]
      },
      "fd20b892-c146-4663-8bd5-71dc663ae4fd": {
        "q": "Una credencial abre la puerta, pero el registro no muestra ninguna entrada. ¿Qué parte de AAA falló?",
        "a": "El registro: la autenticación y la autorización funcionaron; el registro, no",
        "x": "Los huecos en el registro ciegan la respuesta a incidentes.",
        "wrong": [
          "La autenticación: la credencial nunca probó quién la llevaba",
          "La autorización: la credencial era válida, pero la puerta no debió abrirse",
          "La integridad: las entradas del registro se alteraron después"
        ]
      },
      "02cc1d69-bd4c-4872-8ecd-96b9ac8638d1": {
        "q": "¿La confianza cero frente al viejo modelo del castillo y el foso?",
        "a": "Sin confianza implícita por la ubicación en la red; verifica cada solicitud continuamente",
        "x": "Una laptop comprometida dentro de la LAN no recibe ningún pase libre.",
        "wrong": [
          "Confiar en los equipos de la LAN; verificar los remotos, en un entorno de producción típico, para este servicio",
          "La confianza se basa solo en la ubicación en la red",
          "La confianza cero mantiene el perímetro, pero lo mueve del centro de datos al borde de la nube"
        ]
      },
      "ef774826-b400-4d8d-8434-007a8638212e": {
        "q": "¿Qué es la microsegmentación en la confianza cero?",
        "a": "Dividir la red en zonas diminutas y aisladas, con política por zona",
        "x": "Limita el movimiento lateral: vulnerar un segmento no abre el resto.",
        "wrong": [
          "Poner a los invitados en una VLAN separada",
          "Enrutar el tráfico más rápido por el núcleo quitando los cortafuegos internos",
          "Fusionar subredes para simplificar la política, para la mayoría de las cargas de producción"
        ]
      },
      "6455c1c3-d032-4660-a1ec-347e0d583891": {
        "q": "¿Qué significa la «validación continua» en la confianza cero?",
        "a": "Volver a comprobar la identidad, el estado del equipo y el contexto durante toda la sesión",
        "x": "Un token de sesión robado no debería, por sí solo, dar acceso duradero.",
        "wrong": [
          "Autenticar una vez al iniciar sesión y luego confiar en la sesión hasta que vence",
          "Volver a autenticar a los usuarios una vez al año",
          "Comprobar el estado del equipo solo al inscribirlo"
        ]
      },
      "ab3bf7a0-bcc2-408e-9993-90d20709ad64": {
        "q": "¿Motor de políticas, administrador de políticas y punto de aplicación?",
        "a": "El motor decide; el administrador actúa según la decisión; el punto de aplicación permite o bloquea la conexión",
        "x": "Son los componentes lógicos del NIST SP 800-207: el administrador de políticas configura el punto de aplicación según la decisión del motor de políticas.",
        "wrong": [
          "Son un solo componente con tres nombres",
          "El punto de aplicación decide; el motor aplica la decisión",
          "El administrador decide; el motor registra la decisión"
        ]
      },
      "295e7c82-d1ed-41c4-ab44-794b32a4dfd8": {
        "q": "¿Qué cambia «suponer la brecha» en el diseño?",
        "a": "Construyes detección, segmentación y privilegio mínimo como si los atacantes ya estuvieran dentro",
        "x": "Las copias de seguridad, el monitoreo y los límites del radio de impacto se vuelven controles principales.",
        "wrong": [
          "El monitoreo ya no hace falta",
          "Se quita el cortafuegos perimetral",
          "Las contraseñas fuertes y los cortafuegos perimetrales se vuelven los controles principales"
        ]
      },
      "40f7b559-5219-48be-82ba-2e586d736339": {
        "q": "¿Por qué la confianza cero sigue necesitando una identidad fuerte?",
        "a": "La identidad se convierte en el perímetro",
        "x": "Una identidad débil derrumba todo el modelo.",
        "wrong": [
          "La identidad es opcional una vez que se confía en los equipos",
          "La ubicación en la red todavía otorga confianza",
          "Las contraseñas solas cuentan como identidad fuerte"
        ]
      },
      "22eb5460-491b-432d-8ea9-236b61bb032d": {
        "q": "Una fila de postes de concreto bloquea la entrada del vestíbulo. ¿Qué son?",
        "a": "Bolardos: barreras contra ataques con vehículos",
        "x": "Clasificados por normas de impacto; forman parte de la seguridad física perimetral.",
        "wrong": [
          "Macetas",
          "Topes que frenan los vehículos en la entrada",
          "Astas de bandera"
        ]
      },
      "5eeabf9a-94ab-47e2-82a0-a7f48ecd3384": {
        "q": "¿Qué es un vestíbulo de control de acceso (mantrap)?",
        "a": "Dos puertas entrelazadas: la segunda solo se abre tras cerrarse la primera y autenticarte",
        "x": "Derrota el seguimiento pegado y la entrada a rebufo de otro.",
        "wrong": [
          "Una puerta giratoria que admite a una persona a la vez tras pasar la credencial",
          "Un torniquete que cuenta las entradas y salidas del personal",
          "Un escritorio de recepción con guardia"
        ]
      },
      "a73e4b28-8585-4b5e-8e0e-4174c5998099": {
        "q": "¿Por qué una instalación pondría una sala con jaula de Faraday?",
        "a": "Para bloquear todas las señales de radio",
        "x": "Protege contra la exfiltración inalámbrica y las escuchas.",
        "wrong": [
          "Para aumentar la potencia de la señal Wi-Fi",
          "Para proteger el equipo de sobretensiones",
          "Para mantener la sala a una temperatura estable"
        ]
      },
      "a6cad03a-a8e4-4d9c-811f-7cbbec81a8ae": {
        "q": "¿Qué ataque evita un cable de seguridad en una laptop?",
        "a": "El robo oportunista del propio equipo",
        "x": "No detiene a un ladrón decidido con cortadores: combínalo con cifrado.",
        "wrong": [
          "Los ataques de red remotos (en la práctica habitual)",
          "La infección por malware (según la definición habitual)",
          "El seguimiento pegado de alguien que entra tras el personal a la oficina"
        ]
      },
      "4e3744e9-aba9-4556-b0eb-ca1663a170d5": {
        "q": "¿Dónde deben ir primero las cámaras de videovigilancia?",
        "a": "En entradas, salidas, salas de servidores y otros puntos de paso obligado",
        "x": "Cubrir las zonas de alto valor supera cubrir uniformemente los pasillos.",
        "wrong": [
          "Solo en los estacionamientos",
          "En cada pasillo y escalera, espaciadas uniformemente por todo el edificio, en este escenario",
          "En salas de descanso y cocinas"
        ]
      },
      "767b6680-5823-443e-a8ab-dc6eaa30feda": {
        "q": "Los registros de visitantes y las políticas de acompañamiento imponen ¿qué?",
        "a": "La rendición de cuentas de los no empleados dentro de zonas seguras",
        "x": "Saber quién estuvo dónde y cuándo, y nunca dejar visitantes sin acompañamiento cerca de zonas sensibles.",
        "wrong": [
          "Un registro de visitantes más rápido, en condiciones ordinarias de operación, en los hechos",
          "El acceso al Wi-Fi de invitados",
          "Los límites de ocupación del edificio fijados por las normas contra incendios"
        ]
      },
      "0313a8e5-26ba-4714-9db6-d0b4878f66c7": {
        "q": "Huella dactilar, iris, rostro, voz: ¿qué son?",
        "a": "Factores de autenticación biométricos (algo que eres)",
        "x": "Autentican la identidad; no reemplazan la autorización.",
        "wrong": [
          "Factores de conocimiento (algo que sabes), en el marco de la operación diaria",
          "Factores de posesión (algo que tienes), guardados en el equipo",
          "Factores de ubicación (un lugar donde estás), en este caso"
        ]
      },
      "e82043b7-bdc8-499e-92d7-aab6a33e6928": {
        "q": "¿FAR y FRR en biometría?",
        "a": "La tasa de falsa aceptación (False Acceptance Rate) y la tasa de falso rechazo (False Rejection Rate)",
        "x": "Bajar una sube la otra; ajústalas según el riesgo.",
        "wrong": [
          "FAR cuenta rechazos; FRR cuenta aceptaciones",
          "Dos medidas de qué tan rápido corre la comparación",
          "Dos medidas del costo por inscripción"
        ]
      },
      "90a6b657-15c1-4da9-8121-d7a8e7240af5": {
        "q": "¿Qué es el CER (tasa de error cruzada)?",
        "a": "El punto donde FAR es igual a FRR",
        "x": "Úsalo para comparar sistemas biométricos objetivamente.",
        "wrong": [
          "El punto donde FAR es más bajo, por lo general",
          "La tasa a la que falla la inscripción",
          "El promedio de FAR y FRR (brevemente)"
        ]
      },
      "756e94fa-9f4b-4de8-a461-121a3897e41e": {
        "q": "¿Por qué no puedes revocar una huella dactilar comprometida?",
        "a": "La biometría es permanente: no puedes emitir una huella dactilar nueva",
        "x": "Usa la biometría por comodidad y combínala con un factor revocable para alta seguridad.",
        "wrong": [
          "Sí puedes: se emite una plantilla de huella nueva, igual que una contraseña nueva",
          "Las huellas dactilares cambian cada pocos años",
          "Puedes revocarla volviendo a inscribir el mismo dedo, en una configuración de producción clásica"
        ]
      },
      "b4351fec-2e29-4619-9d93-fc894a565d74": {
        "q": "Tarjeta inteligente o token de hardware: ¿qué prueban?",
        "a": "La posesión: algo que tienes",
        "x": "Combínalos con un PIN (conocimiento) para un verdadero multifactor.",
        "wrong": [
          "El conocimiento: algo que sabes",
          "La inherencia: algo que eres (en breve)",
          "La ubicación: un lugar donde estás"
        ]
      },
      "139970a6-8180-4c57-aa9b-e2ce7e83a722": {
        "q": "¿Qué es la defensa en profundidad?",
        "a": "Controles en capas, de modo que una sola falla no significa una brecha",
        "x": "Si el phishing vence la capacitación, MFA y EDR aún se interponen.",
        "wrong": [
          "Un solo cortafuegos perimetral fuerte, en condiciones normales de operación, en los hechos",
          "Reglas de contraseña más complejas",
          "Aplicar parches más rápido de lo que los atacantes pueden explotar vulnerabilidades nuevas"
        ]
      },
      "71ae54f5-b68d-47f3-be06-c0c06c944080": {
        "q": "¿Qué es la separación de funciones?",
        "a": "Dividir las tareas críticas para que ninguna persona sola pueda completar un fraude",
        "x": "Quien aprueba los pagos no puede también emitirlos.",
        "wrong": [
          "Rotar al personal por las tareas críticas",
          "Un solo administrador de confianza para todos los sistemas, en el marco de la operación diaria, en uso normal",
          "Compartir una cuenta de administrador entre dos personas para que se vigilen entre sí"
        ]
      },
      "1284077a-60fa-4e87-87a8-bd6acfdd400c": {
        "q": "¿Qué es la denegación implícita en el control de acceso?",
        "a": "La postura por defecto: denegar todo lo que no esté explícitamente permitido",
        "x": "El valor seguro por defecto detrás de las listas de permitidos y las reglas de cortafuegos.",
        "wrong": [
          "Permitir todo lo que no esté explícitamente denegado",
          "Denegar cada solicitud, incluidas las que una regla explícita permite",
          "Pedir al usuario que decida cada vez"
        ]
      },
      "f71356a2-4347-43fb-ad99-12fb5e04583d": {
        "q": "¿Por qué imponer la rotación de puestos?",
        "a": "Expone el fraude y elimina los puntos únicos de conocimiento",
        "x": "Quien cubre un rol puede notar lo que el titular habitual escondía.",
        "wrong": [
          "Para cubrir las vacaciones del personal, en condiciones ordinarias de operación",
          "Para reducir los costos de capacitación",
          "Para mantener motivados a los empleados dándoles trabajo variado"
        ]
      },
      "90a0aab3-c77e-4748-8f7d-8f3950c85297": {
        "q": "¿Por qué exigir vacaciones obligatorias?",
        "a": "Un fraude que necesita encubrimiento constante se desmorona cuando la persona está ausente",
        "x": "Un control antifraude clásico en roles financieros.",
        "wrong": [
          "Para evitar que el personal acumule saldos grandes de vacaciones que la empresa debe pagar, en conjunto",
          "Para mejorar la moral del personal",
          "Porque la ley laboral lo exige"
        ]
      },
      "b97f95b8-858b-42c0-9cdf-502a03ea2c56": {
        "q": "¿Qué es el control dual (regla de dos personas)?",
        "a": "Se requieren dos personas autorizadas para completar una acción sensible",
        "x": "Se usa en ceremonias de claves, combinaciones de cajas fuertes y transferencias grandes.",
        "wrong": [
          "Dos contraseñas para una cuenta, escritas por la misma persona",
          "Dos cortafuegos en serie",
          "Dos copias de seguridad de los datos"
        ]
      },
      "2025e4d5-295f-40dd-91eb-f63589e64ab8": {
        "q": "La «necesidad de saber» limita ¿qué?",
        "a": "El acceso a la información: solo quienes la requieren para su rol",
        "x": "Clasificación más necesidad de saber equivale a privilegio mínimo para los datos.",
        "wrong": [
          "El ancho de banda de red por usuario",
          "Las horas del día en que cada rol puede iniciar sesión",
          "A qué reuniones puede unirse el personal"
        ]
      },
      "4bde62c9-78d8-4805-aff3-42d09e42802d": {
        "q": "Una política dice que las pantallas se bloquean tras 5 minutos de inactividad. ¿Qué tipo de control es?",
        "a": "Un control técnico preventivo contra el acceso sin supervisión",
        "x": "Impide que alguien use una sesión desatendida; las credenciales, las reglas de escritorio limpio y el cifrado de disco agregan más capas.",
        "wrong": [
          "Un control detectivo que registra las sesiones inactivas, en el caso descrito",
          "Un control físico aplicado por el personal de instalaciones, en la mayoría de los casos",
          "Un control correctivo que restaura las sesiones después de bloquearse"
        ]
      }
    }
  },
  "cy-soc": {
    "title": "Fundamentos del analista SOC",
    "summary": "Triage, registros, alertas y análisis de phishing.",
    "cards": {
      "6bed075b-f47a-4585-b2e4-8ea9b898fd6c": {
        "q": "¿Qué hace normalmente el SOC Tier 1?",
        "a": "Triage de alertas: validar, enriquecer, escalar",
        "x": "Tier 2 investiga más a fondo; Tier 3 caza amenazas y maneja incidentes mayores.",
        "wrong": [
          "Escribir y ajustar las reglas de correlación del SIEM para nuevas amenazas",
          "Hacer ingeniería inversa de muestras de malware, en esta configuración",
          "Liderar cacerías de amenazas e incidentes mayores"
        ]
      },
      "8a7071b3-ce78-422f-9325-268aa92640b8": {
        "q": "El Event ID 4625 de Windows significa…",
        "a": "Un inicio de sesión fallido",
        "x": "4624 = inicio de sesión exitoso; 4672 = privilegios especiales asignados.",
        "wrong": [
          "Un inicio de sesión exitoso (para este despliegue)",
          "Se instaló un nuevo servicio",
          "Una cuenta fue bloqueada (para este diseño)"
        ]
      },
      "4f64c37b-a6c0-4d14-9ac8-e9ead5f6a7c1": {
        "q": "El Event ID 4624 de Windows significa…",
        "a": "Un inicio de sesión exitoso",
        "x": "El tipo de inicio de sesión 10 es RemoteInteractive (RDP).",
        "wrong": [
          "Un inicio de sesión fallido (para esta aplicación)",
          "Una cuenta fue bloqueada (en un despliegue habitual)",
          "Se creó una cuenta de usuario"
        ]
      },
      "bd80d88d-6c30-4acc-a908-02cee6dae6fa": {
        "q": "El Event ID 1102 de Windows significa…",
        "a": "El registro de auditoría de seguridad fue borrado",
        "x": "Un indicador fuerte de anti-forense.",
        "wrong": [
          "Un usuario cerró sesión (en los despliegues típicos)",
          "Se inició un servicio",
          "La política de auditoría se cambió para dejar de registrar fallos"
        ]
      },
      "0e6c572e-b27d-4313-b5e5-9c50c35f9201": {
        "q": "El Event ID 4720 de Windows significa…",
        "a": "Se creó una cuenta de usuario",
        "x": "Las cuentas inesperadas son un indicador de persistencia.",
        "wrong": [
          "Se restableció la contraseña de un usuario",
          "Se agregó un miembro a un grupo de seguridad",
          "Se deshabilitó una cuenta de usuario"
        ]
      },
      "f0418122-e8a2-4ea1-9c4e-7195b61b3abd": {
        "q": "¿Qué campo del encabezado de un correo muestra la ruta que siguió un mensaje?",
        "a": "Received (en este diseño)",
        "x": "Lee los encabezados Received de abajo hacia arriba.",
        "wrong": [
          "Subject",
          "Reply-To",
          "X-Mailer"
        ]
      },
      "0432b9aa-0786-4fa6-bc7f-9578ca3f3aea": {
        "q": "¿Qué hacen SPF, DKIM y DMARC?",
        "a": "Autentican a los remitentes de correo y fijan una política para los fallos",
        "x": "SPF = servidores permitidos; DKIM = firma; DMARC = alineación y política.",
        "wrong": [
          "Cifran el correo entre servidores para que los mensajes no puedan leerse en tránsito",
          "Filtran el spam puntuando palabras clave",
          "Escanean los adjuntos en busca de malware conocido, en el marco de la operación diaria, en principio"
        ]
      },
      "246c5edc-3c10-43a2-9dd7-7fd7be703eef": {
        "q": "Tu SOC recibe 10 000 alertas al día y los analistas empiezan a ignorarlas. ¿Cómo se llama esto y cuál es la solución?",
        "a": "Fatiga de alertas: abrumados por alertas ruidosas, los analistas pierden las reales; la solución es ajustar las detecciones, suprimir lo conocido como bueno y automatizar el enriquecimiento",
        "x": "Ajusta las detecciones, suprime lo conocido como bueno, automatiza el enriquecimiento.",
        "wrong": [
          "El SIEM descarta eventos en silencio al pasar su límite de licencia: cuando la cola se llena, las alertas más antiguas desaparecen antes de que un analista las vea",
          "Analistas con demasiados turnos nocturnos",
          "El almacenamiento de registros se llena y pierde alertas antiguas"
        ]
      },
      "877dbfe8-037a-4413-912b-8d1ffdd788d4": {
        "q": "¿Qué es Sysmon?",
        "a": "Una herramienta gratuita de Microsoft que registra en detalle eventos de procesos, red y archivos",
        "x": "Event ID 1 = creación de proceso con la línea de comandos completa.",
        "wrong": [
          "Un reenviador de registros que envía los eventos de Windows sin cambios a un SIEM",
          "Un administrador de tareas integrado para procesos en ejecución",
          "Una herramienta de captura de paquetes para hosts Windows"
        ]
      },
      "c7e47ad2-efb6-4772-aa80-0117f98db43c": {
        "q": "¿Qué es un sandbox en el análisis de malware?",
        "a": "Un entorno aislado para ejecutar archivos sospechosos de forma segura",
        "x": "Observa el comportamiento: archivos creados, claves de registro, llamadas de red.",
        "wrong": [
          "Un recurso compartido de red donde los analistas guardan copias de muestras para revisarlas después",
          "Una copia de datos de producción para pruebas, en el marco de la operación diaria, en este caso",
          "Un sistema señuelo que atrae atacantes"
        ]
      },
      "9d9d7c50-7cf0-4e53-a244-88a260a1a2e8": {
        "q": "¿Qué te dice una búsqueda por hash de archivo (p. ej. VirusTotal)?",
        "a": "Si ese archivo exacto es conocido como malicioso",
        "x": "Un solo byte cambiado cambia el hash, así que su ausencia prueba poco.",
        "wrong": [
          "Quién escribió el archivo y cuándo se compiló, para el uso diario",
          "Si está presente alguna variante de la familia de malware",
          "Que el archivo es seguro si ningún motor lo marca"
        ]
      },
      "55df50f5-609a-41ef-9840-4deea50168fd": {
        "q": "¿Qué significa «verdadero positivo» para una alerta?",
        "a": "La alerta se disparó y la actividad era maliciosa",
        "x": "Sigue las tasas TP/FP para medir la calidad de detección.",
        "wrong": [
          "La alerta se disparó, pero la investigación mostró que la actividad era benigna",
          "Ocurrió un ataque real y no se disparó ninguna alerta",
          "Una alerta de prueba generada durante un simulacro"
        ]
      },
      "309193ef-a5ae-4491-9e40-8119a8f85ade": {
        "q": "Un servidor ejecuta Telnet, FTP y una versión antigua de SMB. ¿Cuál es el PRIMER paso de endurecimiento?",
        "a": "Deshabilitar los servicios innecesarios y cerrar los puertos sin uso",
        "x": "Reduce la superficie de ataque antes de aplicar parches: si nada escucha, nada puede explotarse.",
        "wrong": [
          "Poner un cortafuegos nuevo delante del servidor",
          "Cambiar la contraseña de cada cuenta del servidor, en una configuración de producción clásica",
          "Activar el registro detallado en el servidor y dejar los servicios en marcha"
        ]
      },
      "8484c817-c151-4b08-9b5b-5be560cfdf62": {
        "q": "¿Qué es el endurecimiento de un sistema operativo?",
        "a": "Asegurar un SO eliminando valores predeterminados, cerrando puertos y aplicando líneas base",
        "x": "Usa los CIS Benchmarks o los STIG como plantilla inicial.",
        "wrong": [
          "Instalar un antivirus en el host",
          "Cifrar el disco del sistema",
          "Hacer copias de seguridad regulares del host para poder reconstruirlo tras un ataque"
        ]
      },
      "0ed8b84d-c488-4f05-a414-8680d34c3787": {
        "q": "BitLocker, FileVault, LUKS: ¿qué tienen en común?",
        "a": "Cifrado completo de disco para Windows, macOS y Linux",
        "x": "Protege los datos en reposo si el equipo se pierde o lo roban.",
        "wrong": [
          "Cortafuegos de host para cada sistema operativo, para esta configuración",
          "Clientes VPN integrados en cada sistema operativo, para este fin",
          "Escáneres de malware integrados en Windows, macOS y Linux"
        ]
      },
      "ec892784-1891-4c09-a06c-c3c0d3bfc8e5": {
        "q": "EDR frente a antivirus tradicional: ¿cuál es la diferencia clave?",
        "a": "El EDR registra el comportamiento y permite responder; el antivirus sobre todo coincide con firmas, para esta configuración",
        "x": "El antivirus pregunta «¿esto es conocido como malo?»; el EDR pregunta «¿qué acaba de hacer este proceso?»",
        "wrong": [
          "El antivirus registra el comportamiento y responde; el EDR coincide con firmas",
          "El EDR funciona sin ningún agente en el endpoint",
          "Solo difieren en el costo de la licencia"
        ]
      },
      "f76f6aaf-baaf-4e23-b3a1-3578ed1713d7": {
        "q": "¿Por qué Security+ prefiere las listas de permitidos de aplicaciones a las listas de bloqueados?",
        "a": "Denegación por defecto: solo se ejecuta el software aprobado, lo que detiene el malware desconocido",
        "x": "La lista de bloqueados persigue una lista infinita de cosas malas.",
        "wrong": [
          "Es más barato de comprar y operar que cualquier producto de listas de bloqueados o antivirus",
          "A los usuarios les resulta menos restrictivo",
          "Nunca necesita actualizarse una vez desplegado"
        ]
      },
      "a337d96b-f423-47b6-b641-6eade497f34c": {
        "q": "¿Cuál es el trabajo de un cortafuegos de host frente a uno de red?",
        "a": "Controla el tráfico en esa única máquina, incluso fuera de la red corporativa",
        "x": "Windows Defender Firewall with Advanced Security es el ejemplo común.",
        "wrong": [
          "Reemplaza al antivirus en el endpoint",
          "Cifra todo el tráfico que sale de la máquina, incluso en redes no confiables",
          "Filtra el tráfico de toda la subred"
        ]
      },
      "28902ff5-80b4-48b0-a6c0-d3e0ccaa2d14": {
        "q": "Una PC de quiosco debe arrancar con la misma imagen limpia en cada reinicio. ¿Qué control?",
        "a": "Imagen de línea base que se restaura al reiniciar o protegida contra escritura, en la implementación habitual",
        "x": "Evita la persistencia de cualquier cambio, malicioso o accidental.",
        "wrong": [
          "Contraseñas de administrador local más fuertes en el quiosco",
          "Cifrado completo de disco en el quiosco",
          "Solo la lista de aplicaciones permitidas"
        ]
      },
      "8ad49f06-8ac2-45b4-8745-543116066571": {
        "q": "Patch Tuesday es mensual, pero dos días después se publica un RCE crítico en explotación activa. ¿Y ahora qué?",
        "a": "Aplicar un parche de emergencia fuera de ciclo, según la política de gestión de parches",
        "x": "El Patch Tuesday de Microsoft es el segundo martes de cada mes. La criticidad y la explotación activa prevalecen sobre el ritmo normal.",
        "wrong": [
          "Esperar al Patch Tuesday del mes siguiente y aplicar el parche entonces",
          "Desconectar los servidores afectados de internet hasta el ciclo del mes siguiente",
          "Reinstalar el sistema operativo en los hosts afectados"
        ]
      },
      "21c5a4dd-f02e-46af-8867-65e5a373e700": {
        "q": "¿Qué significa «línea base segura» (secure baseline) en endurecimiento?",
        "a": "Una configuración aprobada y bloqueada contra la que se compara cada sistema",
        "x": "La desviación de la línea base activa la remediación.",
        "wrong": [
          "La configuración predeterminada de fábrica del proveedor",
          "La versión más nueva del sistema operativo con ajustes predeterminados",
          "Una copia de seguridad cifrada de un sistema conocido como bueno"
        ]
      },
      "4877e970-4f4c-4e5f-92bd-f8266c0811ed": {
        "q": "¿Por qué deshabilitar Autorun/AutoPlay en hosts Windows?",
        "a": "El malware en USB se ejecutaría al insertarlo",
        "x": "Un vector de acceso inicial clásico; deshabilítalo mediante GPO.",
        "wrong": [
          "Ralentiza los tiempos de arranque e inicio de sesión",
          "Usa demasiada memoria en hosts antiguos y ralentiza los inicios de sesión",
          "Entra en conflicto con los controladores de impresora"
        ]
      },
      "2406bf5d-a1f0-484f-b2c2-996a192bbf29": {
        "q": "¿Para qué se usa una CMDB en operaciones de seguridad?",
        "a": "Un único inventario de activos, responsables y configuraciones",
        "x": "No puedes proteger ni parchear lo que no sabes que existe.",
        "wrong": [
          "Una bóveda para guardar y rotar contraseñas de cuentas de servicio",
          "Una herramienta que bloquea malware en los endpoints, para un uso general",
          "Un sistema que cifra las copias de seguridad, en esta aplicación"
        ]
      },
      "9898206f-4478-4390-9502-83fdd771e9da": {
        "q": "¿Por qué etiquetar los activos (p. ej. «crown-jewel», «pci-scope»)?",
        "a": "Para que los controles, el monitoreo y la prioridad de incidentes sigan el valor del activo",
        "x": "El etiquetado impulsa la clasificación de datos y las reglas de manejo.",
        "wrong": [
          "Para seguir artículos físicos como escritorios y sillas para el equipo de instalaciones",
          "Para documentar activos para reclamos de seguro",
          "Para frenar a los atacantes que escanean la red"
        ]
      },
      "5c8d0c18-08d1-4ea9-bab6-caa5b0a04300": {
        "q": "Los datos se etiquetan Public, Internal, Confidential. ¿Qué es esto?",
        "a": "Clasificación de datos que impulsa los requisitos de manejo y protección",
        "x": "La clasificación decide las reglas de cifrado, uso compartido y retención.",
        "wrong": [
          "Un esquema de niveles de copia de seguridad",
          "Una política de nombres de zonas del cortafuegos, en un entorno de producción típico, en este caso",
          "Un calendario de retención que dice cuánto se guarda cada tipo de documento"
        ]
      },
      "0a944bab-7d78-4504-bef7-59193e3432ed": {
        "q": "Un disco dado de baja contenía PII de clientes. ¿Cómo debe desecharse?",
        "a": "Sanitizado (purgado o destruido) según NIST SP 800-88",
        "x": "Clear, Purge o Destroy según el medio y su sensibilidad; borrar o un formateo rápido no basta para PII.",
        "wrong": [
          "Formateado rápido una vez y luego revendido, en condiciones estándar",
          "Borrado archivo por archivo y luego donado, en la configuración habitual",
          "Guardado en un armario cerrado indefinidamente por si se necesita"
        ]
      },
      "a8609052-5cfb-482d-8a71-d6548dcef040": {
        "q": "¿Cuál es la diferencia entre borrado seguro y desmagnetización?",
        "a": "El borrado seguro sobrescribe los datos; la desmagnetización revuelve los medios magnéticos con imanes",
        "x": "La desmagnetización arruina HDD y cintas, pero no hace nada a SSD ni a la memoria flash.",
        "wrong": [
          "Son el mismo proceso con nombres distintos",
          "El borrado seguro es físico; la desmagnetización es software",
          "La desmagnetización cifra los datos para poder recuperarlos después"
        ]
      },
      "a4726dbf-3488-4973-94b0-5f0b040ed296": {
        "q": "¿Por qué importa el inventario de activos para la gestión de vulnerabilidades?",
        "a": "Solo puedes escanear y parchear los activos que sabes que existen",
        "x": "Los activos desconocidos son activos sin parchear.",
        "wrong": [
          "Se necesita sobre todo para pasar auditorías, no para encontrar vulnerabilidades",
          "Libera espacio en disco en el escáner",
          "Hace que los escaneos vayan más rápido por Wi-Fi, en un entorno típico"
        ]
      },
      "59c3e434-d906-4a75-abc5-788c9b041720": {
        "q": "¿Qué revisa NAC antes de dejar entrar un equipo a la red?",
        "a": "Identidad más salud: parcheado, antivirus al día, configuración conforme",
        "x": "Los equipos no conformes se ponen en cuarentena o se remedian.",
        "wrong": [
          "El puesto y el departamento del usuario, leídos del sistema de RR. HH.",
          "La fecha de compra y la garantía del equipo",
          "La hora del día en que se conecta el equipo"
        ]
      },
      "b25a15cd-90dd-42e8-bad9-755bf546c7c9": {
        "q": "¿802.1X en una frase?",
        "a": "Autenticación basada en puerto: un equipo debe autenticarse antes de que se abra el puerto del switch",
        "x": "Usa EAP, normalmente con RADIUS, en cableado y en Wi-Fi WPA2/3-Enterprise.",
        "wrong": [
          "Una contraseña Wi-Fi compartida para toda la oficina",
          "Un servidor RADIUS que guarda todas las contraseñas de red",
          "Un algoritmo de cifrado para puertos de switch"
        ]
      },
      "384a02b4-07e2-4d68-8173-8f8e5420710b": {
        "q": "¿NAC con agente frente a NAC sin agente?",
        "a": "Un agente instalado reporta la salud en profundidad; sin agente se sondea con menos detalle",
        "x": "Sin agente conviene a BYOD e IoT que no pueden ejecutar agentes.",
        "wrong": [
          "Los agentes siempre son mejores, porque nunca necesitan actualizarse una vez instalados",
          "Sin agente funciona sin ninguna conexión de red",
          "Sin agente se ve más detalle que con un agente instalado"
        ]
      },
      "b5271dbd-63fe-45ef-825a-ec7adec9a7bc": {
        "q": "¿NAC pre-admisión frente a post-admisión?",
        "a": "Revisar antes del acceso frente a monitorear continuamente después de concederlo",
        "x": "La post-admisión detecta un equipo sano que luego se compromete.",
        "wrong": [
          "La pre-admisión solo revisa invitados; el personal la salta",
          "La post-admisión no necesita agente ni monitoreo",
          "Las revisiones post-admisión van primero, antes de conceder el acceso"
        ]
      },
      "42b20850-914a-4a93-b5a3-be7628adbb46": {
        "q": "DLP de endpoint frente a DLP de red: ¿cuál es la diferencia?",
        "a": "El DLP de endpoint vigila el equipo; el DLP de red inspecciona el tráfico saliente",
        "x": "El DLP en la nube (CASB) cubre SaaS. Combínalos en capas.",
        "wrong": [
          "El DLP de endpoint es más barato, así que el de red es innecesario una vez desplegado",
          "El DLP de red es más rápido, así que el de endpoint es innecesario, en circunstancias ordinarias",
          "Entran en conflicto y no pueden funcionar juntos"
        ]
      },
      "057a141a-f27a-4c87-a601-7f269b61f28d": {
        "q": "Un ingeniero envía por correo 500 SSN a una dirección personal. ¿Qué control debería detectarlo?",
        "a": "DLP con patrones de PII en el correo saliente",
        "x": "Ajusta los patrones para no bloquear el trabajo legítimo.",
        "wrong": [
          "El antivirus del servidor de correo, según la práctica habitual",
          "El sistema de archivo de correo, en un entorno de producción típico",
          "El cifrado completo de disco en la laptop del ingeniero"
        ]
      },
      "d23aabd4-e4b8-4455-9a44-c6fbfd8d2be3": {
        "q": "¿Qué bloquea el filtrado DNS?",
        "a": "La resolución de dominios conocidos como maliciosos: phishing, C2, entrega de malware",
        "x": "Detiene la conexión antes de que empiece, para cualquier protocolo.",
        "wrong": [
          "Correos de spam y phishing, antes de entregarse en las bandejas de los usuarios",
          "Sitios web lentos que desperdician ancho de banda",
          "Anuncios emergentes en los navegadores"
        ]
      },
      "564d2b09-1f0b-4666-b3c1-215e966266a4": {
        "q": "¿Por qué filtrar DNS en vez de solo filtrar URL web?",
        "a": "El DNS cubre cada protocolo y cada aplicación",
        "x": "El malware que usa su propio resolutor (DoH) es el bypass a vigilar.",
        "wrong": [
          "El filtrado DNS es más barato que el filtrado de URL",
          "Las URL no pueden filtrarse sobre HTTPS, para este sistema",
          "Los navegadores no usan DNS para el tráfico web"
        ]
      },
      "13d905f5-d32e-4501-828d-8f180f4f9855": {
        "q": "Un filtro web bloquea las categorías «gambling» y «adult». ¿Por qué está filtrando?",
        "a": "Por categoría de URL/contenido fijada por política",
        "x": "También se usa para control de ancho de banda y responsabilidad.",
        "wrong": [
          "La dirección IP de destino",
          "El hash de cada archivo descargado",
          "El tamaño de cada paquete"
        ]
      },
      "4485a66d-9f44-47b6-87d9-a64009a0a066": {
        "q": "¿Qué significa JML en el ciclo de vida de identidades?",
        "a": "Joiner, Mover, Leaver: aprovisionar, ajustar y desaprovisionar el acceso con los cambios de rol",
        "x": "Automatízalo desde el sistema de RR. HH. para eliminar cuentas huérfanas.",
        "wrong": [
          "Join, Manage, Lock: tres etapas de seguridad de cuentas",
          "Java Management Layer: un marco para servicios de directorio",
          "Joiner, Member, Leaver: aprovisionar, agrupar, retirar"
        ]
      },
      "a5b819cc-bb6f-41f9-8818-733a7b416476": {
        "q": "Un empleado es despedido el viernes a las 5 p. m. ¿Cuándo debe revocarse el acceso?",
        "a": "Inmediatamente al despido, automatizado desde RR. HH.",
        "x": "Las cuentas huérfanas son un vector principal de amenaza interna.",
        "wrong": [
          "El lunes por la mañana, cuando TI regrese, con este enfoque",
          "Después de 30 días, cuando la entrega y la transferencia de conocimiento estén completas",
          "Nunca; déjalo abierto para análisis forense, en condiciones normales"
        ]
      },
      "71cbcecb-74ec-475d-bb68-8fefa795e21f": {
        "q": "Ordena por resistencia al phishing: códigos SMS, app de autenticación, llave de hardware",
        "a": "Llave de hardware > app de autenticación > SMS",
        "x": "El SMS cae ante el intercambio de SIM; el push solo sufre fatiga MFA.",
        "wrong": [
          "SMS > app de autenticación > llave de hardware (para esta red)",
          "Los tres resisten igual al phishing, en uso normal",
          "App de autenticación > llave de hardware > SMS (en la práctica habitual)"
        ]
      },
      "230dbd4a-58b2-4634-aa1d-49ca33af5dee": {
        "q": "¿Qué aporta SSO al equipo de seguridad además de comodidad?",
        "a": "Un solo lugar para imponer MFA, política de inicio de sesión y desaprovisionamiento",
        "x": "Pero se convierte en un punto único de fallo: endurece el IdP.",
        "wrong": [
          "Conexiones de red más rápidas, porque las sesiones se guardan en caché en el borde",
          "Menores costos de licencia para cada aplicación",
          "Elimina las contraseñas por completo"
        ]
      },
      "c27f794b-ea9f-4b48-98d5-7a49cef6ced2": {
        "q": "¿SAML frente a OIDC, en una línea cada uno?",
        "a": "SAML: SSO basado en XML para aplicaciones empresariales; OIDC: SSO moderno JSON/REST sobre OAuth2",
        "x": "Ambos permiten que un proveedor de identidad responda por ti ante muchas aplicaciones.",
        "wrong": [
          "SAML: SSO JSON/REST sobre OAuth2; OIDC: SSO empresarial basado en XML",
          "SAML es para inicios de sesión Wi-Fi; OIDC para VPN",
          "OIDC es para cifrado de disco; SAML para inicios de sesión web"
        ]
      },
      "a6344015-81e2-44c8-80d6-d7821ea8204f": {
        "q": "¿Qué es la gestión de acceso privilegiado (PAM)?",
        "a": "Guardar en bóveda, rotar y emitir justo a tiempo las credenciales de administrador",
        "x": "Sin contraseñas permanentes de administrador de dominio; el acceso se toma por sesión.",
        "wrong": [
          "Dar derechos de administrador a cada empleado de TI",
          "Un gestor de contraseñas para inicios de sesión personales",
          "Deshabilitar todas las cuentas de administrador de forma permanente"
        ]
      },
      "789dae1f-b77c-4c66-9bc9-f44fca4545ce": {
        "q": "¿Por qué hacer revisiones periódicas de acceso (recertificación)?",
        "a": "Para retirar permisos acumulados e innecesarios",
        "x": "Los gerentes certifican que el acceso de su equipo sigue siendo necesario.",
        "wrong": [
          "Para cancelar licencias de software sin uso, en los hechos",
          "Para cumplir un requisito para unirse al Wi-Fi corporativo",
          "Para acelerar los inicios de sesión de los usuarios"
        ]
      },
      "0a435910-95f1-4bdb-a73c-1eaefbf5e50f": {
        "q": "La contraseña de una cuenta de servicio no ha cambiado en 4 años. ¿Cuál es el riesgo?",
        "a": "Las credenciales duraderas y rara vez monitoreadas son persistencia ideal para un atacante",
        "x": "Rota, guarda en bóveda y limita las cuentas de servicio al privilegio mínimo.",
        "wrong": [
          "Pronto vencerá y romperá el servicio",
          "Su edad prueba que la contraseña es fuerte",
          "No hay riesgo si nadie inicia sesión con ella"
        ]
      },
      "4c69a106-a8fd-4b5b-8a41-7bbfceddb46d": {
        "q": "¿Qué es el acceso de administrador justo a tiempo (JIT)?",
        "a": "Derechos elevados concedidos por una ventana limitada y luego revocados automáticamente",
        "x": "Elimina el privilegio permanente sin frenar el trabajo real.",
        "wrong": [
          "Derechos de administrador permanentes para el personal de guardia",
          "Derechos de administrador solo los fines de semana",
          "Una contraseña de administrador compartida que se pide por correo cuando se necesita"
        ]
      },
      "6440539b-5b45-40ff-9092-84561647dc37": {
        "q": "Una auditoría encuentra 40 cuentas habilitadas de personal que ya se fue. ¿Cuál es la PRIMERA corrección?",
        "a": "Deshabilitarlas ahora",
        "x": "Un fallo de proceso, no solo una tarea de limpieza.",
        "wrong": [
          "Borrar los registros de auditoría que las listan",
          "Escribir a los ex empleados para confirmar",
          "Dejarlas hasta la próxima revisión trimestral"
        ]
      }
    }
  },
  "cy-threat-actors": {
    "title": "Actores de amenaza y vectores de ataque",
    "summary": "Quién ataca, por qué, y la ingeniería social que usan.",
    "cards": {
      "2f35a56f-597e-4207-a1a4-623e7904c6c3": {
        "q": "APT frente a atacante oportunista: ¿cuál es la diferencia?",
        "a": "Los APT tienen recursos, paciencia y objetivos definidos; los actores oportunistas disparan a lo amplio, en la mayoría de los entornos",
        "x": "Los APT permanecen meses persiguiendo objetivos específicos; los oportunistas lanzan ransomware y phishing a gran escala.",
        "wrong": [
          "Los APT se mueven más rápido; los oportunistas son lentos y pacientes",
          "Los actores oportunistas nunca tienen éxito",
          "Los actores oportunistas investigan cada objetivo durante meses"
        ]
      },
      "5c9b5bd7-6036-43af-99ed-255ef6698915": {
        "q": "¿Qué motiva a los actores de Estado-nación?",
        "a": "Espionaje, sabotaje y ventaja geopolítica",
        "x": "Tienen los recursos más profundos y los tiempos de permanencia más largos.",
        "wrong": [
          "Ganancia financiera rápida (en operación rutinaria)",
          "Crear una reputación en línea entre otros hackers",
          "Probar herramientas para venderlas después"
        ]
      },
      "9690ce0c-11b3-480c-8a77-3b69d7aa2465": {
        "q": "¿Qué motiva a los hacktivistas?",
        "a": "Causas políticas o sociales: publicidad antes que ganancia",
        "x": "Las desfiguraciones de sitios y el DDoS son sus tácticas ruidosas típicas.",
        "wrong": [
          "Robar datos de tarjetas para revenderlos",
          "Espionaje corporativo en nombre de un competidor que paga",
          "Pagos de rescate en criptomoneda"
        ]
      },
      "84047835-ebf7-42ae-a32e-325d844e7562": {
        "q": "Nombra los tres tipos de amenaza interna.",
        "a": "Insiders maliciosos, negligentes y comprometidos",
        "x": "Los insiders negligentes que hacen clic en phishing causan tanto daño como los maliciosos.",
        "wrong": [
          "Insiders administrador, usuario e invitado, tal como se describe aquí",
          "Insiders rojo, azul y morado",
          "Insiders internos, externos y socios, según dónde trabajan"
        ]
      },
      "08c11594-d89f-4cf3-b84a-80b37bc12ca0": {
        "q": "¿Qué motiva al crimen organizado cibernético?",
        "a": "Ganancia financiera directa: ransomware, fraude, robo",
        "x": "Operan el ransomware como servicio como un negocio.",
        "wrong": [
          "Protesta política",
          "Curiosidad de investigación y encontrar nuevas vulnerabilidades",
          "Defensa nacional"
        ]
      },
      "3f7f9e3d-80f7-48e7-9191-e8a51e0fb5cd": {
        "q": "¿Cuál es el riesgo del shadow IT?",
        "a": "Aplicaciones y sistemas no autorizados, fuera de la visibilidad de seguridad",
        "x": "Un SaaS de marketing con datos de clientes es una brecha esperando ocurrir.",
        "wrong": [
          "Computadoras más lentas para el personal por software no gestionado",
          "Mayores costos de licencia",
          "Demasiados administradores"
        ]
      },
      "15f8eed0-4130-461f-b526-82c5b44759dd": {
        "q": "¿Qué significa TTP?",
        "a": "Tactics, Techniques, and Procedures: el manual del atacante",
        "x": "ATT&CK cataloga las TTP para que los defensores detecten patrones, no solo indicadores.",
        "wrong": [
          "Tools, Targets and Payloads usados en una campaña",
          "Threats, Tests and Patches",
          "Time, Type and Place"
        ]
      },
      "65a5d0df-0b09-413d-8377-c04c938cc9dc": {
        "q": "¿Por qué perfilar qué actores de amenaza te atacan?",
        "a": "Predice sus TTP probables para que las defensas coincidan con el adversario real",
        "x": "Un banco y un hospital enfrentan actores distintos.",
        "wrong": [
          "Lo exige la ley en la mayoría de los países",
          "Nombra al hacker individual detrás de los ataques",
          "Disuade a los atacantes cuando saben que la organización los vigila"
        ]
      },
      "afb7c764-cce7-4889-a90c-65af58705b63": {
        "q": "Hacktivista frente a Estado-nación: ¿en qué difieren sus operaciones?",
        "a": "Los hacktivistas quieren visibilidad; los Estados-nación quieren persistencia sigilosa",
        "x": "Uno desfigura tu página principal; el otro vive un año en tu red.",
        "wrong": [
          "No hay diferencia práctica",
          "Los Estados-nación son más ruidosos y buscan publicidad",
          "Los hacktivistas son más sigilosos y se quedan más tiempo"
        ]
      },
      "59e7c3bc-1f4a-4bf3-ad9b-cd5d8745888b": {
        "q": "¿Qué es un «script kiddie»?",
        "a": "Un atacante sin habilidad que usa herramientas ya hechas por otros",
        "x": "Peligroso de todos modos: las herramientas automatizadas no requieren habilidad.",
        "wrong": [
          "Un niño que está aprendiendo a hackear",
          "Un miembro junior del equipo de seguridad, de acuerdo con la práctica habitual, en este caso",
          "Un atacante que escribe exploits originales para nuevas vulnerabilidades"
        ]
      },
      "f1fa61fb-4495-42cb-a67e-47d8a2cf8c7f": {
        "q": "¿Qué es el espionaje corporativo en términos cibernéticos?",
        "a": "Robar secretos comerciales para ventaja empresarial",
        "x": "Tanto insiders como APT hacen este trabajo.",
        "wrong": [
          "Robar equipo físico de oficina",
          "Reunir evidencia para una demanda, en una configuración típica",
          "Investigar los informes públicos y anuales de los competidores"
        ]
      },
      "59965435-d2c4-4661-b97f-46ab21137c8d": {
        "q": "¿Por qué los insiders evitan la mayoría de las defensas perimetrales?",
        "a": "Ya tienen acceso legítimo y confianza",
        "x": "UEBA y el privilegio mínimo son las contramedidas.",
        "wrong": [
          "Los cortafuegos perimetrales son demasiado débiles para detener a cualquiera",
          "Los insiders son atacantes externos disfrazados",
          "Las VPN dejan que cualquiera evite el perímetro"
        ]
      },
      "ede3706e-78ad-4ea2-8497-b85785175ecb": {
        "q": "¿Qué es un ataque «evil maid»?",
        "a": "Acceso físico a un equipo dejado sin supervisión",
        "x": "El cifrado completo de disco más sellos de evidencia de manipulación lo mitigan.",
        "wrong": [
          "Un correo de phishing que se hace pasar por personal de un hotel sobre una reserva",
          "Un insider malicioso en el equipo de limpieza, en general",
          "Un ataque al Wi-Fi de un hotel desde el vestíbulo"
        ]
      },
      "da585db0-a1fd-4d25-8283-e97ab0056148": {
        "q": "¿Qué es un ataque a la cadena de suministro?",
        "a": "Comprometer a un proveedor o canal de actualización para llegar a sus clientes",
        "x": "SolarWinds: una actualización envenenada, miles de víctimas.",
        "wrong": [
          "Robo de envíos de hardware en tránsito",
          "Un DDoS contra el sitio web de un proveedor, en el marco de la operación diaria, en esta plataforma",
          "Un correo de phishing enviado al personal de un proveedor para robar sus contraseñas"
        ]
      },
      "4973bd79-0673-4b01-b87b-9b93a0077e18": {
        "q": "¿Phishing, spear phishing y whaling?",
        "a": "Señuelos masivos, individuos objetivo y altos ejecutivos",
        "x": "El whaling usa pretextos muy investigados contra la alta dirección.",
        "wrong": [
          "El whaling es masivo; el spear phishing apunta a ejecutivos",
          "El spear phishing es masivo; el whaling apunta a individuos",
          "Los tres son masivos; solo cambia el señuelo, en condiciones normales de operación"
        ]
      },
      "4c04378f-4870-4fd0-8b90-d93b06e4388b": {
        "q": "¿Qué es el vishing?",
        "a": "Phishing por voz: llamadas falsas que se hacen pasar por partes confiables",
        "x": "El clásico es «soporte de TI» pidiendo tu código MFA.",
        "wrong": [
          "Phishing por video",
          "Entrar al buzón de voz de una víctima para escuchar mensajes",
          "Phishing por virus"
        ]
      },
      "e4e01fc5-8e97-4617-b041-6ac4a8892216": {
        "q": "¿Qué es el smishing?",
        "a": "Phishing entregado por SMS o mensajes de texto",
        "x": "A menudo falsas alertas de entrega o de banco con enlaces maliciosos.",
        "wrong": [
          "Phishing por correo electrónico, en el marco de la operación diaria",
          "Phishing por redes sociales (en la mayoría de los entornos)",
          "Phishing entregado por aplicaciones de mensajería instantánea como Slack"
        ]
      },
      "7796b699-7356-4f2d-bbbc-99345e5db874": {
        "q": "¿Qué es el compromiso de correo empresarial (BEC)?",
        "a": "Correo de ejecutivo falsificado o secuestrado que ordena un fraude como transferencias",
        "x": "El BEC rara vez lleva malware: abusa de la confianza, así que capacita específicamente al personal de finanzas.",
        "wrong": [
          "Una función de cortafuegos que filtra el correo empresarial",
          "Correo empresarial cifrado",
          "Una familia de malware propagada por facturas"
        ]
      },
      "699f2226-234b-4cb9-9280-0ee167c23384": {
        "q": "¿Qué es el pretexting?",
        "a": "Inventar un escenario para extraer información o acceso",
        "x": "La llamada de «el nuevo contratista de TI necesita tu contraseña».",
        "wrong": [
          "Un guion que el personal de soporte sigue en cada llamada",
          "Probar software antes de su lanzamiento, en la mayoría de los despliegues reales",
          "Abrir tickets para solicitudes de acceso, en este flujo de trabajo"
        ]
      },
      "d3a7b719-1f84-498b-82ef-57e33aa4c927": {
        "q": "¿Qué es el baiting?",
        "a": "Atraer a las víctimas con algo tentador",
        "x": "La USB abandonada en el estacionamiento es el clásico.",
        "wrong": [
          "Inundar un buzón con spam (la variante habitual)",
          "Seguir a una persona autorizada por una puerta segura",
          "Llamar al personal haciéndose pasar por TI"
        ]
      },
      "cc7df6fe-d1c3-4719-a22a-844c272f36a7": {
        "q": "¿Qué es el tailgating (piggybacking)?",
        "a": "Seguir a una persona autorizada por una puerta asegurada",
        "x": "Mitígalo con esclusas, torniquetes y una cultura de cuestionar.",
        "wrong": [
          "Inundar una red con paquetes para que un equipo falle abierto",
          "Mirar a alguien teclear un PIN",
          "Buscar en documentos desechados, en el marco de la operación diaria, en este marco"
        ]
      },
      "462d6ea1-b559-4ea1-bc12-c2b5cf533473": {
        "q": "¿Qué es un ataque watering hole?",
        "a": "Comprometer los sitios web que tus objetivos frecuentan",
        "x": "En vez de atacar al objetivo, envenena su suministro de agua.",
        "wrong": [
          "Inundar la red del objetivo con tráfico",
          "Enviar al objetivo un adjunto malicioso",
          "Registrar un dominio parecido al del objetivo"
        ]
      },
      "5b8c16cf-cbb5-4490-bff3-67be04999174": {
        "q": "¿Qué es el typosquatting?",
        "a": "Registrar dominios parecidos como micros0ft.com",
        "x": "Se usa para páginas de phishing y cosecha de credenciales.",
        "wrong": [
          "Corregir errores de tecleo en correos de phishing",
          "Una función DNS que corrige nombres mal escritos",
          "Registrar las teclas en el teclado de una víctima para capturar URL tecleadas"
        ]
      },
      "11cad3e4-0b8f-4b25-9ff6-f6d2b202cf98": {
        "q": "¿Qué es una campaña de influencia?",
        "a": "Desinformación coordinada para moldear opinión o comportamiento",
        "x": "Los Estados-nación las ejecutan con personas falsas y botnets.",
        "wrong": [
          "Una campaña de marketing legítima",
          "Un DDoS coordinado contra sitios de noticias, para la mayoría de las cargas de trabajo",
          "Una campaña coordinada para parchear sistemas vulnerables en un sector"
        ]
      },
      "97fd2ac6-5eec-41ef-904a-46a534f02f8d": {
        "q": "¿Qué es el clone phishing?",
        "a": "Un correo legítimo copiado con enlaces maliciosos intercambiados",
        "x": "Más difícil de detectar porque el mensaje original era real.",
        "wrong": [
          "Enviar el mismo correo de phishing a muchas personas a la vez",
          "Copiar la página de inicio de sesión de un sitio web",
          "Clonar la tarjeta SIM de una víctima"
        ]
      },
      "c268d721-991f-4645-8b27-e3e84710deba": {
        "q": "¿Qué es el pharming?",
        "a": "Redirigir usuarios a sitios falsos mediante envenenamiento DNS",
        "x": "Incluso una URL tecleada correctamente llega a la copia del atacante.",
        "wrong": [
          "Minar criptomoneda en máquinas de víctimas sin consentimiento",
          "Phishing mediante sitios falsos de farmacia",
          "Cosechar direcciones de correo de sitios web"
        ]
      },
      "85248eae-316f-4237-8d79-26be0e6f1ecc": {
        "q": "¿Qué es el scareware?",
        "a": "Falsas advertencias de seguridad que empujan «soluciones» falsas",
        "x": "Clásico: «¡Tu PC está infectada! Llama a este número.»",
        "wrong": [
          "Antivirus legítimo que muestra alertas agresivas de actualización",
          "Un bloqueador de ventanas emergentes para navegadores, en la implementación habitual",
          "Ransomware que cifra archivos"
        ]
      },
      "2f7297f2-7969-407e-937c-7646230d4339": {
        "q": "¿Por qué funciona la ingeniería social?",
        "a": "Explota la confianza, la urgencia y la autoridad",
        "x": "La defensa es proceso y cultura: verifica fuera de banda.",
        "wrong": [
          "Los cortafuegos no pueden inspeccionar llamadas telefónicas",
          "Los usuarios son descuidados e imposibles de capacitar",
          "Las contraseñas son demasiado cortas para resistir adivinanzas"
        ]
      },
      "ad72cf92-0102-40d4-9bc1-dfceb2f12e65": {
        "q": "¿Qué es el dumpster diving (en seguridad)?",
        "a": "Recuperar información sensible de la basura desechada",
        "x": "Las políticas de trituración existen por esto.",
        "wrong": [
          "Sacar hardware de la pila de chatarra de un centro de datos para revenderlo",
          "Escanear una red en busca de puertos abiertos, en los supuestos habituales",
          "Recuperar archivos borrados de un disco, de acuerdo con la práctica habitual"
        ]
      },
      "64cbf754-994c-423c-a965-64ecd0a8e6c3": {
        "q": "¿Qué es el shoulder surfing?",
        "a": "Mirar a alguien teclear credenciales o PIN",
        "x": "Los filtros de privacidad son la solución barata.",
        "wrong": [
          "Un filtro de privacidad en la pantalla de una laptop",
          "Una cámara oculta grabando un cajero automático",
          "Leer pantallas a distancia capturando sus emisiones electromagnéticas"
        ]
      },
      "23578de6-aa03-479e-a7a1-c5369d917417": {
        "q": "¿Qué es un ataque quid pro quo?",
        "a": "Ofrecer un beneficio a cambio de acceso o información",
        "x": "«Soporte técnico gratuito» por tus credenciales de inicio de sesión.",
        "wrong": [
          "Intercambiar datos robados por criptomoneda, en resumen",
          "Un contrato que obliga a un proveedor a compartir datos con un cliente",
          "Intercambiar cintas de copia de seguridad con otra empresa"
        ]
      },
      "8c7ef068-a140-451a-ae9f-76b6a3484298": {
        "q": "Finanzas recibe una factura de proveedor con nuevos datos bancarios. ¿Cuál es la jugada?",
        "a": "Verificar el cambio mediante un número de teléfono conocido y confiable",
        "x": "La suplantación de proveedores es una variante principal del BEC.",
        "wrong": [
          "Pagarla rápido para mantener contento al proveedor, para la mayoría de las cargas de producción",
          "Responder al correo para confirmar el cambio",
          "Actualizar los datos bancarios ahora y revisar con el proveedor el mes siguiente"
        ]
      },
      "3bca4a9d-cac2-4258-9802-98d8226faeee": {
        "q": "¿Qué es un ataque de ingeniería social con deepfake?",
        "a": "Voz o video generado por IA que se hace pasar por una persona confiable",
        "x": "Verifica las solicitudes de alto riesgo por un segundo canal.",
        "wrong": [
          "Un videojuego que enseña phishing",
          "Una función de cortafuegos que detecta medios sintéticos en videollamadas",
          "Un cambiador de voz usado en llamadas de broma, en un entorno de producción típico, en los hechos"
        ]
      },
      "2d3665f2-ee3e-4e75-85dc-fc6948f6188e": {
        "q": "¿Qué es la elicitación?",
        "a": "Sacar información mediante conversación casual",
        "x": "Los atacantes hábiles nunca piden secretos directamente.",
        "wrong": [
          "Un proceso legal formal para obtener registros de una empresa",
          "Una orden judicial que exige información, en los supuestos habituales",
          "Borrar datos para cubrir huellas, en condiciones ordinarias de operación"
        ]
      },
      "eb464c6e-6d4d-4497-a0ed-5b0acb34505e": {
        "q": "¿Qué es el war-driving?",
        "a": "Conducir mapeando redes Wi-Fi",
        "x": "Encuentra puntos de acceso no autorizados y cifrado débil; los defensores también lo hacen.",
        "wrong": [
          "Marcar números telefónicos para encontrar módems",
          "Enviar correos de phishing desde un auto",
          "Interferir el Wi-Fi desde un vehículo en movimiento"
        ]
      },
      "804a81c9-dc58-46ab-b8d7-3cf94d1276f1": {
        "q": "¿Qué es el doxing?",
        "a": "Publicar información privada para avergonzar o intimidar",
        "x": "Protege la exposición de datos personales de los ejecutivos.",
        "wrong": [
          "Documentar sistemas para una auditoría",
          "Una verificación legal de antecedentes de un candidato",
          "Robar una base de datos y venderla"
        ]
      }
    }
  },
  "cy-malware": {
    "title": "Tipos de malware",
    "summary": "Del ransomware a los rootkits: qué hace cada uno y cómo se propaga.",
    "cards": {
      "4dc22917-d9f9-4a36-be57-c8bdbd47e5b6": {
        "q": "¿Qué es el ransomware?",
        "a": "Malware que cifra datos y exige pago por la clave",
        "x": "Las variantes modernas añaden doble extorsión: paga o lo filtramos.",
        "wrong": [
          "Malware que copia datos en silencio y amenaza con venderlos después",
          "Un borrador de disco que elimina archivos sin recuperación",
          "Una herramienta que protege carpetas con contraseña"
        ]
      },
      "402cf68d-80e9-4a79-a716-c68e6ab4d69c": {
        "q": "¿Qué es el ransomware de doble extorsión?",
        "a": "Cifra los datos Y amenaza con publicar los datos robados",
        "x": "Las copias de seguridad por sí solas no lo vencen: la exfiltración ya ocurrió.",
        "wrong": [
          "Cifrar archivos dos veces con dos claves distintas para que un descifrador no baste",
          "Dejar dos notas de rescate en cada carpeta, en este modelo",
          "Exigir dos pagos por un descifrador"
        ]
      },
      "d350f196-9603-40b3-9939-34ae716d4501": {
        "q": "¿Qué es un troyano?",
        "a": "Malware disfrazado de software legítimo",
        "x": "Nombrado por el caballo de Troya: el usuario lo instala voluntariamente.",
        "wrong": [
          "Un gusano que se propaga por redes sin ayuda",
          "Un virus que se adjunta a ejecutables, en esta red",
          "Un rootkit que se esconde dentro del núcleo"
        ]
      },
      "372d4648-6671-4301-9e22-a881038680f6": {
        "q": "¿Qué es un RAT?",
        "a": "Remote Access Trojan: da control remoto total de la máquina",
        "x": "Le entrega al atacante un teclado dentro de tu red.",
        "wrong": [
          "Remote Administration Tool: un producto legítimo de soporte para ayudar a usuarios",
          "Un gusano que se propaga por exploit remoto, en un entorno típico",
          "Un agente de copia de seguridad que copia archivos de forma remota"
        ]
      },
      "da785c97-d5f7-41d5-87b1-74be323eafbc": {
        "q": "Gusano frente a virus: ¿cuál es la diferencia?",
        "a": "Los gusanos se propagan solos; los virus necesitan un archivo anfitrión y acción del usuario",
        "x": "WannaCry se propagó como gusano vía EternalBlue; los virus se adjuntan a ejecutables.",
        "wrong": [
          "Los virus se propagan solos por redes; los gusanos necesitan un archivo anfitrión y un usuario que los ejecute",
          "Los gusanos solo se propagan por adjuntos de correo",
          "Los virus siempre se propagan más rápido que los gusanos, en la mayoría de los despliegues reales, en este entorno"
        ]
      },
      "0ad4d464-3c70-405a-bfba-258c44b103ba": {
        "q": "¿Qué es el malware sin archivos (fileless)?",
        "a": "Se ejecuta en memoria mediante herramientas legítimas, sin binario en disco",
        "x": "PowerShell más WMI más registro: difícil para el antivirus, visible para EDR y Sysmon.",
        "wrong": [
          "Malware que borra su propio instalador pero deja un binario en disco para persistencia",
          "Malware que se guarda cifrado en disco",
          "Una fuga de memoria que colapsa un sistema lentamente, en condiciones normales de operación"
        ]
      },
      "3b6a9cca-5666-4fac-a442-29577d7bf7a5": {
        "q": "¿Qué es un rootkit?",
        "a": "Malware que se esconde subvirtiendo el propio sistema operativo",
        "x": "Los rootkits en modo núcleo vencen la mayoría de la detección; reconstruye desde medios conocidos como buenos.",
        "wrong": [
          "Un archivo oculto en la carpeta de perfil de un usuario que lanza malware al iniciar sesión",
          "Un parche oficial del núcleo del proveedor, en la mayoría de los entornos",
          "Una cuenta de administrador oculta"
        ]
      },
      "3bf9996d-df19-4206-b8db-efff57c9aea9": {
        "q": "¿Qué es un bootkit?",
        "a": "Un rootkit que infecta el proceso de arranque, antes de que cargue el SO, en esta red",
        "x": "Sobrevive a reinstalaciones del SO; Secure Boot lo mitiga.",
        "wrong": [
          "Un programa en la carpeta de Inicio que se ejecuta cada vez que un usuario inicia sesión",
          "Una actualización firmada del cargador de arranque del proveedor, en condiciones estándar",
          "Una extensión maliciosa del navegador"
        ]
      },
      "dfa4a5bf-f32f-4586-9a7c-1ba9551afe58": {
        "q": "¿Qué es un keylogger?",
        "a": "Registra las teclas para robar credenciales",
        "x": "De hardware o software; el MFA resistente al phishing reduce la ganancia.",
        "wrong": [
          "Un gestor de contraseñas que teclea automáticamente inicios de sesión guardados en formularios",
          "Un controlador de teclado de un proveedor no confiable",
          "Una macro que repite texto tecleado, para esta aplicación"
        ]
      },
      "68cc8a90-5cd1-4756-94c9-fb4f46924648": {
        "q": "¿Qué es el spyware?",
        "a": "Monitorea la actividad en secreto y exfiltra datos",
        "x": "A menudo viene incluido con software «gratuito».",
        "wrong": [
          "Un grabador de pantalla instalado abiertamente para capacitación del personal",
          "Una extensión del navegador que bloquea anuncios, según la práctica habitual",
          "Una aplicación de ejercicio que sigue la ubicación, para este sistema"
        ]
      },
      "5e469ce9-5911-43f0-b369-939bebd461fa": {
        "q": "¿Qué es una bomba lógica?",
        "a": "Código malicioso que se activa por una condición o fecha",
        "x": "La venganza del administrador descontento: se activa cuando borran su cuenta.",
        "wrong": [
          "Una tarea programada que ejecuta mantenimiento a medianoche cada noche",
          "Un trabajo de copia de seguridad programado, en el marco de la operación diaria",
          "Un script de prueba dejado en producción, para este diseño"
        ]
      },
      "a8c22dfd-4e8b-47a3-97b6-dac59e28954e": {
        "q": "¿Qué es una puerta trasera (backdoor)?",
        "a": "Un método de acceso oculto que evita la autenticación normal",
        "x": "Plantada por atacantes, o dejada por proveedores.",
        "wrong": [
          "Un puerto de cortafuegos abierto deliberadamente para administración remota de TI",
          "Una entrada de repuesto guardada para recuperación ante desastres",
          "La VPN de soporte de un proveedor que requiere MFA, en esta arquitectura"
        ]
      },
      "51d9087c-7c40-4905-bcb7-f365d6f89e25": {
        "q": "¿Qué es un dropper?",
        "a": "Malware cuyo único trabajo es instalar la carga útil real",
        "x": "Pequeño y evasivo; la carga útil llega después.",
        "wrong": [
          "Un asistente legítimo de instalación que guía a los usuarios en la configuración",
          "Un enlace de descarga del navegador",
          "Un gestor de archivos que organiza descargas, en los despliegues típicos"
        ]
      },
      "834c54f5-9b24-4715-9db4-ad82fca648d5": {
        "q": "¿Downloader frente a dropper?",
        "a": "Un downloader trae la carga útil de forma remota; un dropper la lleva incrustada",
        "x": "Ambos son malware de primera etapa.",
        "wrong": [
          "Un dropper trae la carga útil de forma remota; un downloader la lleva incrustada, en uso ordinario",
          "Los downloaders son inofensivos; solo los droppers son malware, para el uso diario",
          "Los droppers siempre necesitan acceso a internet para funcionar, para la mayoría de las cargas de trabajo"
        ]
      },
      "5de71d64-b4cd-49e5-8e53-965cf1fae32d": {
        "q": "¿Qué es una botnet?",
        "a": "Una red de máquinas comprometidas controladas como una sola",
        "x": "Se alquila para DDoS, spam y minería de criptomonedas.",
        "wrong": [
          "Un clúster de cortafuegos que comparten una política y conmutan juntos",
          "Un conjunto de servidores detrás de un balanceador de carga, en breve",
          "Una red de intercambio de archivos entre pares, en la configuración habitual"
        ]
      },
      "e890529d-8f3c-4da3-be38-a91c651e1eda": {
        "q": "¿Qué es el cryptojacking?",
        "a": "Robar capacidad de cómputo para minar criptomoneda",
        "x": "Busca picos de CPU inexplicables, sobre todo en navegadores y en la nube.",
        "wrong": [
          "Un grupo de minería compartido que reparte justamente las recompensas de bloque entre miembros",
          "Secuestrar las claves privadas de una billetera de criptomoneda",
          "Alquilar máquinas infectadas por hora, en la implementación habitual"
        ]
      },
      "49b71e17-957c-4a5b-ba4b-344b860fae88": {
        "q": "¿Qué es un wiper?",
        "a": "Destruye datos sin opción de recuperación",
        "x": "NotPetya se hizo pasar por ransomware pero era un wiper.",
        "wrong": [
          "Un formateador de disco que prepara una unidad para reutilizarla",
          "Una herramienta de limpieza que borra archivos temporales",
          "Ransomware que guarda una copia de la clave"
        ]
      },
      "883597f3-87d6-43ce-932d-7ac892547bea": {
        "q": "¿Scareware frente a ransomware?",
        "a": "El scareware finge una infección; el ransomware sí cifra, para este diseño",
        "x": "Ambos exigen pago; solo uno tiene poder real.",
        "wrong": [
          "Son lo mismo",
          "El scareware cifra archivos; el ransomware solo finge",
          "El ransomware finge; el scareware roba datos"
        ]
      },
      "aedeef3f-07a9-4139-bc94-feee5632ed6f": {
        "q": "¿Qué es el ransomware como servicio?",
        "a": "Delincuentes alquilan kits de ransomware a afiliados por una parte de las ganancias",
        "x": "Bajó el nivel de habilidad necesario para ataques de ransomware.",
        "wrong": [
          "Software con licencia que prueba defensas contra ransomware por una tarifa mensual, de esta manera",
          "Un servicio de copia de seguridad en la nube que protege contra ransomware, en esta aplicación",
          "Un programa gubernamental que descifra archivos gratis"
        ]
      },
      "f0463a1c-05b0-44ab-baeb-33cbdf554391": {
        "q": "¿Qué es el process hollowing?",
        "a": "Reemplazar la memoria de un proceso legítimo con código malicioso",
        "x": "svchost.exe ejecutando ransomware: el EDR detecta la anomalía.",
        "wrong": [
          "Vaciar la papelera de reciclaje para destruir evidencia, en este servicio",
          "Crear un archivo señuelo vacío en disco",
          "Matar un proceso de seguridad para que ya no pueda monitorear el host"
        ]
      },
      "8f3bb753-09e2-4187-85ed-2d6759f2898d": {
        "q": "¿Qué es la inyección de DLL?",
        "a": "Forzar a un proceso en ejecución a cargar una DLL maliciosa",
        "x": "Permite que el malware se esconda dentro de procesos confiables.",
        "wrong": [
          "Instalar un controlador firmado del proveedor de hardware",
          "Actualizar una biblioteca compartida a una versión nueva",
          "Cargar una DLL desde la propia carpeta de la aplicación"
        ]
      },
      "fbb1e5c5-f9b8-4821-a315-2c76903afaf4": {
        "q": "¿Qué es un packer (crypter)?",
        "a": "Comprime o cifra malware para evadir la detección por firmas",
        "x": "Los binarios empaquetados de alta entropía son una señal de alerta en análisis estático.",
        "wrong": [
          "Una herramienta de compresión como zip, usada para reducir instaladores para descargar",
          "Una actualización de firmas para antivirus, para este despliegue",
          "Una herramienta para respaldar binarios"
        ]
      },
      "cabeca1d-fa68-4550-8b1b-971b0561917d": {
        "q": "¿Malware polimórfico frente a metamórfico?",
        "a": "El polimórfico vuelve a cifrar cada copia; el metamórfico reescribe su propio código",
        "x": "Ambos vencen la detección basada en hash.",
        "wrong": [
          "El metamórfico vuelve a cifrar cada copia; el polimórfico reescribe su propio código, en condiciones normales",
          "Ambos son gusanos que se propagan solos",
          "Ninguno cambia; solo difieren en la carga útil, en la mayoría de los despliegues reales, en uso normal"
        ]
      },
      "6c2fe1c3-8384-4d28-a625-2d6c8e518f2a": {
        "q": "¿Qué es la esteganografía en el malware?",
        "a": "Ocultar cargas útiles dentro de imágenes u otros archivos inocentes",
        "x": "Un meme.png que suelta un RAT.",
        "wrong": [
          "Un archivo zip protegido con contraseña que contiene los archivos de la carga útil",
          "Una marca de agua visible en una imagen",
          "Una carpeta oculta cuyo nombre empieza con un punto, como regla general"
        ]
      },
      "b074eb83-e7cc-47c2-b5c4-444ad91b1142": {
        "q": "¿Por qué el malware de macros sigue siendo un vector inicial principal?",
        "a": "Las macros maliciosas de Office llegan como adjuntos que parecen confiables",
        "x": "Deshabilita las macros por defecto; capacita a los usuarios sobre la trampa de habilitar contenido.",
        "wrong": [
          "Las macros están firmadas por Microsoft, así que usuarios y antivirus confían en ellas",
          "Office ya no se usa ampliamente",
          "El antivirus nunca escanea documentos de Office, en condiciones normales de operación, en este marco"
        ]
      },
      "6a3b5a8d-5f77-4ae9-96dc-1afb9b1d31ef": {
        "q": "¿Qué es el malvertising?",
        "a": "Anuncios maliciosos servidos por redes publicitarias legítimas",
        "x": "Incluso sitios reputados pueden servirlos, de ahí los bloqueadores de anuncios empresariales.",
        "wrong": [
          "Una ventana emergente que vende un producto falso directamente al visitante",
          "Correo spam que anuncia productos falsos",
          "Anuncios de televisión de antivirus falsos, tal como se indica aquí"
        ]
      },
      "68078e62-c180-47fd-bb8c-fc85ee907826": {
        "q": "¿Cuál es el principal vector de malware en celulares?",
        "a": "Aplicaciones troyanizadas y enlaces de smishing",
        "x": "Quédate con las tiendas oficiales y revisa los permisos de las aplicaciones.",
        "wrong": [
          "Solicitudes de emparejamiento Bluetooth de equipos cercanos",
          "Terminales de pago NFC",
          "Llamadas de voz de números desconocidos, en conjunto"
        ]
      },
      "0462d81d-1c7e-4c1f-9b24-b9cc023ef1d8": {
        "q": "¿Qué es el malware de firmware/UEFI?",
        "a": "Infecta por debajo del SO y sobrevive a borrados de disco",
        "x": "El arranque medido y las actualizaciones de firmware lo mitigan.",
        "wrong": [
          "Una actualización de BIOS del proveedor que corrige un error de la placa base",
          "Malware común guardado en la carpeta de Windows, tal como se describe aquí",
          "Un controlador de hardware defectuoso"
        ]
      },
      "f85cf99e-b306-43bb-8f18-92ac7d66d2a3": {
        "q": "Adware: ¿molestia o amenaza?",
        "a": "Ambas: anuncios agresivos, y a menudo spyware incluido",
        "x": "Trata el adware inesperado como indicador de compromiso.",
        "wrong": [
          "Solo una molestia, nunca un problema de seguridad, para esta configuración",
          "Siempre inofensivo una vez que el usuario cierra los anuncios",
          "Un error del navegador, nunca software instalado, en la operación diaria"
        ]
      }
    }
  },
  "cy-threat-intel": {
    "title": "Inteligencia de amenazas y caza de amenazas",
    "summary": "Convertir la inteligencia en cacerías y las cacerías en detecciones.",
    "cards": {
      "7f015e06-1e60-4f7e-8b36-8b079577e791": {
        "a": "Tendencias a largo plazo para líderes frente a TTP/IoC defensores",
        "q": "¿Inteligencia de amenazas estratégica frente a táctica?",
        "wrong": [
          "Feeds comerciales pagados frente a feeds gratuitos de código abierto",
          "Fuentes internas frente a fuentes externas de inteligencia bruta, en el caso descrito",
          "Son exactamente lo mismo para los equipos de defensa aquí mismo, en este sistema"
        ],
        "x": "La inteligencia operacional cubre campañas específicas."
      },
      "cc73fe96-bf1b-429a-992d-3a183ceedcc2": {
        "a": "Dirección, recopilación, procesamiento, análisis, difusión, retroalimentación",
        "q": "¿Qué es el ciclo de vida de la inteligencia?",
        "wrong": [
          "Planificar, atacar, reportar y repetir el ciclo cada trimestre en la práctica en el día a día",
          "Detectar, contener, recuperar los sistemas tras un incidente en el día a día, a diario",
          "Escanear, parchear, verificar vulnerabilidades de los sistemas en este contexto"
        ],
        "x": "Empieza por los requisitos, no por los feeds."
      },
      "6e59a3ef-2482-46e5-9b14-00a5bcd1ebbb": {
        "a": "Una hipótesis de caza es una afirmación comprobable sobre el comportamiento atacante en tu entorno: sin verificar en registros, nada que probar",
        "q": "¿Por qué una hipótesis de caza debe ser comprobable contra la telemetría, en lugar de una sospecha vaga?",
        "wrong": [
          "Porque una hipótesis es una firma de detección del proveedor: su regla ya dice qué buscar, probarla solo confirma la regla del proveedor en la práctica",
          "Porque una hipótesis debe nombrar una sola vulnerabilidad de un equipo en el día a día en este contexto para los equipos sobre el terreno, para este diseño",
          "Porque una hipótesis es una alerta que ya se disparó antes aquí en este contexto para los equipos sobre el terreno en un entorno real, en uso ordinario"
        ],
        "x": "P. ej. «Los atacantes usan tareas programadas para persistencia en servidores»."
      },
      "e6b5cc6b-45f4-4673-9ea5-c32f7c3bd489": {
        "a": "Listar vulnerabilidades conocidas explotadas en el mundo real",
        "q": "¿Para qué sirve el catálogo KEV de CISA?",
        "wrong": [
          "Listar cada CVE publicado con su puntuación CVSS y aviso aquí, en breve",
          "Puntuar la severidad técnica de vulnerabilidades conocidas aquí",
          "Almacenar muestras de malware para análisis posterior aquí mismo"
        ],
        "x": "Parchea los elementos KEV primero. Las agencias federales de EE. UU. tienen plazos."
      },
      "a0739ea3-e546-450d-adaf-ccb83c1401c1": {
        "a": "La probabilidad de que una vulnerabilidad se explote pronto",
        "q": "¿Qué estima EPSS?",
        "wrong": [
          "La severidad técnica de la falla si se explotara con éxito aquí",
          "Si ya existe un parche del proveedor para esta falla concreta",
          "Qué actor de amenazas explotará esta vulnerabilidad concreta"
        ],
        "x": "Combínalo con CVSS y contexto de activos para priorizar."
      },
      "37445ac5-714e-4afc-9a2e-7efd7fdfa318": {
        "a": "Identificar quién está detrás de un ataque concreto aquí",
        "q": "¿Qué es la atribución en inteligencia de amenazas?",
        "wrong": [
          "Calificar el riesgo que un ataque supone para la empresa aquí",
          "Bloquear las direcciones IP del atacante en el cortafuegos aquí",
          "Escribir el informe del incidente tras el compromiso sufrido"
        ],
        "x": "Difícil y a menudo menos útil que conocer los TTP."
      },
      "0b727ad0-afe8-40e4-8628-e3ec44bd816e": {
        "a": "Etiquetas sobre cuán ampliamente puede compartirse la inteligencia",
        "q": "¿Qué es el TLP (Traffic Light Protocol)?",
        "wrong": [
          "Una escala de severidad de muestras, de baja a crítica aquí en la práctica",
          "Un conjunto de plantillas de reglas de cortafuegos listas aquí en el día a día",
          "Un ajuste de calidad de servicio de red para flujos de voz en este contexto"
        ],
        "x": "TLP:RED (destinatarios nombrados) a TLP:CLEAR (público)."
      },
      "faf6588b-d25d-4547-9f66-e4c3fdf4f424": {
        "a": "Contar ocurrencias de un valor para encontrar los raros",
        "q": "¿Qué es el stack counting en la caza?",
        "wrong": [
          "Contar paquetes por equipo para encontrar las máquinas cargadas",
          "Medir uso de memoria por proceso en cada servidor de la flota",
          "Contar tickets de soporte por categoría de problema recibido"
        ],
        "x": "Los autoruns o procesos raros en una flota destacan."
      },
      "fd3ee9b6-820c-430d-aee9-369b093aa16f": {
        "a": "Una detección automatizada nueva o mejorada en su lugar",
        "q": "¿Qué debería producir una caza exitosa?",
        "wrong": [
          "Nada en absoluto, si no se encontró ningún atacante en la flota",
          "Una prueba de penetración del área cazada por seguridad aquí",
          "Una nueva regla de cortafuegos bloqueando direcciones vistas"
        ],
        "x": "Las cacerías que no encuentran nada igualmente documentan la cobertura."
      },
      "791a5b12-9cb6-4a7d-9646-d2166d2fe0ae": {
        "a": "Alertas de alta fidelidad: los legítimos no tocan los señuelos",
        "q": "¿Cuál es la ventaja clave de la tecnología de engaño?",
        "wrong": [
          "Bloquea cada ataque antes de los sistemas reales de producción, para este despliegue",
          "Bloquea cada ataque antes de los sistemas de producción reales, para esta aplicación",
          "No necesita mantenimiento una vez desplegada en producción aquí"
        ],
        "x": "Los honeytokens como credenciales falsas en memoria atrapan el movimiento lateral."
      }
    }
  },
  "cy-detection-labs": {
    "title": "Ejercicios prácticos de detección",
    "summary": "Busca los rastros reales de las simulaciones CyberSecurity_Lab (ejecútalas y luego detéctalas).",
    "cards": {
      "4e9bc9e4-5f87-4738-b099-461bc3d7a16f": {
        "a": "Una ráfaga de 401 con muchos usuarios distintos, una fuente, en /login",
        "q": "En el lab de ataques web, ¿qué delata el credential stuffing (T1110)?",
        "wrong": [
          "Un pico de 404 en muchas rutas distintas, una fuente, en poco tiempo en la práctica",
          "Una fuente tocando muchos puertos en secuencia rápida aquí mismo en el día a día",
          "Una sola conexión lenta mantenida abierta durante minutos aquí en este contexto"
        ],
        "x": "El evento auth_failure_threshold_exceeded del lab marca dónde se dispara la alerta; persigue cualquier ráfaga de 401 que termine en 200."
      },
      "b74b05b6-ab50-4251-95c3-65fee3d13646": {
        "a": "Un pico de 404 en muchas rutas distintas, una fuente, algunos 200 revelando contenido",
        "q": "¿Cuál es la firma de enumeración / dir-busting (T1595)?",
        "wrong": [
          "Una ráfaga de 401 en un endpoint de inicio de sesión, muchos usuarios en la práctica en el día a día",
          "Cuerpos POST entrantes grandes a un formulario de subida aquí en el día a día en este contexto",
          "Conexiones salientes regularmente espaciadas en el tiempo aquí en este contexto para los equipos"
        ],
        "x": "Caza la tasa de 404 y el conteo de URL distintas por fuente; accesos a /.git, /.env, /wp-admin son señal alta."
      },
      "3fa7b3f2-e272-47db-8be9-b841fd47e28a": {
        "a": "Es el endpoint de metadatos de instancia en la nube aquí",
        "q": "El ejercicio SSRF apunta un parámetro url= a 169.254.169.254: ¿por qué es la joya de la corona?",
        "wrong": [
          "Es un servidor raíz DNS alcanzable desde cada instancia aquí",
          "Es la puerta de enlace predeterminada de la VPC de producción",
          "Es un nodo perimetral CDN público cerca de los usuarios aquí"
        ],
        "x": "Un nivel web nunca debería obtener una URL suministrada por el usuario que resuelva a link-local/loopback; exige IMDSv2 y bloquea salida link-local."
      },
      "432db3a9-6cb4-453b-a5a6-b7e1b0e96102": {
        "a": "Decodificar una vez antes de comparar y vigilar la doble codificación que una decodificación deja como %2e",
        "q": "Un parámetro file= llega como ..%2f..%2fetc/passwd. ¿Cuál es la lección de detección?",
        "wrong": [
          "Bloquear solo la cadena literal ../ y su forma Windows de barra inversa, sin decodificar la entrada primero en la regla",
          "Confiar en que el navegador normalice la ruta recibida aquí en el día a día en este contexto para los equipos",
          "Comparar los bytes brutos sin decodificar la entrada antes en este contexto para los equipos sobre el terreno"
        ],
        "x": "Path traversal (T1083) se esconde en formas codificadas y de barras mixtas; canonicaliza y luego confina a un directorio base."
      },
      "06b94d82-542e-4a46-a1be-95be99308f69": {
        "a": "Volumétrica: solicitudes por segundo muy altas; slowloris: pocas solicitudes manteniendo muchas conexiones",
        "q": "En el lab DDoS, ¿cómo distingues una inundación volumétrica de slowloris?",
        "wrong": [
          "Volumétrica: pocas conexiones largas; slowloris: solicitudes por segundo muy altas en conexiones reutilizadas continuamente aquí",
          "Por el puerto de origen de cada conexión abierta a la víctima en el día a día en este contexto para los equipos",
          "Por el método HTTP usado en las solicitudes del ataque aquí en este contexto para los equipos sobre el terreno"
        ],
        "x": "El lab expone peak_rps frente a peak_concurrent frente a total_requests, así que la métrica reveladora difiere por ataque."
      },
      "637c5016-da6e-40f1-a279-8ca6aa8fdace": {
        "a": "Los flujos/solicitudes iniciados superan ampliamente a los completados",
        "q": "El vector rapidreset del lab DDoS modela CVE-2023-44487. ¿Cuál es su firma?",
        "wrong": [
          "Una saturación de ancho de banda constante, de muchas fuentes a la vez en la práctica",
          "Solicitudes de muchas URL únicas en el sitio objetivo aquí en el día a día",
          "Una conexión larga mantenida abierta durante horas seguidas en este contexto"
        ],
        "x": "La métrica aborted_connections del lab sube mientras total_requests se mantiene bajo; en HTTP/2 real ves HEADERS y luego RST_STREAM."
      },
      "14c20096-0377-4843-81b0-0834f02a47b6": {
        "a": "connflood abre un socket nuevo por solicitud; volumétrica reutiliza keep-alive",
        "q": "connflood frente a volumétrica: ¿qué las distingue en la víctima?",
        "wrong": [
          "Envían tráfico idéntico a la víctima en todos los casos aquí en la práctica en el día a día",
          "connflood usa solo datagramas UDP sin conexión establecida en el día a día, para el uso diario",
          "El tráfico volumétrico nunca completa un handshake completo en este contexto, en muchos casos"
        ],
        "x": "Compara total_connections con total_requests; la rotación de conexiones agota la cola de aceptación y los puertos efímeros."
      },
      "79fef7a9-30d7-4805-ba2d-9973d5307c30": {
        "a": "No falsifica ninguna IP de origen en sus solicitudes enviadas",
        "q": "¿Por qué el lab de amplificación puede medir un factor pero nunca atacar a nadie?",
        "wrong": [
          "Usa TCP, que no puede alcanzar a una víctima forjada aquí mismo",
          "Sus respuestas están cifradas de extremo a extremo por seguridad",
          "Se ejecuta con derechos de administrador en la máquina anfitriona"
        ],
        "x": "La reflexión real forja la IP de la víctima como origen de la consulta; sin falsificación estudias el factor de forma segura."
      },
      "5313b218-44e7-41cf-abe0-01de4d0e7bfb": {
        "a": "memcached en UDP 11211, a 10.000x o más en la práctica",
        "q": "¿Qué vector de reflexión UDP tiene el mayor factor de amplificación publicado?",
        "wrong": [
          "NTP monlist en UDP 123, a unas 556x en la práctica común aquí",
          "SSDP en UDP 1900, a unas 31x en la práctica común aquí mismo",
          "DNS en UDP 53, a unas 54x en la práctica común aquí mismo"
        ],
        "x": "La tabla de amplificación de CISA lista memcached a 10.000x–51.000x, NTP monlist (UDP 123) a ~556x, SSDP (UDP 1900) ~31x y DNS (UDP 53) ~28x–54x."
      },
      "b835cedd-81f8-4dd1-a01f-3c6fd42c5406": {
        "a": "Una extensión doble o incoherente con el tipo real aquí",
        "q": "En el lab de tarjeta de regalo, ¿qué rasgo en disco marca el señuelo disfrazado (T1036)?",
        "wrong": [
          "Un tamaño de archivo inusualmente grande para su tipo aquí mismo",
          "Una extensión .docx en el archivo descargado por el usuario",
          "Un atributo de solo lectura en el archivo descargado recibido"
        ],
        "x": "Correlaciona un archivo descargado (MOTW / Zone.Identifier) con una creación de proceso posterior donde se ejecuta."
      },
      "13b123d8-ea18-43eb-9426-5028b3534583": {
        "a": "Event ID 12/13 de Sysmon en ...\\CurrentVersion\\Run, o un diff de Autoruns",
        "q": "La etapa de persistencia del lab escribe una clave Run. ¿Qué telemetría la atrapa?",
        "wrong": [
          "Event ID 3 de Sysmon (conexión de red) del proceso que fijó la clave en la práctica",
          "Un 404 en los registros del servidor web de la empresa aquí en el día a día",
          "Un error de certificado TLS en la conexión saliente objetivo en este contexto"
        ],
        "x": "Alerta sobre nuevos valores Run/RunOnce que lancen un intérprete o un archivo en una ruta escribible por el usuario."
      },
      "4bf55836-4065-4423-afda-9c32bd6dbd3b": {
        "a": "Event ID 4698 de Security, o schtasks.exe en telemetría de procesos",
        "q": "La etapa de persistencia también simula una tarea programada. ¿Cuál es el registro revelador?",
        "wrong": [
          "Event ID 4624 (inicio de sesión exitoso) de la cuenta que creó la tarea",
          "Una consulta DNS al dominio de la tarea programada creada aquí, en este caso",
          "Una regla de permiso de cortafuegos para el tráfico saliente, por lo general"
        ],
        "x": "Una nueva tarea con activador de inicio de sesión/arranque ejecutando un script es persistencia clásica; haz línea base y diff."
      },
      "589a5e59-432e-482e-b766-d6ef18ff6422": {
        "a": "Busca la periodicidad de los check-ins, no el volumen",
        "q": "¿Cómo cazas el beacon C2 del lab (T1071)?",
        "wrong": [
          "Busca una descarga grande única desde el equipo objetivo aquí",
          "Busca un puerto aleatorio nuevo en cada conexión saliente aquí",
          "Busca una ráfaga de tráfico seguida de un largo silencio aquí"
        ],
        "x": "Grafica las marcas c2_beacon_sent regularmente espaciadas; pocos bytes más alta regularidad es la señal, incluso con jitter."
      },
      "41c04dc3-a0fd-42cd-9a0c-1b5665e0d72d": {
        "a": "Es la clave de respuestas del ejercicio de detección",
        "q": "¿Para qué sirve que cada lab escriba un archivo events.jsonl?",
        "wrong": [
          "Envía los datos capturados al instructor del curso que sigues",
          "Almacena las credenciales usadas en el lab de detección aquí",
          "Es la carga útil del ataque simulado por el lab aquí mismo"
        ],
        "x": "Ejecuta el ejercicio, captura con Sysmon/EDR/Wireshark y luego compara tus detecciones con el informe y la detección."
      }
    }
  },
  "cy-vulns": {
    "title": "Tipos de vulnerabilidades y mitigaciones",
    "summary": "De las fallas zero-day a las condiciones de carrera: las clases de fallas que evalúa Security+.",
    "cards": {
      "1a1409be-81e1-4927-84e3-cd86612c6643": {
        "a": "Una falla explotada antes de que el proveedor la conozca o la parchee para los equipos",
        "q": "¿Qué es una vulnerabilidad zero-day?",
        "wrong": [
          "Una falla parcheada por el proveedor pero que muchas organizaciones aún no han instalado",
          "Una falla conocida esperando su parche programado aquí mismo en el día a día, en los hechos",
          "Una falla con código de exploit público disponible en línea en este contexto, como se indica"
        ],
        "x": "Aún no existe parche: mitiga con aislamiento y monitoreo."
      },
      "a4d944fa-f25d-4d39-99e5-0661795776f8": {
        "a": "Reportar una falla en privado y dar al proveedor tiempo de corregir",
        "q": "¿Qué es la divulgación responsable?",
        "wrong": [
          "Vender el exploit a un intermediario que promete pasarlo al proveedor",
          "Guardar silencio completo sobre la falla descubierta por azar, para esta red",
          "Publicar la falla el mismo día de su descubrimiento público, en resumen"
        ],
        "x": "Frente a divulgación completa: publicar de inmediato."
      },
      "009f8312-947a-4c7f-b1e5-e91263f76ca6": {
        "a": "Escribir más allá de los límites de un búfer para corromper memoria o secuestrar la ejecución",
        "q": "¿Qué es un desbordamiento de búfer?",
        "wrong": [
          "Un disco que se llena hasta que el programa ya no puede escribir sus archivos temporales en la práctica",
          "Demasiadas conexiones simultáneas a un servidor web expuesto en el día a día en este contexto, en este caso",
          "Una función recursiva agotando la pila de llamadas del programa en este contexto para los equipos"
        ],
        "x": "Mitigado por lenguajes seguros, ASLR, DEP/NX y canarios de pila."
      },
      "c7785ef2-439b-47ba-891e-2e221748760f": {
        "a": "Aleatoriza la disposición de memoria para que los exploits no encuentren sus objetivos",
        "q": "¿Qué es ASLR?",
        "wrong": [
          "Un valor secreto colocado en la pila que detecta sobrescrituras antes de que una función retorne",
          "Borrar la memoria al apagar para que nada se filtre del sistema en el día a día, a diario",
          "Un límite de cuánta memoria puede usar un proceso aquí mismo en este contexto, para este fin"
        ],
        "x": "Address Space Layout Randomization; evadido mediante fugas de información."
      },
      "2cd9854a-2990-4107-ae00-3ed01113b3b4": {
        "a": "Explotar la brecha entre una comprobación de seguridad y su uso",
        "q": "¿Qué es una condición de carrera (TOCTOU)?",
        "wrong": [
          "Dos paquetes de red llegando desordenados y corrompiendo una sesión",
          "Una CPU demasiado lenta para terminar una tarea a tiempo aquí, en este contexto",
          "Dos usuarios editando el mismo documento al mismo tiempo aquí, en este despliegue"
        ],
        "x": "Time-of-check to time-of-use: la comprobación pasa y luego el archivo se intercambia."
      },
      "b71874aa-bf8f-4bb8-84c8-41ab06e83391": {
        "a": "Insertar SQL en la entrada para manipular la base de datos",
        "q": "¿Qué es la inyección SQL?",
        "wrong": [
          "Una sentencia mal escrita que ralentiza la base para cada usuario",
          "Una copia de seguridad de base copiada fuera del sitio aquí",
          "Un procedimiento almacenado que se ejecuta con horario aquí"
        ],
        "x": "Corrígela con consultas parametrizadas: nunca concatenes cadenas SQL."
      },
      "cdf9c2d8-6734-42d7-9853-1cb7e7822281": {
        "a": "SQLi donde el atacante infiere datos de respuestas verdadero/falso",
        "q": "¿Qué es la inyección SQL ciega?",
        "wrong": [
          "Una consulta que la base ejecuta sin escribirla en el registro de auditoría",
          "Inyección SQL transportada dentro de parámetros cifrados aquí, en el caso descrito",
          "Una consulta programada para ejecutarse después de medianoche, en este marco"
        ],
        "x": "Más lenta que la SQLi clásica pero igual de peligrosa."
      },
      "e12a5037-bc44-4379-b661-2ccea5508d75": {
        "a": "Inyectar scripts que se ejecutan en los navegadores de las víctimas",
        "q": "¿Qué es el cross-site scripting (XSS)?",
        "wrong": [
          "Un complemento del navegador que inyecta anuncios en cada página visitada",
          "Una falla del lado del servidor que ejecuta comandos del SO, brevemente",
          "Una falla que forja solicitudes desde una víctima con sesión, en general"
        ],
        "x": "Roba sesiones; corrige con codificación de salida y Content Security Policy."
      },
      "ade88310-520a-460b-a360-a39ddf7c5c05": {
        "a": "Almacenado: en servidor; reflejado: una solicitud; DOM: JS del cliente",
        "q": "¿XSS almacenado frente a reflejado frente a DOM?",
        "wrong": [
          "El almacenado dura una solicitud; el reflejado persiste en el servidor en la práctica",
          "El XSS DOM se ejecuta en el servidor, no en el cliente aquí en el día a día",
          "Son tres nombres para exactamente el mismo ataque web aquí en este contexto"
        ],
        "x": "El almacenado es el peor: cada visitante es alcanzado."
      },
      "d07a61de-48c7-40fa-b994-26002d2c958d": {
        "a": "Engañar a un navegador con sesión para acciones no deseadas para los equipos",
        "q": "¿Qué es CSRF?",
        "wrong": [
          "Robar una cookie de sesión mediante script inyectado y reutilizarla en otro lugar",
          "Plantar un token de sesión forjado en el navegador víctima en el día a día, en realidad",
          "Hacer phishing de la contraseña del usuario con un formulario falso, con este enfoque"
        ],
        "x": "Los tokens anti-CSRF y las cookies SameSite lo mitigan."
      },
      "b623e7d1-1dd2-4139-9416-177fc4dcbe40": {
        "a": "Analizadores XML que resuelven entidades externas para leer archivos o disparar SSRF",
        "q": "¿Qué es XXE?",
        "wrong": [
          "Un esquema XML que define qué etiquetas puede contener un documento en la práctica en el día a día",
          "Esconder código malicioso en comentarios XML del archivo aquí en el día a día en este contexto",
          "Un sitemap XML que lista cada página del sitio web en cuestión en este contexto, en la mayoría de los casos"
        ],
        "x": "Desactiva la resolución de entidades externas; prefiere JSON."
      },
      "bbbbdf7c-518f-4a3e-b0d4-b978908c3148": {
        "a": "Capturar datos válidos — como un token de autenticación — y reenviarlos",
        "q": "¿Qué es un ataque de repetición?",
        "wrong": [
          "Restaurar una copia antigua sobre los datos actuales, perdiendo los cambios",
          "Reenviar un correo de restablecimiento de contraseña aquí mismo, en este escenario",
          "Reejecutar una transacción fallida en el sistema de pagos en este contexto"
        ],
        "x": "Mitiga con nonces y marcas de tiempo."
      },
      "2d6ab43c-29c2-4b78-8d68-cfff236b9116": {
        "a": "Forzar a una víctima a usar un ID de sesión conocido por el atacante",
        "q": "¿Qué es la fijación de sesión?",
        "wrong": [
          "Un tiempo de espera de sesión que cierra sesión tras treinta minutos de inactividad",
          "Parchear un error en la gestión de sesiones de la aplicación en el día a día",
          "Una regla de cortafuegos fijada a una sesión concreta aquí en este contexto"
        ],
        "x": "Regenera los ID de sesión al iniciar sesión."
      },
      "8bb22b73-511a-48e5-a541-1e170a6f3c4a": {
        "a": "Forzar cripto más débil, p. ej. despojar TLS hasta HTTP para los equipos",
        "q": "¿Qué es un ataque de degradación?",
        "wrong": [
          "Volver a la versión anterior de la aplicación tras una actualización fallida",
          "Adivinar una contraseña débil por fuerza bruta automatizada en el día a día",
          "Desactivar los derechos de administrador de un usuario aquí en este contexto"
        ],
        "x": "HSTS y la aplicación de versiones de protocolo lo mitigan."
      },
      "1b23d679-50d0-4360-a882-852abb1fe1f2": {
        "a": "Extraer secretos del tiempo, la potencia o el comportamiento de caché",
        "q": "¿Qué es un ataque de canal lateral?",
        "wrong": [
          "Una respuesta lenta causada por congestión de red entre dos sitios en la práctica",
          "Un canal oculto usado para sacar datos a escondidas aquí mismo en el día a día",
          "Inyectar código mediante un puerto sin usar del servidor aquí en este contexto"
        ],
        "x": "Spectre y Meltdown abusaban de la ejecución especulativa de CPU (mitigado con microcódigo, aislamiento de tablas de páginas del núcleo y barreras del compilador); el código de tiempo constante defiende la cripto contra el tiempo."
      },
      "462fa952-cc2f-4c7d-9434-f867c5620e29": {
        "a": "Aritmética que da la vuelta, corrompiendo tamaños y asignaciones",
        "q": "¿Qué es un desbordamiento de entero?",
        "wrong": [
          "Un error de redondeo que pierde una fracción de centavo en cada transacción",
          "Un archivo demasiado grande para caber en el disco de almacenamiento",
          "Un número demasiado grande para mostrarse en la pantalla aquí, en esta plataforma"
        ],
        "x": "Una primitiva clásica de corrupción de memoria."
      },
      "47d212ae-faf4-44c8-8381-6a68e0b862d8": {
        "a": "Usar memoria después de liberarla, dejando que atacantes la controlen",
        "q": "¿Qué es use-after-free?",
        "wrong": [
          "Un programa que nunca devuelve memoria innecesaria, usando lentamente toda la RAM",
          "Un bloque liberado devuelto al pool de memoria del sistema operativo, para este servicio",
          "Una lista libre de bloques esperando reutilización por la app en este contexto"
        ],
        "x": "Una primitiva común de exploit de navegador."
      },
      "ec98d851-b5ae-4ef1-b422-67fe191ff196": {
        "a": "Manipular consultas de directorio mediante entrada sin sanitizar",
        "q": "¿Qué es la inyección LDAP?",
        "wrong": [
          "Un trabajo nocturno que copia usuarios de RR. HH. al directorio sin validación",
          "Exportar cada usuario del directorio a un archivo plano aquí en el día a día",
          "Una búsqueda rápida contra el catálogo global del directorio en este contexto"
        ],
        "x": "Misma familia de corrección que SQLi: consultas parametrizadas y escapadas."
      },
      "1ce544a6-60c9-40a0-bf6f-a799700b3abc": {
        "a": "Inyectar sintaxis de plantilla que se ejecuta en el servidor",
        "q": "¿Qué es la inyección de plantillas del lado del servidor (SSTI)?",
        "wrong": [
          "Un diseño HTML que el servidor rellena con contenido aquí mismo",
          "Una combinación de correo rellenada desde una hoja de contactos",
          "Inyectar script en una plantilla de correo que se ejecuta en el cliente"
        ],
        "x": "Puede escalar a ejecución remota de código; usa sandbox en plantillas."
      },
      "846654fc-fcdb-4e5d-8ac4-01ee2ac396b9": {
        "a": "Desincronizar servidores front-end y back-end para envenenar solicitudes",
        "q": "¿Qué es HTTP request smuggling?",
        "wrong": [
          "Envenenar una caché compartida para servir una respuesta maliciosa almacenada",
          "Tunelizar HTTP dentro de consultas DNS hacia fuera aquí mismo en el día a día",
          "Un proxy lento que retrasa las solicitudes de los usuarios en este contexto"
        ],
        "x": "Desincronizaciones CL.TE y TE.CL; corrige con análisis estricto."
      },
      "5c871295-b309-40b8-9f11-3bc68a7af17f": {
        "a": "JavaScript: contaminar Object.prototype para alterar el comportamiento de la app",
        "q": "¿Qué es prototype pollution?",
        "wrong": [
          "Llenar una caché compartida con entradas obsoletas servidas al usuario equivocado",
          "Inyectar SQL mediante un objeto JavaScript de la aplicación web en el día a día, en el caso presente",
          "Una fuga de memoria en un motor JavaScript del navegador aquí en este contexto, para un uso general"
        ],
        "x": "Congela prototipos y valida claves de fusión."
      },
      "e44614ac-3a6b-41b1-96db-9cff60e5b26a": {
        "a": "Una app que redirige a una URL del atacante mediante un parámetro",
        "q": "¿Qué es una redirección abierta?",
        "wrong": [
          "Un acortador de URL que convierte enlaces largos en diminutos, en principio",
          "Devolver a los usuarios a la página de donde vinieron tras iniciar sesión",
          "Una redirección de HTTP a HTTPS por seguridad del sitio aquí, en esta configuración"
        ],
        "x": "Combustible de phishing: lista de destinos de redirección permitidos."
      },
      "dab723d0-37fc-4b5b-9911-288febdb5a4d": {
        "a": "Una capa transparente que engaña clics hacia acciones ocultas para los equipos",
        "q": "¿Qué es clickjacking?",
        "wrong": [
          "Una ventana emergente que se abre sobre la página cuando el usuario hace clic en cualquier parte",
          "Un botón que la página mantiene invisible hasta pasar el ratón en el día a día, en la práctica",
          "Malware que registra los clics del ratón del usuario aquí en este contexto para los equipos"
        ],
        "x": "X-Frame-Options y frame-ancestors lo mitigan."
      },
      "0e84d0ee-7c1a-4a6a-b25d-77ac4feb5ebf": {
        "a": "Reclamar un registro DNS colgante que apunta a un servicio muerto",
        "q": "¿Qué es la toma de subdominio?",
        "wrong": [
          "Un atacante reescribiendo registros DNS vivos hacia su servidor en la práctica",
          "Un dominio comprado y aparcado con anuncios mostrados aquí en el día a día",
          "Registrar nombres de dominio parecidos a marcas conocidas aquí en este contexto"
        ],
        "x": "Audita registros DNS contra recursos reales."
      },
      "edbb5ef6-55c3-4c6a-8fd3-281e6af86a24": {
        "a": "Corromper cachés de resolutores para redirigir el tráfico para los equipos",
        "q": "¿Qué es el envenenamiento de caché DNS?",
        "wrong": [
          "Un registro DNS antiguo guardado pasado su TTL por un resolutor mal configurado",
          "Una entrada local del archivo hosts en una estación de trabajo en el día a día",
          "Registrar un dominio similar al de la víctima objetivo aquí en este contexto"
        ],
        "x": "DNSSEC y puertos de origen aleatorizados lo mitigan."
      },
      "ce031678-c8e7-4c2b-89af-89461e5a9b22": {
        "a": "Envenenar tablas ARP para interceptar tráfico LAN aquí para los equipos sobre el terreno",
        "q": "¿Qué es ARP spoofing?",
        "wrong": [
          "Una entrada ARP estática configurada a mano en un conmutador para fijar una puerta de enlace",
          "Suplantar una dirección MAC para evadir seguridad de puerto en el día a día, en operación rutinaria",
          "Inundar la tabla MAC de un conmutador de la red local aquí en este contexto, en una configuración típica"
        ],
        "x": "Dynamic ARP Inspection lo mitiga."
      },
      "390d70b2-cc96-44df-9c61-9e6b8daad5c9": {
        "a": "Retransmitir o alterar en secreto tráfico entre dos partes",
        "q": "¿Qué es un ataque man-in-the-middle?",
        "wrong": [
          "Una toma de red que copia tráfico entre dos partes para monitoreo legal",
          "Un proxy directo por el que navega el personal en la oficina",
          "Repetir paquetes capturados más tarde contra el sistema aquí"
        ],
        "x": "La autenticación mutua y la fijación de certificados lo mitigan."
      },
      "b6020976-853a-4012-8d48-a3822cd169df": {
        "a": "Permitir lo conocido bueno; denegar lo conocido malo: la permitida gana",
        "q": "¿Validación de entrada lista permitida frente a lista denegada?",
        "wrong": [
          "La lista denegada gana porque bloquea cada cadena de ataque conocida en la práctica",
          "Son exactamente el mismo enfoque de validación de entrada aquí en el día a día",
          "Ninguna es útil; solo funciona la codificación de salida aquí en este contexto"
        ],
        "x": "Las listas de denegación siempre pierden la siguiente evasión."
      },
      "3a478541-b04b-4363-b51b-975b4c32f9a2": {
        "a": "Escapar datos para su contexto para que no puedan ejecutarse",
        "q": "¿Qué es la codificación de salida?",
        "wrong": [
          "Elegir el conjunto de caracteres que una página usa para mostrar texto",
          "Un filtro que bloquea palabras prohibidas en las entradas aquí",
          "Cifrar la salida antes de enviarla al navegador del cliente, en este flujo de trabajo"
        ],
        "x": "La corrección XSS: codifica para HTML, JS o URL según corresponda."
      },
      "9fca8864-ff15-423a-92ef-de1aa1fe6964": {
        "a": "Separar el código SQL de los datos para que la entrada nunca se vuelva código",
        "q": "¿Qué son las consultas parametrizadas?",
        "wrong": [
          "Almacenar resultados en caché para que la base nunca sea tocada por la entrada",
          "Escapar comillas en la entrada del usuario del formulario aquí en el día a día",
          "Un procedimiento almacenado construido con cadenas concatenadas, por lo general"
        ],
        "x": "La corrección definitiva de la inyección SQL."
      },
      "6041a79c-28ea-4a37-b1d0-bc2f0a737adf": {
        "a": "Conceder solo el acceso necesario para la tarea concreta",
        "q": "¿Qué es el mínimo privilegio?",
        "wrong": [
          "Conceder acceso a todo el mundo para que nadie quede bloqueado",
          "No conceder acceso a nadie en todo el sistema en cuestión aquí",
          "Una cuenta de administrador compartida por todo el equipo aquí"
        ],
        "x": "Limita el radio de impacto de cualquier compromiso."
      },
      "92836d40-9c55-4b64-ab4e-41d15d6f8fbc": {
        "a": "Controles en capas para que un fallo nunca sea fatal",
        "q": "¿Qué es la defensa en profundidad?",
        "wrong": [
          "Un gran cortafuegos perimetral alrededor de toda la red aquí",
          "Un solo control tan fuerte que nunca falla bajo ningún ataque",
          "Una puerta cerrada con llave en la sala de servidores aquí"
        ],
        "x": "Cortafuegos más parches más EDR más copias: no una caja mágica."
      },
      "11ec6cf1-5811-44af-b35f-3d39faa0616f": {
        "a": "Eliminar servicios, puertos y código innecesarios del sistema",
        "q": "¿Qué es la reducción de superficie de ataque?",
        "wrong": [
          "Añadir más cortafuegos delante de cada servicio para bloquear atacantes",
          "Añadir más sensores de monitoreo en la red interna aquí mismo, por este medio",
          "Añadir más software de seguridad en los equipos de la flota, en uso normal"
        ],
        "x": "No puedes explotar lo que no está ahí."
      },
      "7a6f05b4-79ba-44f1-8a98-d48c3fac62d9": {
        "a": "Esconder detalles falla en cuanto se descubren aquí mismo",
        "q": "¿Por qué la «seguridad por oscuridad» no es suficiente?",
        "wrong": [
          "Es suficiente si los detalles están bien escondidos de atacantes",
          "Detiene a los atacantes de forma permanente y definitiva aquí",
          "Detiene a insiders que no pueden ver los detalles internos"
        ],
        "x": "Principio de Kerckhoffs: el sistema debe ser seguro incluso totalmente conocido."
      },
      "0cc89182-2ad4-4502-8364-549c4a0b37b1": {
        "a": "Horario rutinario para correcciones normales; fuera de banda para exploits críticos activos",
        "q": "¿Cadencia de parcheo frente a parcheo de emergencia?",
        "wrong": [
          "Parchear todo de inmediato en cada lanzamiento, sin pruebas previas en la práctica en el día a día",
          "Parchear una vez al año con un horario fijo y rígido aquí mismo en el día a día, en un despliegue habitual",
          "Parchear solo después de un compromiso confirmado del sistema en este contexto para los equipos"
        ],
        "x": "La criticidad y la explotación anulan el calendario."
      },
      "cf708257-4c14-46b1-8188-68f878e87fb3": {
        "a": "Regla WAF/IPS que protege una falla hasta parchearla para los equipos",
        "q": "¿Qué es el parcheo virtual?",
        "wrong": [
          "Una corrección urgente del proveedor aplicada en producción sin reiniciar",
          "Un parche falso usado para atrapar atacantes curiosos aquí en el día a día",
          "Restaurar desde una copia anterior a la falla descubierta aquí, en circunstancias ordinarias"
        ],
        "x": "Gana tiempo para sistemas heredados no parcheables."
      }
    }
  },
  "cy-cloud-arch": {
    "title": "Modelos en la nube y seguridad de la virtualización",
    "summary": "Responsabilidad compartida, hipervisores, contenedores y confianza cero.",
    "cards": {
      "1e9deb32-e6d7-425e-96ae-9e3171b1b92e": {
        "q": "IaaS frente a PaaS frente a SaaS, ¿en una línea cada uno?",
        "a": "IaaS: gestionas el SO hacia arriba; PaaS: código+datos; SaaS: datos+acceso",
        "x": "Cuanto más alta la pila, menos controlas.",
        "wrong": [
          "IaaS: el proveedor gestiona el SO; PaaS: tú gestionas el SO; SaaS: tú gestionas el código",
          "SaaS: alojas el software en tus propios servidores, en un entorno de producción típico, en principio",
          "IaaS: solo herramientas de correo y colaboración"
        ]
      },
      "92b4a3b6-299b-429d-ac59-396c0fa10205": {
        "q": "Responsabilidad compartida en IaaS: ¿quién asegura qué?",
        "a": "El proveedor asegura el hardware y el hipervisor; tú aseguras el SO, las apps, los datos y el acceso",
        "x": "Configurar mal tu mitad causa la mayoría de las brechas en la nube.",
        "wrong": [
          "El proveedor asegura todo, incluido tu SO y tus datos",
          "El proveedor asegura el SO; tú solo aseguras los datos",
          "La responsabilidad es opcional y puede dejarse al proveedor"
        ]
      },
      "8b5c98ae-206e-4df5-a37d-4eee64eaebdb": {
        "q": "Responsabilidad compartida en SaaS: ¿qué sigue siendo TU trabajo?",
        "a": "Los usuarios, el acceso, la clasificación de datos y los ajustes de compartición",
        "x": "El proveedor asegura casi todo lo demás.",
        "wrong": [
          "Nada: el proveedor SaaS gestiona usuarios, datos y cada ajuste",
          "El hardware físico",
          "El hipervisor"
        ]
      },
      "27356f73-b13e-49e7-8c81-b4a3ab404c22": {
        "q": "¿Nube pública frente a privada frente a híbrida frente a comunitaria?",
        "a": "Pública: compartida multiinquilino; privada: dedicada; híbrida: ambas; comunitaria: compartida por pares",
        "x": "La híbrida es la realidad común de las empresas.",
        "wrong": [
          "La nube comunitaria está abierta a todos; la pública la comparten pares",
          "La nube privada es multiinquilino; la pública es dedicada",
          "La híbrida siempre debilita la seguridad"
        ]
      },
      "c8ef0c0f-db15-4343-9e19-61c91a41abd9": {
        "q": "¿Qué es la migración «lift and shift»?",
        "a": "Mover cargas de trabajo a la nube sin cambios",
        "x": "Rápida, pero traslada las debilidades locales.",
        "wrong": [
          "Reescribir cada carga para usar servicios gestionados nativos de la nube antes de moverla",
          "Devolver las cargas desde la nube, en un entorno de producción típico",
          "Retirar servidores en vez de migrarlos, en este escenario"
        ]
      },
      "14a3a859-5c09-4d22-b532-9385301a5fd1": {
        "q": "Nube frente a local: ¿la compensación de seguridad?",
        "a": "La nube aporta escala y controles gestionados, pero destino compartido y riesgo de configuración, en realidad",
        "x": "Cambias control físico por agilidad.",
        "wrong": [
          "La nube siempre es más segura por defecto, porque el proveedor gestiona la seguridad",
          "Lo local siempre es más seguro",
          "No hay ninguna compensación de seguridad"
        ]
      },
      "a51ab2cc-3f1f-43f7-a000-83b197a20cb3": {
        "q": "¿Cuál es la causa n.º 1 de brechas en la nube?",
        "a": "La mala configuración: buckets públicos, grupos de seguridad abiertos, claves expuestas",
        "x": "Automatiza barreras para que el camino seguro sea el defecto.",
        "wrong": [
          "Exploits zero-day contra el hipervisor y el hardware compartido del proveedor",
          "Internos maliciosos en el proveedor de nube",
          "Ataques DDoS contra el proveedor"
        ]
      },
      "a61af466-ab9e-41f6-8c43-f62c6a66b3fd": {
        "q": "¿Qué es CSPM?",
        "a": "Gestión de la postura de seguridad en la nube: análisis continuo de malas configuraciones",
        "x": "Marca el bucket público antes de que los atacantes lo encuentren.",
        "wrong": [
          "Un cortafuegos frente a las cargas en la nube que bloquea tráfico malicioso en línea",
          "Una alerta de facturación por gasto inesperado",
          "Un informe trimestral de cumplimiento"
        ]
      },
      "c992a4d2-a5a6-4522-af35-77be754966b5": {
        "q": "¿Hipervisor tipo 1 frente a tipo 2?",
        "a": "Tipo 1: metal desnudo; tipo 2: sobre un SO anfitrión",
        "x": "ESXi e Hyper-V frente a VirtualBox y VMware Workstation.",
        "wrong": [
          "El tipo 1 se ejecuta sobre un SO anfitrión; el tipo 2 sobre el metal desnudo",
          "El tipo 2 siempre supera al tipo 1, en la mayoría de los despliegues reales",
          "Los hipervisores tipo 2 solo ejecutan contenedores, en sí"
        ]
      },
      "4a7ac221-f385-487e-894a-071218d28b95": {
        "q": "¿Qué es la proliferación de VM?",
        "a": "VM sin seguimiento que se acumulan sin propietarios ni parches",
        "x": "Las VM desconocidas son VM sin parchear.",
        "wrong": [
          "VM que crecen hasta consumir todo el disco y la memoria del anfitrión",
          "VM ajustadas para máximo rendimiento",
          "Tomar demasiadas instantáneas de una VM, en una configuración de producción clásica"
        ]
      },
      "35787613-87e1-40f7-a84a-7293eec92480": {
        "q": "¿Qué es el escape de VM?",
        "a": "Escapar de un invitado al hipervisor o al anfitrión",
        "x": "Raro pero catastrófico: un fallo compromete a cada inquilino.",
        "wrong": [
          "Una VM que migra en vivo a otro anfitrión durante el mantenimiento",
          "Apagar una VM inesperadamente",
          "Reiniciar un invitado para liberar un servicio colgado"
        ]
      },
      "812f9376-c3d8-40ef-b29e-f276982639bf": {
        "q": "Contenedor frente a VM: ¿la diferencia de frontera de seguridad?",
        "a": "Las VM aíslan vía hipervisor; los contenedores comparten el kernel del anfitrión",
        "x": "Un error del kernel libera a cada contenedor del anfitrión.",
        "wrong": [
          "Los contenedores aíslan mediante un hipervisor; las VM comparten el kernel del anfitrión",
          "Tienen un aislamiento idéntico",
          "Las VM comparten un kernel entre invitados, para la mayoría de las cargas de trabajo, en un entorno típico"
        ]
      },
      "277c3982-5232-44e1-a8a2-810445656f6b": {
        "q": "¿Por qué importan las imágenes de contenedor infladas?",
        "a": "Entregan CVE conocidos en paquetes sin usar",
        "x": "Usa imágenes mínimas o distroless y analiza en CI.",
        "wrong": [
          "Fallan al construirse en el despliegue, para este diseño",
          "El tamaño de la imagen no tiene impacto de seguridad",
          "Solo aumentan los costos de almacenamiento del registro"
        ]
      },
      "de876a46-a71d-4ebd-9232-aa0fcedb9f25": {
        "q": "¿Por qué ejecutar contenedores como no root?",
        "a": "Una fuga como root posee el anfitrión",
        "x": "Combínalo con sistemas de archivos de solo lectura.",
        "wrong": [
          "Los contenedores root están aislados por defecto, así que no importa",
          "No hay ninguna razón de seguridad, en condiciones estándar",
          "Los contenedores no root arrancan más rápido"
        ]
      },
      "ffd4f2b5-47b7-4737-8761-f9d4bcf1ce7c": {
        "q": "¿Para qué sirve el RBAC de Kubernetes?",
        "a": "Acceso de privilegio mínimo a los recursos del clúster",
        "x": "Nada de cluster-admin para bots de CI.",
        "wrong": [
          "Limitar cuántos pods puede ejecutar cada nodo para que un inquilino no deje sin recursos a otros",
          "Cifrar el tráfico entre pods (según la definición habitual)",
          "Acelerar los despliegues"
        ]
      },
      "2aab81b4-0237-458f-a1fd-ec81fd18d6e9": {
        "q": "¿Qué es una malla de servicios?",
        "a": "mTLS y política entre microservicios, p. ej. Istio o Linkerd",
        "x": "Cifra el tráfico este-oeste por defecto.",
        "wrong": [
          "Una cola de mensajes que almacena trabajos entre servicios, en uso ordinario",
          "Una puerta de enlace API para el tráfico que entra al clúster",
          "Un balanceador que reparte las solicitudes por igual entre réplicas"
        ]
      },
      "b8b41002-3ed1-4f05-ad13-9e50145f9d16": {
        "q": "Serverless (FaaS): ¿cuál es la trampa de seguridad?",
        "a": "Una enorme superficie de ataque por dependencias; efímero no significa invisible",
        "x": "Analiza las funciones como cualquier código; limita los roles IAM por función.",
        "wrong": [
          "Las funciones son efímeras, así que no necesitan revisión de seguridad",
          "No hay código que analizar en serverless",
          "Las funciones inactivas filtran memoria al siguiente llamante"
        ]
      },
      "b6167618-7ed7-4fc4-a3f5-b6e34e79e765": {
        "q": "¿Por qué es peligroso el servicio de metadatos de la nube?",
        "a": "Una SSRF a 169.254.169.254 puede filtrar credenciales IAM",
        "x": "Impone IMDSv2, que requiere un token.",
        "wrong": [
          "Es alcanzable desde Internet sin autenticación",
          "Guarda la contraseña de cada instancia en texto claro",
          "Es seguro, porque solo la instancia puede alcanzarlo"
        ]
      },
      "26c5619f-d516-4820-ac00-3381233daeaa": {
        "q": "¿Zona de disponibilidad frente a región?",
        "a": "Una AZ es un centro de datos aislado; una región agrupa AZ",
        "x": "Reparte las cargas entre AZ para resiliencia.",
        "wrong": [
          "Son lo mismo",
          "Una región es un rack de servidores dentro de un solo edificio de centro de datos",
          "Una AZ es una subred en una región, en el marco de la operación diaria, en este caso"
        ]
      },
      "49d18b21-da95-49f4-b0d1-a80fed029a9e": {
        "q": "¿Qué es la residencia de datos?",
        "a": "El requisito legal de que los datos permanezcan en ciertas geografías",
        "x": "Elige regiones para satisfacer el RGPD y los contratos.",
        "wrong": [
          "La dirección postal del centro de datos que alberga los servidores",
          "Una segunda región con copias de seguridad",
          "Donde el proveedor de nube tiene su sede"
        ]
      },
      "04fd284d-298a-4361-bf43-5f94646851f6": {
        "q": "¿Qué es una imagen dorada?",
        "a": "Una plantilla de VM o contenedor endurecida y preaprobada",
        "x": "Constrúyela una vez, analízala, despliégala en todas partes.",
        "wrong": [
          "Una VM en marcha congelada a mitad de tarea para reanudar luego",
          "La imagen predeterminada del mercado del proveedor, en este modelo",
          "Una copia de seguridad de los datos de producción, en general"
        ]
      },
      "fb7fe9f8-0cdc-4ed8-a9c9-cd93b7d539ac": {
        "q": "¿Qué es la infraestructura inmutable?",
        "a": "Nunca parchear sistemas en marcha: reemplazarlos con imágenes nuevas, para este servicio",
        "x": "Mata la deriva de configuración y la persistencia del atacante.",
        "wrong": [
          "Montar cada disco de solo lectura para que nada pueda escribirse",
          "Nunca actualizar los sistemas en marcha",
          "Bloquear los servidores para que nadie pueda iniciar sesión"
        ]
      },
      "1b8d03c5-345c-42b5-9da2-317be2484a3a": {
        "q": "Seguridad IaC: ¿qué buscas?",
        "a": "Malas configuraciones en Terraform o CloudFormation antes del despliegue",
        "x": "Checkov y tfsec se ejecutan en CI.",
        "wrong": [
          "Variables sin usar en las plantillas",
          "Faltas de ortografía en nombres y etiquetas de recursos antes de aplicar el plan",
          "Puertos abiertos solo en servidores en marcha, en el marco de la operación diaria, en este sistema"
        ]
      },
      "6479c055-e610-4d68-91be-7dfaa931a359": {
        "q": "Secretos en imágenes o repositorios: ¿cuál es la regla?",
        "a": "Nunca incrustarlos: inyectarlos en ejecución desde una bóveda",
        "x": "Usa un gestor de secretos, no archivos de entorno en git.",
        "wrong": [
          "Incrustarlos está bien si el repositorio es privado",
          "Cifra el repositorio y guarda los secretos dentro",
          "Rota los secretos incrustados una vez al año"
        ]
      },
      "e58015b8-5a1b-432a-b6ae-6b826c0f42b5": {
        "q": "¿Qué es un CASB?",
        "a": "Un agente de seguridad de acceso a la nube entre usuarios y servicios en la nube",
        "x": "Descubre la TI en la sombra e impone DLP.",
        "wrong": [
          "Un cortafuegos en la nube que protege cargas IaaS",
          "Un servicio de almacenamiento en la nube para archivos sincronizados",
          "Una autoridad de certificación para apps en la nube"
        ]
      },
      "ced008b7-d1e8-4b61-999b-2ce5739f0e2d": {
        "q": "¿Qué es SASE?",
        "a": "Secure Access Service Edge (borde de servicio de acceso seguro)",
        "x": "SASE hace converger la red (SD-WAN) con el borde de servicios de seguridad (ZTNA, puerta web segura, CASB, cortafuegos como servicio), entregado desde la nube.",
        "wrong": [
          "Una puerta VPN para personal remoto",
          "Un enlace SD-WAN entre sucursales",
          "Una sola caja de hardware en cada sucursal"
        ]
      },
      "660f7d16-2293-40d9-bc15-f3f053b3415f": {
        "q": "¿Qué es la arquitectura de confianza cero?",
        "a": "Nunca confiar, siempre verificar",
        "x": "Suponer la brecha; verificar explícitamente.",
        "wrong": [
          "Confiar en todo dentro de la red, en la práctica",
          "Un cortafuegos de nueva generación",
          "Un perímetro más fuerte (en el uso diario)"
        ]
      },
      "639b7c32-269e-4e77-bdf7-2dbc0efe4128": {
        "q": "¿Confianza cero frente a VPN tradicional?",
        "a": "La VPN confía en la red; la confianza cero verifica cada solicitud",
        "x": "ZTNA reemplaza el acceso VPN plano.",
        "wrong": [
          "Una VPN verifica cada solicitud; la confianza cero confía en la red",
          "Una VPN ya es confianza cero",
          "La confianza cero necesita una VPN para cada solicitud, en esta arquitectura"
        ]
      },
      "623250b1-a4f7-4c18-b075-f167a45d104b": {
        "q": "¿Qué es la microsegmentación en la nube?",
        "a": "Políticas de red por carga de trabajo que limitan el movimiento lateral",
        "x": "Un nivel web comprometido no puede alcanzar el nivel de base de datos.",
        "wrong": [
          "Dividir la VPC en unas pocas subredes grandes para web, app y base de datos",
          "Ejecutar cargas en instancias muy pequeñas, en condiciones normales de operación, en este caso",
          "Ejecutar un proceso por VM"
        ]
      },
      "fe267f7c-05a0-44ff-8130-4e0d0daeba0b": {
        "q": "¿Por qué limitar los roles IAM por función en serverless?",
        "a": "Una función comprometida sostiene entonces permisos mínimos",
        "x": "Control del radio de impacto para código efímero.",
        "wrong": [
          "Hace que las funciones se ejecuten más rápido, de acuerdo con la práctica habitual",
          "Baja la factura de la nube",
          "Hace cada función imposible de comprometer en primer lugar, en el caso descrito"
        ]
      }
    }
  },
  "cy-net-arch": {
    "title": "Arquitectura de red y segmentación",
    "summary": "DMZ, VLAN, bastiones, honeypots y topologías seguras.",
    "cards": {
      "6c928094-44b7-4203-b7f5-631a96efa5bf": {
        "q": "¿Qué es una DMZ?",
        "a": "Una red intermedia entre Internet no confiable y la LAN interna, de acuerdo con la práctica habitual",
        "x": "Protegida por cortafuegos en ambos lados.",
        "wrong": [
          "Un túnel cifrado que deja al personal remoto alcanzar la LAN",
          "Una red Wi-Fi de invitados para visitantes",
          "La red interna detrás del cortafuegos"
        ]
      },
      "9379c41b-9155-4a9d-808b-6734d1e81051": {
        "q": "¿Qué pertenece a una DMZ y qué nunca?",
        "a": "Servidores web, relés de correo, concentradores VPN dentro; bases de datos nunca, en la mayoría de los entornos",
        "x": "Si el host DMZ cae, la base de datos permanece dentro.",
        "wrong": [
          "Todo lo que enfrenta a Internet, incluidos los servidores de bases de datos",
          "Nada; los servicios permanecen dentro",
          "Solo el nivel de base de datos"
        ]
      },
      "33bad1ec-c40b-474d-8cec-e948f7d6e6d5": {
        "q": "¿VLAN frente a subred?",
        "a": "VLAN: separación de difusión capa 2; subred: direccionamiento capa 3",
        "x": "A menudo emparejadas 1:1; el doble etiquetado permite el salto de VLAN.",
        "wrong": [
          "Las VLAN enrutan tráfico entre redes; las subredes no",
          "Una VLAN y una subred son lo mismo",
          "Las subredes separan difusiones en la capa 2"
        ]
      },
      "39089f23-3377-4fc3-a0a4-eec94e39ab70": {
        "q": "¿Para qué sirve la segmentación de red?",
        "a": "Limitar el movimiento lateral y el radio de impacto",
        "x": "Un portátil de RR. HH. comprometido nunca debería alcanzar la OT.",
        "wrong": [
          "Ahorrar direcciones IP para que el espacio de direcciones dure más",
          "Ocultar servidores de cada escáner, en la mayoría de los despliegues reales",
          "Mejorar el ancho de banda entre edificios, en esta red"
        ]
      },
      "a554d7c7-69a0-4395-bba0-b56af52a6558": {
        "q": "¿Qué es la microsegmentación?",
        "a": "Políticas por carga de trabajo, hasta hosts individuales",
        "x": "Red de confianza cero: cada flujo necesita una regla explícita.",
        "wrong": [
          "Dividir la red en unas pocas VLAN grandes, en la mayoría de los entornos",
          "Un cortafuegos en el borde de la red",
          "Un cortafuegos de host en cada máquina sin política central"
        ]
      },
      "ef33ff2f-ded5-4ef9-845a-66c1fd248346": {
        "q": "¿Qué es un servidor de salto (host bastión)?",
        "a": "Un único punto de entrada endurecido a las redes de administración",
        "x": "Protégelo con MFA, registra todo, permite solo fuentes listadas.",
        "wrong": [
          "Un balanceador que reparte tráfico entre servidores",
          "Un concentrador VPN para personal remoto",
          "Un servidor de archivos para herramientas admin"
        ]
      },
      "f879b198-baf1-43af-801c-12a0815deb0c": {
        "q": "¿Por qué no usar RDP a servidores directamente desde VLAN de usuarios?",
        "a": "Expone el plano de gestión a cada portátil comprometido",
        "x": "Enruta todo acceso admin por el bastión.",
        "wrong": [
          "Es la forma normal en que trabajan los admins, en este caso",
          "RDP está cifrado de extremo a extremo, así que exponerlo a VLAN de usuarios es seguro",
          "Es demasiado lento sobre VLAN de usuarios, de acuerdo con la práctica habitual"
        ]
      },
      "5e73a41c-136d-44a6-9880-37e6ed114775": {
        "q": "¿Qué es un honeypot?",
        "a": "Un sistema señuelo que alerta en cuanto se toca",
        "x": "Ningún usuario legítimo lo toca jamás: las alertas son de alta fidelidad.",
        "wrong": [
          "Un entorno aislado para ejecutar archivos sospechosos lejos de producción",
          "Un archivo falso que llama a casa al abrirse, con este enfoque",
          "Un servidor de producción con registro extra, en un despliegue habitual"
        ]
      },
      "c57c1fa1-b5d9-4c4b-ad2d-8603f2b09826": {
        "q": "¿Qué es una honeynet?",
        "a": "Una red de honeypots que simula una empresa",
        "x": "Hace perder tiempo a los atacantes y revela sus TTP.",
        "wrong": [
          "Una red de laboratorio para probar cambios de configuración",
          "Una red de sensores IDS alrededor del perímetro",
          "Espacio de direcciones sin usar vigilado para escaneos"
        ]
      },
      "ad97e41d-437a-4dac-94d2-bcdc328a539f": {
        "q": "¿Qué es un honeytoken?",
        "a": "Una credencial o archivo falso que dispara una alerta al usarse",
        "x": "Una clave AWS falsa en el código es una trampa instantánea.",
        "wrong": [
          "Un servidor señuelo donde los atacantes pierden tiempo antes de los sistemas reales",
          "Una credencial real guardada en una bóveda, para la mayoría de las cargas de producción",
          "Un token de contraseña de un solo uso"
        ]
      },
      "0bb3c696-be97-4bcc-bd26-fa75adf6eab7": {
        "q": "¿Qué es un aislamiento físico (air gap)?",
        "a": "Aislamiento físico sin ningún camino de red",
        "x": "Fuerte, pero los USB y los internos puentean los aislamientos (Stuxnet).",
        "wrong": [
          "Una política de cortafuegos que bloquea todo tráfico entrante de Internet",
          "Una jaula de Faraday que bloquea señales de radio",
          "Una VLAN separada sin ruta a Internet, en los despliegues típicos"
        ]
      },
      "a02aee1a-4b5d-4021-a655-4c253f8f634a": {
        "q": "¿Qué es un diodo de datos?",
        "a": "Hardware que permite el flujo de datos en una sola dirección",
        "x": "La OT envía telemetría fuera; nada vuelve dentro.",
        "wrong": [
          "Un cortafuegos configurado con reglas unidireccionales solo para tráfico saliente",
          "Un túnel VPN unidireccional, en el marco de la operación diaria, en este servicio",
          "Una toma de red (tap)"
        ]
      },
      "1a8201a6-a49d-4720-8b36-02e90097f8a8": {
        "q": "¿Tráfico este-oeste frente a norte-sur?",
        "a": "Este-oeste: lateral interno; norte-sur: entrada y salida de la red",
        "x": "Los cortafuegos vigilaban el norte-sur; la confianza cero vigila ambos.",
        "wrong": [
          "El norte-sur es interno; el este-oeste entra y sale de la red",
          "El este es entrante; el oeste es saliente",
          "Ambos describen tráfico de Internet"
        ]
      },
      "61eb8e1d-4206-461f-948e-b58d930cf56d": {
        "q": "¿Qué es un punto de estrangulamiento de red?",
        "a": "Un único paso controlado que todo el tráfico debe cruzar",
        "x": "Coloca ahí la inspección: IDS, proxy.",
        "wrong": [
          "El camino de mayor ancho de banda que el tráfico prefiere por el núcleo",
          "Un enlace congestionado que ralentiza el tráfico, en este marco",
          "El conmutador de núcleo más grande"
        ]
      },
      "414dbed8-faf2-4719-b21a-f7ba32fc9952": {
        "q": "¿Qué es la seguridad de puertos de conmutador?",
        "a": "Limitar las direcciones MAC por puerto contra dispositivos no autorizados",
        "x": "MAC persistentes más apagado por violación.",
        "wrong": [
          "Escanear regularmente los puertos del conmutador para ver cuáles responden",
          "Un armario cerrado alrededor del conmutador, en el marco de la operación diaria, con este enfoque",
          "Desactivar VLAN sin usar"
        ]
      },
      "f8bc2df2-ccee-4147-99b1-ada8d8eab012": {
        "q": "¿Qué es la vigilancia DHCP (snooping)?",
        "a": "Una función de conmutador que confía solo en servidores DHCP legítimos",
        "x": "Bloquea ataques DHCP no autorizados.",
        "wrong": [
          "Un agente relé que reenvía solicitudes DHCP a un servidor en otra subred",
          "Escuchar el tráfico DHCP",
          "Extender los arrendamientos DHCP, en el marco de la operación diaria, en los despliegues típicos"
        ]
      },
      "07990756-45f1-47fd-897c-9c0042731406": {
        "q": "¿Qué es la Inspección Dinámica de ARP?",
        "a": "Valida ARP contra la tabla de vigilancia DHCP",
        "x": "Detiene la falsificación ARP y el intermediario en la LAN.",
        "wrong": [
          "Una regla de cortafuegos para paquetes ARP, en condiciones normales",
          "Una copia de seguridad de la tabla ARP, como regla general",
          "Una auditoría que compara configuraciones de conmutadores con una línea base"
        ]
      },
      "422233b1-f657-4fec-be62-0832caa4ea9a": {
        "q": "¿Qué es una VLAN privada?",
        "a": "Aísla los hosts entre sí dentro de la misma VLAN",
        "x": "Para hosts DMZ que nunca deberían hablarse.",
        "wrong": [
          "Una red Wi-Fi que oculta su SSID, en el caso presente",
          "Una VLAN sin ruta a Internet",
          "Una VLAN de invitados cuyos hosts alcanzan Internet pero ningún sistema interno"
        ]
      },
      "ce960c89-5d9b-4775-9a55-c9ebd19e5479": {
        "q": "¿Qué es una red de gestión fuera de banda?",
        "a": "Una red separada para interfaces de administración como iDRAC y gestión de conmutadores",
        "x": "Mantiene el tráfico de gestión fuera de la LAN de producción.",
        "wrong": [
          "Una línea de Internet de respaldo usada en fallos",
          "Un cable de consola serie",
          "Una VLAN para teléfonos VoIP"
        ]
      },
      "717476c1-c825-4c1e-8ae1-c5ddf2d17896": {
        "q": "¿Cortafuegos con estado frente a sin estado?",
        "a": "Con estado sigue conexiones; sin estado filtra cada paquete solo",
        "x": "Con estado es el defecto moderno.",
        "wrong": [
          "Son lo mismo",
          "Con estado filtra cada paquete solo",
          "Sin estado sigue cada sesión"
        ]
      },
      "c8c05002-960b-4e56-9d0b-053e4cc3ab46": {
        "q": "¿Qué es un WAF?",
        "a": "Cortafuegos de aplicaciones web: filtra ataques HTTP como SQLi y XSS",
        "x": "Despliégalo frente a las apps web y ajústalo para no romperlas.",
        "wrong": [
          "Un servidor web que sirve páginas a navegadores",
          "Un balanceador para tráfico web",
          "Un cortafuegos de red que filtra puertos"
        ]
      },
      "b9014636-134a-4c59-9f68-f7328c091870": {
        "q": "¿IDS frente a IPS?",
        "a": "El IDS solo alerta; el IPS bloquea en línea",
        "x": "El IPS arriesga caídas por falsos positivos: ajusta primero en modo IDS.",
        "wrong": [
          "El IPS solo alerta; el IDS bloquea en línea, en uso normal",
          "Ambos bloquean tráfico en línea, para este despliegue",
          "El IDS bloquea ataques; el IPS los registra, para un uso general"
        ]
      },
      "2c3508ee-1043-4b75-a785-22bdefa2a88c": {
        "q": "¿Para qué sirve un proxy inverso en seguridad?",
        "a": "Termina las conexiones de clientes y oculta los servidores de origen",
        "x": "El WAF y la terminación TLS viven aquí.",
        "wrong": [
          "Un dispositivo NAT que reescribe direcciones privadas",
          "Un proxy directo por el que el personal navega a Internet",
          "Un espejo del sitio web"
        ]
      },
      "ff3cf35e-1754-4e25-917a-94d9576b894e": {
        "q": "¿Qué es una subred filtrada?",
        "a": "Otro nombre para la arquitectura DMZ",
        "x": "CompTIA adora este término.",
        "wrong": [
          "Una VLAN donde solo pueden conectarse MAC aprobadas",
          "Una subred sin ruta a Internet, tal como se indica aquí",
          "Un solo host bastión (la forma convencional)"
        ]
      },
      "645e320e-0455-4783-a8a5-5d3990831643": {
        "q": "¿Por qué colocar DNS o NTP públicos en la DMZ?",
        "a": "Deben enfrentar a Internet, pero un compromiso no debe alcanzar el interior",
        "x": "Endurécelos; son objetivos de alto valor.",
        "wrong": [
          "No necesitan parches una vez en la DMZ",
          "Pertenecen a la LAN interna",
          "No pueden ser atacados"
        ]
      }
    }
  },
  "cy-secure-proto": {
    "title": "Protocolos seguros, VPN e inalámbricos",
    "summary": "TLS, IPSec, diseños VPN y protección del Wi-Fi.",
    "cards": {
      "3728a3ad-e3a7-422e-99cc-1231c84a9f99": {
        "q": "TLS 1.2 frente a 1.3: ¿por qué preferir 1.3?",
        "a": "Saludos más rápidos, cifrados débiles retirados, más del saludo cifrado",
        "x": "Desactiva SSL y TLS 1.0/1.1 en todas partes.",
        "wrong": [
          "TLS 1.3 mantiene conjuntos RC4 y CBC por compatibilidad pero añade un saludo más rápido",
          "TLS 1.2 es la versión más nueva",
          "TLS 1.3 duplica el tiempo de saludo por seguridad extra, en esta configuración"
        ]
      },
      "2719de8e-d25c-4788-becd-63d0efa25140": {
        "q": "¿Qué proporciona realmente TLS?",
        "a": "Confidencialidad, integridad y autenticación del servidor",
        "x": "Los certificados de cliente añaden autenticación mutua.",
        "wrong": [
          "Anonimato: oculta qué sitios visita un usuario a todos en el camino",
          "Autenticación del cliente en cada conexión, en la mayoría de los casos",
          "Solo cargas de página más rápidas"
        ]
      },
      "36c286b9-d838-41d6-9600-0e91576a8b34": {
        "q": "¿Qué es una autoridad de certificación?",
        "a": "Un tercero confiable que avala las claves públicas",
        "x": "Tu navegador trae un almacén de CA confiables.",
        "wrong": [
          "Un servidor que genera pares de claves para cada usuario y guarda copias",
          "Un registrador de dominios que vende nombres de sitios web",
          "Una agencia gubernamental que emite cada certificado"
        ]
      },
      "cf8a9aa4-ec21-40d9-8e43-b68f09fef1d9": {
        "q": "Certificado autofirmado: ¿cuál es el riesgo?",
        "a": "Sin confianza de terceros: los usuarios aprenden a hacer clic a través de advertencias, en los supuestos habituales",
        "x": "Bien para laboratorios; nunca para producción.",
        "wrong": [
          "Caduca tras unos días y no puede renovarse automáticamente",
          "No puede cifrar tráfico",
          "Cuesta más que un certificado emitido por una CA"
        ]
      },
      "e7f609a5-8b04-48eb-829d-60248175cf29": {
        "q": "¿Qué es la fijación de certificados?",
        "a": "Una app que acepta solo certificados específicos, ignorando el almacén de CA",
        "x": "Derrota al intermediario con CA fraudulenta para esa app.",
        "wrong": [
          "Una app que busca un certificado fresco de la CA cada vez que arranca",
          "Guardar un certificado en caché para acelerar saludos",
          "Confiar en cada certificado del almacén del sistema"
        ]
      },
      "ad376b90-bfef-48e9-98f6-ea3b8e8ea7c4": {
        "q": "¿Qué es HSTS?",
        "a": "Una cabecera que fuerza a los navegadores a usar HTTPS, bloqueando degradaciones",
        "x": "Mitiga los ataques de eliminación de SSL.",
        "wrong": [
          "Una redirección del servidor que envía visitantes HTTP a HTTPS en cada solicitud, para este fin",
          "Una bandera de cookie que envía cookies solo por HTTPS, en el marco de la operación diaria, en la práctica",
          "Una cabecera que bloquea contenido mixto"
        ]
      },
      "12a56802-cc10-4564-ae80-00dcde182336": {
        "q": "¿Qué es S/MIME?",
        "a": "Cifrado y firma de correo mediante certificados",
        "x": "Protege el contenido del mensaje de extremo a extremo.",
        "wrong": [
          "Una puerta que califica el correo entrante por spam y phishing",
          "TLS entre servidores de correo, para esta configuración",
          "Una política de remitente publicada en DNS, en este contexto"
        ]
      },
      "e90174a6-bf38-4323-8a35-5ffac9043596": {
        "q": "¿Qué es STARTTLS?",
        "a": "Eleva una conexión en texto claro como SMTP a TLS",
        "x": "Vulnerable a eliminación si no se impone.",
        "wrong": [
          "Un puerto dedicado que solo habla SMTP cifrado desde el primer byte",
          "Un relé que reenvía el correo a su destino, tal como se describe aquí",
          "Una extensión que firma cada mensaje, en esta aplicación"
        ]
      },
      "457b9b68-3c71-4501-b1e0-1fa95812cf2c": {
        "q": "¿SSH frente a Telnet?",
        "a": "SSH cifra todo; Telnet es texto claro: nunca uses Telnet",
        "x": "SSH también tuneliza tráfico y transfiere archivos vía SCP/SFTP.",
        "wrong": [
          "SSH envía pulsaciones en texto claro; Telnet las cifra",
          "Telnet es más seguro porque no tiene claves que robar",
          "Ambos cifran el tráfico de la misma manera"
        ]
      },
      "e77f836e-93c2-4052-9728-6275cd177315": {
        "q": "¿SFTP frente a FTPS?",
        "a": "SFTP: sobre SSH:22; FTPS: FTP sobre TLS",
        "x": "Prefiere SFTP; ambos vencen al FTP en texto claro.",
        "wrong": [
          "Son el mismo protocolo (en un uso corriente)",
          "FTPS se ejecuta sobre SSH en el puerto 22",
          "SFTP es FTP simple con contraseña; FTPS añade TLS"
        ]
      },
      "0797917e-92c1-44f5-a26a-125c7f92c866": {
        "q": "¿SNMPv3 frente a v1/v2c?",
        "a": "v3 añade autenticación y cifrado; v1/v2c usan cadenas de comunidad en texto claro",
        "x": "Las cadenas «public» y «private» no son seguridad.",
        "wrong": [
          "v3 retira la autenticación para simplificar la gestión",
          "v1 es más seguro porque es más simple",
          "v1 cifra sus cadenas de comunidad"
        ]
      },
      "b8d427a7-9539-4147-a957-108d9c90957e": {
        "q": "¿Qué es LDAPS?",
        "a": "LDAP sobre TLS, típicamente en el puerto 636",
        "x": "Cifra las consultas de directorio.",
        "wrong": [
          "Una copia de respaldo del árbol de directorio LDAP para recuperación ante desastres",
          "Una sola consulta de búsqueda LDAP, en el marco de la operación diaria",
          "LDAP solo con firma, en el puerto 389, en este diseño"
        ]
      },
      "6a7d03f2-95f9-46ea-b3ab-84bc8f5aa149": {
        "q": "¿Qué es DNSSEC?",
        "a": "Firmas criptográficas que validan las respuestas DNS",
        "x": "Detiene el envenenamiento de caché, no la escucha (eso es DoT/DoH).",
        "wrong": [
          "Cifrar consultas DNS para que nadie en el camino pueda leerlas",
          "Un cortafuegos para tráfico DNS",
          "Una caché que acelera las consultas, para esta aplicación"
        ]
      },
      "36f3d040-a578-4242-93ed-f45da8436a5c": {
        "q": "¿DoT frente a DoH?",
        "a": "DoT: puerto 853; DoH: puerto 443",
        "x": "DoH se mezcla con el tráfico web, complicando la supervisión.",
        "wrong": [
          "Son el mismo protocolo en puertos distintos",
          "DoH usa el puerto 853; DoT usa 443",
          "Ambos usan el puerto 443 (la forma habitual)"
        ]
      },
      "3010b47f-2959-4244-9a84-018cf1acde30": {
        "q": "¿Modo transporte frente a túnel IPSec?",
        "a": "Transporte cifra solo la carga útil; túnel cifra el paquete entero",
        "x": "El modo túnel es para VPN sitio a sitio.",
        "wrong": [
          "Transporte cifra el paquete entero; túnel cifra solo la carga útil, de esta manera",
          "Túnel cifra solo las cabeceras, dejando la carga útil en texto claro",
          "Ambos cifran el paquete entero"
        ]
      },
      "b1d59116-0b7c-411c-b972-d72d88d1cf49": {
        "q": "¿AH frente a ESP en IPSec?",
        "a": "AH autentica; ESP cifra y autentica",
        "x": "ESP es la elección moderna.",
        "wrong": [
          "AH cifra la carga útil; ESP solo autentica la cabecera",
          "Ambos cifran y autentican (la forma estándar)",
          "ESP solo autentica y nunca cifra, para el uso diario"
        ]
      },
      "97f6c5a1-ae06-4277-9588-ced4d0704be3": {
        "q": "¿Qué es SRTP?",
        "a": "Protocolo seguro de transporte en tiempo real: voz y video cifrados",
        "x": "ZRTP añade acuerdo de claves para VoIP.",
        "wrong": [
          "Un códec de voz que comprime el habla para que las llamadas usen menos ancho de banda",
          "Un protocolo de señalización que establece llamadas, en la operación diaria",
          "Un protocolo para enviar correo"
        ]
      },
      "6f09caa2-a86e-411a-b704-a831dcc231c0": {
        "q": "¿VPN de túnel dividido frente a túnel completo?",
        "a": "Dividido envía solo tráfico corporativo por VPN; completo envía todo",
        "x": "Dividido es más rápido; completo da inspección y control.",
        "wrong": [
          "Dividido envía todo el tráfico por la VPN; completo envía solo tráfico corporativo",
          "El túnel dividido no envía nada por la VPN, en el marco de la operación diaria, en este modelo",
          "Difieren solo en fuerza de cifrado"
        ]
      },
      "fcdb3b60-e8bc-4185-b7ea-bdac03ae12ed": {
        "q": "¿VPN sitio a sitio frente a acceso remoto?",
        "a": "Sitio a sitio enlaza redes; acceso remoto enlaza usuarios individuales",
        "x": "IPSec normalmente sitio a sitio; la VPN SSL conviene a usuarios itinerantes.",
        "wrong": [
          "Sitio a sitio conecta un portátil itinerante; acceso remoto une sucursales",
          "Sitio a sitio usa líneas conmutadas, en condiciones normales de operación, en este escenario",
          "Acceso remoto une redes enteras"
        ]
      },
      "814752cc-ea87-4bd2-a825-4351f9b12e0f": {
        "q": "¿Qué es la VPN siempre activa?",
        "a": "Se conecta automáticamente, incluso antes del inicio de sesión",
        "x": "Garantiza que la política y los parches se apliquen fuera de la red.",
        "wrong": [
          "Una VPN que arranca solo cuando una app específica necesita la red corporativa",
          "Una VPN siempre más lenta",
          "Una VPN que nunca se desconecta una vez iniciada manualmente, en esta plataforma"
        ]
      },
      "5414a9d5-29f1-45e8-a45e-6fd8e7618eee": {
        "q": "¿WPA2 frente a WPA3?",
        "a": "WPA3 añade SAE contra ataques de diccionario fuera de línea más cifrado más fuerte",
        "x": "WPA2-PSK cae ante saludos capturados.",
        "wrong": [
          "WPA3 aún depende de claves WEP por debajo",
          "WPA2 es el estándar más nuevo",
          "Las redes WPA3 no necesitan contraseña"
        ]
      },
      "6e948424-5663-406a-9493-e1d5cb45b363": {
        "q": "¿WPA2-Enterprise frente a Personal?",
        "a": "Enterprise usa autenticación 802.1X por usuario vía RADIUS; Personal usa una PSK compartida",
        "x": "Las PSK compartidas no pueden revocarse por usuario.",
        "wrong": [
          "Personal usa RADIUS; Enterprise usa una clave compartida",
          "Personal es más seguro porque no hay servidor que atacar",
          "Enterprise da a cada usuario la misma clave"
        ]
      },
      "f93d464b-ecfb-4a86-8414-7e0f88add9be": {
        "q": "¿Qué es SAE en WPA3?",
        "a": "Autenticación simultánea de iguales: un intercambio de claves por contraseña que resiste adivinanzas fuera de línea",
        "x": "SAE (el saludo Dragonfly) reemplaza el saludo de cuatro vías PSK de WPA2, así que el tráfico capturado no puede romperse fuera de línea.",
        "wrong": [
          "Una bóveda central que guarda cada contraseña Wi-Fi",
          "Una contraseña compartida que usa cada dispositivo",
          "Un intercambio directo de contraseñas Wi-Fi entre dispositivos"
        ]
      },
      "ec670da7-3460-49ca-a03d-d69b0e46b73f": {
        "q": "¿Qué es un punto de acceso no autorizado?",
        "a": "Un AP no autorizado, o gemelo malvado que suplanta el tuyo",
        "x": "El IPS inalámbrico y el NAC del lado cableado los detectan.",
        "wrong": [
          "Un punto de acceso legítimo que aún usa una contraseña predeterminada débil",
          "Un enrutador que sigue reiniciándose, en circunstancias ordinarias",
          "Un AP en el canal equivocado"
        ]
      },
      "6622b8fb-d026-431b-a567-821177c99051": {
        "q": "¿Qué es un gemelo malvado?",
        "a": "Un AP falso que clona un SSID legítimo para cosechar credenciales",
        "x": "Verifica certificados y desconfía del «WiFi gratis» abierto.",
        "wrong": [
          "Un SSID de invitados difundido junto al corporativo por el mismo AP",
          "Un servidor duplicado con la misma IP",
          "Un punto de acceso de respaldo para conmutación, en una configuración típica"
        ]
      },
      "ce18a9fa-856b-4965-a35f-475ceb35e54a": {
        "q": "¿Qué es la interferencia inalámbrica?",
        "a": "Interferencia de RF que deniega la disponibilidad Wi-Fi",
        "x": "Una denegación de servicio de capa física; detecta con análisis de espectro.",
        "wrong": [
          "Demasiadas redes vecinas compartiendo el mismo canal",
          "Un enrutador que limita a usuarios intensivos",
          "Un cortafuegos que bloquea tráfico Wi-Fi"
        ]
      },
      "5c864fc4-fad2-47b5-85d1-32a949cf3f1d": {
        "q": "¿Qué es un ataque de desautenticación?",
        "a": "Tramas de desautenticación falsificadas que expulsan clientes del AP",
        "x": "Captura saludos para romperlos; 802.11w (PMF) lo mitiga.",
        "wrong": [
          "Muchas adivinanzas de contraseña disparadas al punto de acceso en poco tiempo",
          "Un usuario cerrando sesión de la red",
          "Una cuenta bloqueada tras inicios fallidos, en un entorno de producción típico, de esta manera"
        ]
      },
      "7ca31c66-adb1-4263-bde7-9b66adea6fba": {
        "q": "¿Riesgos de seguridad NFC?",
        "a": "Escucha y ataques de retransmisión a corta distancia",
        "x": "La tokenización de pagos limita el daño.",
        "wrong": [
          "Ninguno, porque el alcance es solo unos centímetros, por este medio",
          "Clonar tarjetas desde decenas de metros, por lo general",
          "Leer tarjetas desde el otro lado de la calle, como se indica"
        ]
      },
      "56225012-ae57-4f03-a04b-1eb3ff801089": {
        "q": "¿Superficie de ataque Bluetooth?",
        "a": "Bluejacking, Bluesnarfing e intercepción de emparejamiento",
        "x": "Mantén apagado el modo detectable y parchea el firmware.",
        "wrong": [
          "Ninguna una vez emparejados los dispositivos, para este sistema",
          "Filtrar las contraseñas Wi-Fi guardadas de cada dispositivo emparejado cercano",
          "Solo drenaje de batería"
        ]
      },
      "8c6551a0-2aa6-491a-9ae4-82e3feeaa7d2": {
        "q": "¿EAP-TLS frente a PEAP?",
        "a": "EAP-TLS usa certificados en ambos sentidos; PEAP tuneliza credenciales dentro de TLS",
        "x": "EAP-TLS es el estándar de oro para WPA3-Enterprise.",
        "wrong": [
          "EAP-TLS usa contraseñas; PEAP usa certificados en ambos lados",
          "PEAP necesita certificados de cliente en cada dispositivo",
          "Son el mismo método"
        ]
      },
      "bece4859-2d62-4ff9-ae74-af317e460204": {
        "q": "Portal cautivo: ¿cuál es el riesgo?",
        "a": "Suele ser una red abierta sin cifrar, así que el tráfico puede espiarse o falsificarse",
        "x": "Usa una VPN en cualquier portal cautivo.",
        "wrong": [
          "Cierra la sesión de usuarios cada pocos minutos",
          "La página de inicio cifra toda la navegación",
          "Iniciar sesión prueba que la red es confiable"
        ]
      },
      "826f8838-7bd5-4c62-b1e0-67eade4f6ec0": {
        "q": "¿Por qué desactivar WPS?",
        "a": "Su PIN puede forzarse en horas",
        "x": "Es una puerta trasera en la mayoría de enrutadores de consumo.",
        "wrong": [
          "Ralentiza la red inalámbrica para cada cliente conectado",
          "Desactiva el cifrado WPA (en el uso diario)",
          "No puede forzarse"
        ]
      },
      "ca9545f8-60a1-4cc1-815c-0856fe8613f5": {
        "q": "¿Qué es 802.11w (PMF)?",
        "a": "Tramas de gestión protegidas: autentica tramas de desautenticación y desasociación",
        "x": "Embota los ataques de desautenticación.",
        "wrong": [
          "Un estándar Wi-Fi para itinerancia más rápida entre AP",
          "Un cortafuegos para clientes inalámbricos",
          "Un esquema de contraseña Wi-Fi más fuerte"
        ]
      },
      "bbae7f76-a6c7-4da8-8db0-8a3002cf7165": {
        "q": "¿Por qué preferir 5 GHz sobre 2,4 GHz para uso sensible a la seguridad?",
        "a": "Menos congestión y alcance más corto reducen la huella de escucha",
        "x": "No es cifrado: solo física trabajando para ti.",
        "wrong": [
          "Las señales de 5 GHz se cifran por defecto, a diferencia de 2,4 GHz",
          "5 GHz llega más lejos que 2,4 GHz",
          "Las radios de 5 GHz son más baratas, en condiciones ordinarias de operación, en este marco"
        ]
      }
    }
  },
  "cy-risk": {
    "title": "Gestión de riesgos y continuidad del negocio",
    "summary": "Análisis de riesgos, BIA y mantener el negocio en funcionamiento. (Dominio 5.1–5.2)",
    "cards": {
      "6aa9788e-ebe3-4d8e-9361-2fa0e9115ff7": {
        "q": "¿Evaluación de riesgos cualitativa frente a cuantitativa?",
        "a": "La cualitativa usa calificaciones; la cuantitativa usa números",
        "x": "La cualitativa es rápida y barata; la cuantitativa necesita datos pero justifica presupuestos.",
        "wrong": [
          "La cuantitativa usa calificaciones; la cualitativa usa números, en principio",
          "La cualitativa usa valores en dólares",
          "La cuantitativa es adivinanza sin datos, según la práctica habitual"
        ]
      },
      "fcdfff1b-7062-4dd0-ac9b-21c7aa9373a0": {
        "q": "¿Una matriz de riesgos traza qué contra qué?",
        "a": "La probabilidad contra el impacto",
        "x": "Un riesgo de «probabilidad alta × impacto alto» cae en la esquina roja que exige acción.",
        "wrong": [
          "El costo contra el tiempo de arreglo",
          "Las amenazas contra los activos, para este servicio",
          "Los controles contra los marcos, en realidad"
        ]
      },
      "c79937cc-0170-4ab0-8613-27bfa8c90c09": {
        "q": "¿Riesgo inherente frente a residual?",
        "a": "Inherente: riesgo antes de los controles; residual: riesgo que queda tras los controles",
        "x": "Gestionas el riesgo residual hasta la línea del apetito: el riesgo cero no es el objetivo.",
        "wrong": [
          "Son lo mismo",
          "El residual es el riesgo antes de los controles; el inherente es lo que queda después",
          "El riesgo inherente siempre es cero"
        ]
      },
      "1bebb2a6-a507-4c53-9698-087c51c74727": {
        "q": "¿Apetito de riesgo frente a tolerancia al riesgo?",
        "a": "Apetito: cuánto riesgo aceptará la dirección; tolerancia: variación aceptable alrededor",
        "x": "El apetito es estratégico («aceptamos riesgo moderado»); la tolerancia fija las barreras.",
        "wrong": [
          "El apetito es la variación; la tolerancia es el nivel general",
          "La tolerancia siempre es mayor que el apetito",
          "El apetito es solo una métrica técnica"
        ]
      },
      "f80bea1f-7ac6-4119-b4b0-c461426157ce": {
        "q": "¿Quién es propietario de un riesgo?",
        "a": "El propietario del negocio responsable si se materializa",
        "x": "Seguridad asesora y mide; el negocio decide y es propietario.",
        "wrong": [
          "El CISO",
          "El auditor externo",
          "Quien encontró el riesgo, porque lo entiende mejor"
        ]
      },
      "b7a7baa7-dad5-4f46-ae05-10b8732827c6": {
        "q": "¿Amenaza frente a vulnerabilidad frente a riesgo, en una línea cada uno?",
        "a": "Amenaza: lo que podría dañarte; vulnerabilidad: la debilidad; riesgo: probabilidad × impacto de que se encuentren",
        "x": "Sin vulnerabilidad no hay riesgo, incluso con amenazas activas.",
        "wrong": [
          "Amenaza: la debilidad; vulnerabilidad: el atacante; riesgo: el costo",
          "El riesgo viene primero, luego amenazas y vulnerabilidades",
          "Las amenazas siempre son internas"
        ]
      },
      "a4fcec0b-5903-40c4-8418-600dcd07d458": {
        "q": "¿Cuándo debe realizarse una evaluación de riesgos?",
        "a": "Antes de que nuevos sistemas entren en vivo, tras cambios mayores y con un calendario recurrente",
        "x": "También tras incidentes y cuando cambia el panorama de amenazas.",
        "wrong": [
          "Una vez al año en época de presupuesto",
          "Una vez, cuando el sistema se diseña primero, y nunca más después",
          "Nunca para sistemas en la nube"
        ]
      },
      "1a8e3e9a-e1a1-482a-b3c7-cabd5168691b": {
        "q": "SLE de $50.000 con un ARO de 0,5. ¿Cuál es el ALE y qué justifica?",
        "a": "ALE de $25.000: un control que cueste menos que eso al año está justificado financieramente",
        "x": "El ALE convierte el gasto en seguridad en una decisión de negocio.",
        "wrong": [
          "ALE de $100.000: el doble de la pérdida única, así que solo se justifican controles por encima",
          "$50.000: la expectativa de pérdida única",
          "$12.500: un cuarto del SLE"
        ]
      },
      "f57de392-42c1-4f29-8a93-b6e11ad18bd4": {
        "q": "Un control de $40k reduce un ALE de $100k a $30k. ¿Vale la pena?",
        "a": "Sí: una reducción de riesgo de $70k vence un costo de $40k",
        "x": "Compara el costo anual del control contra la reducción anual del riesgo, no el precio de etiqueta.",
        "wrong": [
          "No: $40k es más que el ALE residual de $30k",
          "Solo si el control es gratis",
          "No: las cifras de ALE no son confiables"
        ]
      },
      "43f6b9c3-d694-444b-ab4f-d1b9d4b9959b": {
        "q": "¿Qué requiere la «aceptación del riesgo»?",
        "a": "Aprobación formal del propietario del riesgo con documentación",
        "x": "La aceptación es una decisión, no negligencia, y caduca.",
        "wrong": [
          "Ignorar el riesgo hasta que ocurra y luego informarlo",
          "Comprar un seguro",
          "Un visto bueno verbal de un gerente"
        ]
      },
      "5a8abac3-c6b5-48f7-b823-b52b71a6b107": {
        "q": "Transferencia de riesgo: ¿cuáles son dos métodos comunes?",
        "a": "El seguro cibernético y subcontratar la función riesgosa",
        "x": "La transferencia nunca elimina todo el riesgo: conservas supervisión y responsabilidad residual.",
        "wrong": [
          "Parchear y endurecer",
          "Cortafuegos y segmentación, de acuerdo con la práctica habitual, en uso normal",
          "Formación de concienciación del personal y reglas de contraseñas más fuertes"
        ]
      },
      "d7769b4f-35e3-4fb3-9a53-2a7490e9d1e4": {
        "q": "¿Cuándo es evitar el riesgo la decisión correcta?",
        "a": "Cuando el riesgo de la actividad supera su valor y los controles no pueden arreglarlo, en condiciones normales de operación",
        "x": "Ejemplo: desmantelar un sistema heredado sin parchear en vez de protegerlo.",
        "wrong": [
          "Siempre",
          "Solo cuando evitarlo no cuesta nada y nadie se opone al cambio",
          "Solo para riesgos pequeños"
        ]
      },
      "54e30336-1bde-4c2b-8503-fdc5177355b2": {
        "q": "¿Qué es un indicador clave de riesgo (KRI)?",
        "a": "Una métrica que advierte que el riesgo sube antes de que ocurra la pérdida",
        "x": "Ejemplo: críticos sin parchear en aumento predicen la probabilidad de brecha.",
        "wrong": [
          "Una declaración de cuánto riesgo está dispuesta a aceptar la junta",
          "Una puntuación de un escáner de vulnerabilidades",
          "La fecha de la próxima auditoría"
        ]
      },
      "3a11d95c-4538-44e0-b69c-3d65aff670c0": {
        "q": "¿Con qué frecuencia debería revisarse el registro de riesgos?",
        "a": "Continuamente, con revisión formal al menos trimestral o tras cambios mayores",
        "x": "Un registro obsoleto es decoración.",
        "wrong": [
          "Una vez por década",
          "Solo después de que una auditoría externa haya pedido una versión actualizada, en este despliegue",
          "Solo antes de una salida a bolsa"
        ]
      },
      "d9dc8ac3-6ee9-4935-91ab-8c9381e71987": {
        "q": "Un BIA está hecho. ¿Cuáles son sus tres resultados clave?",
        "a": "Funciones críticas, RTO/RPO por función y dependencias de recursos",
        "x": "Estos resultados impulsan toda la estrategia y el presupuesto de continuidad.",
        "wrong": [
          "Un inventario de servidores",
          "El alcance de la prueba de penetración y la lista de sistemas a excluir",
          "El organigrama"
        ]
      },
      "14bad93f-9161-43b5-9293-9d02a937a929": {
        "q": "¿Qué es el tiempo máximo de inactividad tolerable (MTD)?",
        "a": "Lo más largo que puede durar una caída antes de que el negocio enfrente daño existencial",
        "x": "El RTO debe caber dentro del MTD, o la recuperación es teatro.",
        "wrong": [
          "Lo mismo que el RTO",
          "La ventana de copia nocturna",
          "El tiempo que tarda el equipo de supervisión en detectar una caída tras empezar"
        ]
      },
      "cb855287-0548-4a26-84ac-8ee3b5c06911": {
        "q": "BCP frente a DRP: ¿quién es propietario de cada uno?",
        "a": "BCP: dirección del negocio para la continuidad de toda la organización; DRP: TI para la recuperación de sistemas, en operación rutinaria",
        "x": "El DRP es un subconjunto del BCP.",
        "wrong": [
          "TI es propietaria de ambos",
          "Ambos son de TI, ya que la recuperación de sistemas es toda la planificación de continuidad",
          "Los auditores son propietarios de ambos"
        ]
      },
      "b7817c14-ae9e-43bd-911d-4499108a05db": {
        "q": "¿Qué es la planificación de sucesión en continuidad?",
        "a": "Suplentes nombrados para cada rol crítico, documentados y capacitados",
        "x": "Los incidentes no esperan a que el único experto vuelva de vacaciones.",
        "wrong": [
          "Contratar más personal",
          "Reemplazar líderes tras un incidente con gente de fuera de la empresa, en sí",
          "Una escalera de ascensos para el personal, en el marco de la operación diaria, para este fin"
        ]
      },
      "8d4cb2a9-b1a7-49ae-a959-b59190edcb19": {
        "q": "¿Copia completa frente a incremental frente a diferencial?",
        "a": "Completa: todo; incremental: cambios desde la última copia de cualquier tipo; diferencial: cambios desde la última completa",
        "x": "La incremental es más rápida a diario pero más lenta de restaurar; la diferencial equilibra ambas.",
        "wrong": [
          "Completa: todo; diferencial: cambios desde la última copia de cualquier tipo; incremental: cambios desde la última completa, en conjunto",
          "La completa es la más rápida de ejecutar a diario",
          "Las restauraciones incrementales no necesitan copia completa"
        ]
      },
      "65cd5261-1fc4-4d61-8604-4a7ca8ab4a70": {
        "q": "¿Pruebas de continuidad de mesa frente a funcionales frente a interrupción completa?",
        "a": "De mesa: hablarlo; funcional: conmutar sistemas; interrupción completa: ejecutar el negocio desde el sitio alterno",
        "x": "Escala el realismo gradualmente; la interrupción completa arriesga una interrupción real.",
        "wrong": [
          "De mesa: conmutar los sistemas; funcional: hablar del plan; interrupción completa: una visita con la alta dirección",
          "De mesa es una conmutación en vivo",
          "La interrupción completa es solo una discusión"
        ]
      },
      "19af4188-ab0c-4b48-a8c7-2bb7d53b8d42": {
        "q": "¿Cómo eliges sitios alternos calientes, tibios o fríos?",
        "a": "Ajusta la preparación y el costo del sitio al RTO de cada función",
        "x": "Un RTO de segundos a minutos compra caliente; días de RTO toleran frío.",
        "wrong": [
          "Siempre el sitio más barato (frío), ya que la recuperación rara vez se necesita",
          "Siempre el sitio más cercano",
          "Lo que recomiende el asegurador, en condiciones ordinarias de operación, para esta red"
        ]
      },
      "b3bc0cbb-6cc0-416a-a7a9-8af5486340de": {
        "q": "¿MTBF frente a MTTR?",
        "a": "Tiempo medio entre fallos frente a tiempo medio de reparación",
        "x": "Disponibilidad ≈ MTBF / (MTBF + MTTR).",
        "wrong": [
          "MTBF mide el tiempo de reparación; MTTR mide el tiempo activo, a diario",
          "Ambos miden el costo de los fallos, en el marco de la operación diaria, de esta manera",
          "Ambos miden el tiempo activo total"
        ]
      },
      "4d4e8f39-55a6-495a-9c43-025677bd28e1": {
        "q": "¿Qué es un punto único de fallo y cómo los encuentras?",
        "a": "Un componente cuya pérdida mata el servicio",
        "x": "Elimínalo con redundancia o acéptalo formalmente.",
        "wrong": [
          "Tener dos servidores en vez de uno, en la implementación habitual",
          "Un par redundante de servidores que comparten la carga",
          "Un servidor de repuesto que toma el relevo, en los hechos"
        ]
      },
      "5798b405-f8fe-4744-b8bf-9b05da847b24": {
        "q": "¿Por qué separar geográficamente los sitios principal y de recuperación?",
        "a": "Un desastre regional no debe llevarse ambos",
        "x": "Considera redes eléctricas, llanuras de inundación y caminos de red, no solo el kilometraje.",
        "wrong": [
          "Es más barato ejecutar dos sitios distantes que dos sitios cercanos",
          "Por razones fiscales",
          "Hace la conmutación más rápida, en un entorno típico"
        ]
      },
      "239d0140-9dc8-4a16-b007-1e36d8002589": {
        "q": "Generadores de respaldo: ¿por qué probar bajo carga cada mes?",
        "a": "Los generadores sin probar fallan cuando se necesitan",
        "x": "Un generador que nunca ha cargado el edificio es una esperanza, no un control.",
        "wrong": [
          "Las pruebas de carga desgastan los generadores más rápido de lo que los prueban",
          "La prueba anual es suficiente (según la definición habitual)",
          "Probar es opcional"
        ]
      },
      "1d8be35b-66ab-47a1-9e27-f11cfa5ae70a": {
        "q": "¿Qué pertenece a un plan de comunicaciones de continuidad?",
        "a": "Quién contacta a quién, por qué canales fuera de banda, con mensajes redactados de antemano",
        "x": "Incluye clientes, familias del personal, reguladores y medios, con suplentes para cada rol.",
        "wrong": [
          "Solo la lista de correo del personal y la dirección del sitio alterno",
          "Las direcciones domiciliarias del personal",
          "Las contraseñas de redes sociales"
        ]
      },
      "1274aa5e-da7e-48fe-a9e2-0060ddc34a19": {
        "q": "¿Por qué ensayar árboles de llamadas en vez de solo publicarlos?",
        "a": "La gente cambia de número y de rol",
        "x": "Un árbol de llamadas sin probar falla a las 2 a. m. exactamente cuando se necesita.",
        "wrong": [
          "Los simulacros mejoran la moral, en breve",
          "Publicar el árbol en la intranet basta para que el personal lo siga",
          "Los datos de contacto nunca cambian"
        ]
      },
      "82c254c8-5332-4909-aee9-4c8effa616cc": {
        "q": "¿Cuál es la distinción entre sitio de «procesamiento alterno» y de «negocio alterno»?",
        "a": "Procesamiento: conmutación de sistemas de TI; negocio: la gente tiene dónde trabajar",
        "x": "Necesitas ambos o la recuperación se estanca.",
        "wrong": [
          "Los sitios de procesamiento albergan personal; los de negocio ejecutan TI",
          "Solo los sistemas de TI necesitan un sitio alterno",
          "Solo la gente necesita un sitio alterno"
        ]
      },
      "5b32195c-534d-433d-a2ab-89d68af2f06e": {
        "q": "El RPO de un departamento es 4 horas, pero su única copia es una cinta semanal. ¿Qué está mal?",
        "a": "Podría perderse hasta una semana de datos, mucho más allá del RPO de 4 horas",
        "x": "El RPO es la pérdida de datos tolerable, así que fija la frecuencia de copias; el RTO es la inactividad tolerable, así que fija la velocidad de recuperación.",
        "wrong": [
          "El RTO es demasiado largo para el negocio, en la mayoría de los despliegues reales, sobre esta base",
          "La cinta no puede restaurarse en 4 horas",
          "Nada, mientras la cinta semanal se guarde fuera del sitio en una bóveda segura"
        ]
      },
      "edd8209b-5b25-486b-993f-aab9067464ee": {
        "q": "¿Por qué involucrar a RR. HH. en la planificación de continuidad del negocio?",
        "a": "Sucesión, contactos de emergencia, continuidad de nómina y bienestar del personal durante la interrupción",
        "x": "La gente es el activo de continuidad más crítico.",
        "wrong": [
          "RR. HH. es propietaria de la infraestructura de TI",
          "RR. HH. ejecuta las copias de seguridad",
          "RR. HH. organiza catering y transporte para el personal en el sitio alterno"
        ]
      },
      "8141d733-4a30-4eb0-a4a5-a80e6cce83e6": {
        "q": "¿Cuál es el primer trabajo de un equipo de evaluación de daños tras un desastre?",
        "a": "Determinar qué está dañado, qué sigue funcionando y si el sitio es seguro para entrar",
        "x": "Ninguna recuperación empieza antes de confirmar la seguridad.",
        "wrong": [
          "Restaurar los servidores",
          "Informar a la prensa",
          "Presentar el reclamo del seguro y empezar a pedir equipo de reemplazo de inmediato"
        ]
      },
      "96724325-fb6a-47bd-995c-809726926484": {
        "q": "¿Cómo encaja el seguro cibernético en continuidad/recuperación?",
        "a": "Transfiere el riesgo financiero; no restaura sistemas",
        "x": "Financia la recuperación: no es un plan de recuperación.",
        "wrong": [
          "Reemplaza las copias de seguridad",
          "Detiene los ataques",
          "Es legalmente requerido para cada negocio"
        ]
      },
      "a76f3164-6f05-4f2e-867a-6fc357e03595": {
        "q": "¿Qué hace que una evaluación de riesgos sea «continua» en vez de periódica?",
        "a": "Alimentar las calificaciones de riesgo con telemetría en vivo: escaneos de vulnerabilidades, inteligencia de amenazas, estado de controles",
        "x": "Las hojas de cálculo anuales pierden riesgos que emergen en marzo.",
        "wrong": [
          "Celebrar reuniones de riesgo más frecuentes, mensuales en vez de anuales",
          "Escribir informes más largos",
          "Gastar un presupuesto mayor"
        ]
      },
      "149cf4d2-ed66-4784-912e-75999d713bd1": {
        "q": "Una brecha en un proveedor expone los datos de tus clientes. ¿De quién es el incidente?",
        "a": "Tuyo: eres propietario del riesgo hacia tus clientes sin importar quién fue vulnerado",
        "x": "Los contratos deberían definir de antemano deberes y plazos de notificación.",
        "wrong": [
          "Solo del proveedor, porque la brecha ocurrió dentro de sus sistemas",
          "De nadie",
          "De los clientes"
        ]
      },
      "c05a148c-4917-4efd-abf3-62dbe4f6b106": {
        "q": "¿Qué es la agregación de riesgos?",
        "a": "Pequeños riesgos aceptados que se combinan en una exposición inaceptable",
        "x": "Diez riesgos «bajos» en el mismo sistema joya de la corona igualan un gran problema.",
        "wrong": [
          "Comprar seguro para varios riesgos",
          "Sumar los ALE de sistemas no relacionados para producir una cifra total",
          "Combinar copias de seguridad en un solo almacén"
        ]
      },
      "6f7afad6-5fff-4cb3-91e9-5c1cd2dfed07": {
        "q": "¿Por qué documentar la aceptación del riesgo con fecha de caducidad?",
        "a": "Los riesgos aceptados deben reevaluarse",
        "x": "Las aceptaciones permanentes se convierten en agujeros invisibles.",
        "wrong": [
          "Para mantener el papeleo ordenado, en este flujo de trabajo",
          "Porque los auditores lo exigen, en resumen",
          "Para limitar la responsabilidad del asegurador si el riesgo se materializa"
        ]
      },
      "dfd4c70e-cb0e-4d14-8133-ec31e391c415": {
        "q": "¿Cuál es la diferencia entre un actor de amenaza y un vector de amenaza?",
        "a": "Actor: quién ataca; vector: cómo llega el ataque",
        "x": "Correo de phishing (vector) enviado por un grupo criminal (actor).",
        "wrong": [
          "El vector es quién ataca; el actor es cómo llega, para esta red",
          "Los vectores siempre son personas, en condiciones normales de operación",
          "Los actores son herramientas de software, en los supuestos habituales"
        ]
      },
      "7d4f51d1-a12c-45a3-befc-d8c3d6673ccd": {
        "q": "Aparece una nueva regulación a mitad de año. ¿Cuál es el proceso de riesgo?",
        "a": "Evaluar aplicabilidad, analizar brechas de controles actuales, planificar remediación, actualizar el registro, en el marco de la operación diaria",
        "x": "El riesgo de cumplimiento sigue siendo riesgo.",
        "wrong": [
          "Pedir al regulador un año de retraso mientras el equipo de seguridad estudia la regla",
          "Escalar a la junta de inmediato",
          "Esperar la primera multa"
        ]
      },
      "522ff174-dbe6-401d-9ba5-23c783b09c59": {
        "q": "¿Qué significa la priorización de vulnerabilidades «basada en riesgo»?",
        "a": "Parchear por explotabilidad y valor del activo",
        "x": "Un medio en una joya de la corona vence a un crítico en una impresora de laboratorio.",
        "wrong": [
          "Parchear todo de inmediato (la variante habitual)",
          "Ignorar CVSS por completo",
          "Parchear primero los hallazgos más antiguos, sea cual sea su gravedad"
        ]
      },
      "055f189c-ed80-4ef7-8f14-1c13839e6f96": {
        "q": "¿Por qué seguir el «tiempo de remediación» de hallazgos críticos?",
        "a": "Mide si el programa de vulnerabilidades reduce la exposición",
        "x": "Un crítico abierto 200 días es un riesgo aceptado disfrazado.",
        "wrong": [
          "Para calcular bonos del personal del equipo de vulnerabilidades",
          "Es opcional",
          "A los auditores les gustan los gráficos, para la mayoría de las cargas de producción"
        ]
      },
      "fb16cb82-8ddf-4b9d-9926-d7fd1f4f0161": {
        "q": "¿Qué es un plan de tratamiento de riesgos?",
        "a": "Para cada riesgo: la respuesta elegida, acciones, responsables, plazos y calificación residual",
        "x": "El puente entre evaluación y acción.",
        "wrong": [
          "Una póliza de seguro",
          "Un registro de riesgos que enumera cada riesgo y su calificación, sin acciones adjuntas",
          "Una agenda de reunión"
        ]
      },
      "1baa4a60-e2d6-49af-9130-8173a7891ba1": {
        "q": "¿Quién aprueba un plan de tratamiento de riesgos?",
        "a": "Los propietarios de los riesgos, con la alta dirección donde compromete presupuesto o acepta riesgo residual significativo, en condiciones estándar",
        "x": "ISO/IEC 27001 (cláusula 6.1.3) requiere que los propietarios de los riesgos aprueben el plan de tratamiento y acepten el riesgo residual. Seguridad propone; el negocio decide.",
        "wrong": [
          "El analista de seguridad que identificó el riesgo, porque lo entiende mejor",
          "El proveedor que suministra el control",
          "El auditor externo"
        ]
      },
      "5c914def-5676-47c7-a2f5-f09459917302": {
        "q": "¿Qué es la «comunicación de riesgos»?",
        "a": "Informar riesgos en términos de negocio sobre los que la dirección puede actuar",
        "x": "«ALE de $2M con 30 % de probabilidad» vence a «CVE-2024-1234 es crítico».",
        "wrong": [
          "Alarmar a los ejecutivos para que gasten",
          "Inmersiones técnicas llenas de números CVE",
          "Saltarse informes cuando nada ha cambiado desde el último trimestre"
        ]
      }
    }
  },
  "cy-governance": {
    "title": "Cumplimiento, marcos y riesgo de terceros",
    "summary": "Leyes, marcos, auditorías, privacidad y riesgo de proveedores. (Dominio 5.3–5.5)",
    "cards": {
      "bb4c9a68-153d-4b7f-8b09-eec406f842a0": {
        "q": "HIPAA: ¿quién debe cumplir y qué se protege?",
        "a": "Las entidades cubiertas y sus socios comerciales; la información de salud protegida",
        "x": "La Regla de Seguridad impone salvaguardas administrativas, físicas y técnicas.",
        "wrong": [
          "Cualquier empresa estadounidense que guarde detalles de seguro de salud de empleados, incluidos datos de nómina sobre beneficios",
          "Solo hospitales; aseguradoras y clínicas están exentas",
          "Datos de tarjetas de pago en manos de proveedores de salud, en el marco de la operación diaria, para esta red"
        ]
      },
      "35144cf4-960a-40d2-9219-2fc8c74c6a89": {
        "q": "Notificación de brecha HIPAA: ¿cuáles son los plazos?",
        "a": "Los individuos sin demora irrazonable y en 60 días; el HHS en 60 días para 500 o más personas, en este flujo de trabajo",
        "x": "Las brechas que afectan a menos de 500 personas se informan al HHS anualmente; las grandes también requieren aviso a medios.",
        "wrong": [
          "En 72 horas al regulador, y a los individuos solo si lo piden",
          "En un año desde el descubrimiento",
          "Sin plazo mientras la brecha esté contenida"
        ]
      },
      "825d60bd-c317-48d2-8a55-581e1a706ba7": {
        "q": "SOX: ¿qué exige a TI?",
        "a": "Información financiera confiable, que necesita sistemas de TI controlados",
        "x": "Gestión de cambios, controles de acceso y pistas de auditoría sobre sistemas financieros.",
        "wrong": [
          "Cifrado de cada correo que mencione resultados o previsiones financieras, brevemente",
          "Prohibición de dispositivos personales para el personal de finanzas, en la configuración habitual",
          "Una prueba de penetración anual de los sistemas financieros, en operación rutinaria"
        ]
      },
      "4e825962-7ba6-40ee-8d9f-53cc5cc01af3": {
        "q": "CCPA/CPRA: ¿qué derechos obtienen los consumidores de California?",
        "a": "Saber, eliminar y optar por no participar en la venta/intercambio de datos personales",
        "x": "Aplica sobre umbrales de ingresos o volumen de datos; multas por violación.",
        "wrong": [
          "Solo notificación de brecha, sin otros derechos",
          "Sin derechos salvo que la empresa tenga sede en California y venda datos",
          "Exactamente los mismos derechos que el RGPD"
        ]
      },
      "521ff040-6922-4466-afa5-6ea0a408d01a": {
        "q": "Regla de Salvaguardas GLBA: ¿a quién golpea?",
        "a": "Instituciones financieras: bancos, prestamistas, incluso concesionarios de autos que ofrecen financiación",
        "x": "Exige un programa de seguridad escrito con evaluación de riesgos.",
        "wrong": [
          "Hospitales y proveedores de salud que facturan electrónicamente a aseguradoras",
          "Escuelas y universidades",
          "Solo bancos con más de mil millones de dólares en activos"
        ]
      },
      "e61786ab-2d68-4e31-b9bd-f96d758ac39e": {
        "q": "¿Qué protege FERPA?",
        "a": "Los registros educativos de estudiantes: las escuelas necesitan consentimiento para divulgarlos",
        "x": "Los padres (o estudiantes adultos) pueden inspeccionar y modificar registros.",
        "wrong": [
          "Registros médicos en manos de enfermeras escolares y tratados bajo HIPAA en su lugar",
          "Registros fiscales de empleados escolares",
          "Antecedentes penales de estudiantes"
        ]
      },
      "4e450833-2e8a-41eb-8c65-03f0b88e6553": {
        "q": "FISMA: ¿qué exige a los sistemas federales de EE. UU.?",
        "a": "Categorizar, seleccionar controles NIST 800-53, evaluar, autorizar y supervisar continuamente",
        "x": "El RMF operacionaliza el cumplimiento de FISMA.",
        "wrong": [
          "Un solo informe anual de evaluación de riesgos",
          "Un cambio anual de contraseña para cada empleado federal, más un cuestionario anual de seguridad",
          "Prohibición de servicios en la nube para agencias"
        ]
      },
      "30d57509-a744-4a03-bee6-ee108ba0e3de": {
        "q": "PCI DSS: ¿cuántas familias de requisitos y cuál es el titular?",
        "a": "Doce: construir redes seguras, proteger datos de titulares, gestionar vulnerabilidades, controlar acceso, supervisar, probar y mantener política",
        "x": "Aplica a cualquiera que almacene, procese o transmita datos de tarjetas.",
        "wrong": [
          "Seis: los seis objetivos de control son los requisitos mismos",
          "Tres: red, datos y acceso",
          "Cincuenta, una por cada tipo de canal de pago"
        ]
      },
      "94158c00-0a86-4163-ace2-77e549b5466d": {
        "q": "Niveles de comerciantes PCI DSS: ¿qué determina SAQ frente a ROC?",
        "a": "El volumen de transacciones y el historial de brechas deciden autoevaluación frente a auditoría en sitio",
        "x": "Los comerciantes de nivel 1 necesitan un Informe de Cumplimiento de un QSA.",
        "wrong": [
          "La plantilla del comerciante y el número de tiendas, sea cual sea su volumen de tarjetas",
          "La selección aleatoria de la marca de pago",
          "Solo los ingresos anuales"
        ]
      },
      "6874be13-c312-4cac-9728-871e771df279": {
        "q": "¿Derechos de los interesados del RGPD más allá del aviso de brecha?",
        "a": "Acceso, rectificación, supresión, portabilidad y oposición al tratamiento",
        "x": "El «derecho al olvido» es el famoso, con excepciones legales.",
        "wrong": [
          "Ninguno más allá de la notificación de brecha, único derecho que el RGPD da a los individuos",
          "Solo el derecho de acceso",
          "Solo el derecho de supresión"
        ]
      },
      "2b1e2504-b8f3-4783-8cca-a0e441690ee9": {
        "q": "¿Qué es la Directiva ePrivacy («ley de cookies»)?",
        "a": "Reglas de la UE que exigen consentimiento antes de almacenar cookies no esenciales o rastrear",
        "x": "Complementa al RGPD para comunicaciones electrónicas.",
        "wrong": [
          "Una ley federal de EE. UU. que exige banners de consentimiento de cookies en cada sitio usado por estadounidenses",
          "Una regla de la UE sobre almacenamiento de contraseñas",
          "Una directiva derogada en todas partes"
        ]
      },
      "3beac139-d77f-4a34-846c-d74045121ace": {
        "q": "¿Los siete pasos del RMF del NIST en orden?",
        "a": "Preparar, Categorizar, Seleccionar, Implementar, Evaluar, Autorizar, Supervisar",
        "x": "La autorización es una decisión de riesgo del funcionario autorizante.",
        "wrong": [
          "Identificar, Proteger, Detectar, Responder, Recuperar, Gobernar, Mejorar, en este servicio",
          "Planificar, Hacer, Verificar, Actuar, Revisar, Informar, Repetir, en un entorno de producción típico",
          "Categorizar, Seleccionar, Implementar, Evaluar, Autorizar, Supervisar, luego Retirar el sistema"
        ]
      },
      "60347994-6e27-48eb-8c5c-2b535883ced6": {
        "q": "¿ISO 27001 frente a 27002?",
        "a": "27001: requisitos certificables para un SGSI; 27002: el código de práctica con guía de controles",
        "x": "Certifícate contra 27001 usando los controles de 27002.",
        "wrong": [
          "27001 es solo guía; 27002 es el estándar certificable",
          "Ambos son certificables de la misma manera",
          "Ambos son leyes nacionales"
        ]
      },
      "64fc3b7d-0a21-456d-9b14-bb1eb0aa387f": {
        "q": "¿Qué añade ISO 27701 a 27001?",
        "a": "Gestión de información de privacidad: controles PIMS para responsables y encargados",
        "x": "Conecta la gestión de seguridad ISO con deberes de privacidad tipo RGPD.",
        "wrong": [
          "Controles de seguridad de red para cortafuegos perimetrales, segmentación y prevención de intrusiones",
          "Un proceso de auditoría más rápido para 27001",
          "Documentación extra sin controles nuevos"
        ]
      },
      "e308d5fb-4570-43a3-ac5b-431e7e3d9f0e": {
        "q": "Controles CIS v8: ¿cómo se escalonan los 18 controles?",
        "a": "Grupos de Implementación IG1, IG2, IG3",
        "x": "Empieza en IG1: inventario, configuraciones seguras, parches, control de acceso, copias.",
        "wrong": [
          "Por costo de implementación (la forma convencional)",
          "Por el proveedor que suministra la herramienta",
          "Por sector industrial (la forma habitual)"
        ]
      },
      "59922058-ef39-4a90-810a-c041b5f48919": {
        "q": "SOC 2: ¿cuáles son los cinco criterios de servicios de confianza?",
        "a": "Seguridad, Disponibilidad, Integridad del Procesamiento, Confidencialidad, Privacidad",
        "x": "Seguridad es obligatorio; los demás se añaden por encargo.",
        "wrong": [
          "Velocidad, Costo, Disponibilidad, Soporte, Escalabilidad",
          "Seguridad, Disponibilidad y Privacidad solamente",
          "Confidencialidad, Integridad, Disponibilidad, Autenticidad, Responsabilidad"
        ]
      },
      "a704af22-0b03-4631-ba1a-bf08606e8b11": {
        "q": "¿Qué es la Matriz de Controles en la Nube (CCM) de la CSA?",
        "a": "Un marco de controles específico de la nube mapeado a ISO, SOC 2 y otros",
        "x": "Úsala para evaluar la seguridad de proveedores en la nube consistentemente.",
        "wrong": [
          "Una plantilla de contrato estándar que los proveedores en la nube deben firmar con cada cliente",
          "Un examen de certificación para auditores en la nube, en una configuración de producción clásica",
          "Una lista de proveedores en la nube aprobados"
        ]
      },
      "f5cdeb1e-f00f-41e0-816d-af1259b07bae": {
        "q": "¿COBIT en una línea?",
        "a": "Un marco de gobernanza que enlaza metas empresariales con procesos y controles de TI",
        "x": "La respuesta de ISACA a «¿está TI entregando valor de negocio de forma segura?»",
        "wrong": [
          "Un kit de pruebas de penetración de ISACA para verificar controles generales de TI",
          "Un estándar de cifrado de ISACA",
          "Una lista de verificación para la auditoría anual"
        ]
      },
      "2c965484-562f-472a-9b2a-7112ea55e13c": {
        "q": "¿Qué añadió la nueva función Gobernar del CSF 2.0 del NIST?",
        "a": "Contexto organizacional, estrategia de riesgo y supervisión de la cadena de suministro como función de alto nivel, en un entorno de producción típico",
        "x": "La gobernanza ahora se sitúa sobre Identificar, Proteger, Detectar, Responder, Recuperar.",
        "wrong": [
          "Nada nuevo: renombró la función Identificar y mantuvo las mismas categorías debajo",
          "Retiró la función Identificar",
          "Solo nombres nuevos para las categorías existentes"
        ]
      },
      "818f8052-d616-4c49-9576-75e3257a5ce2": {
        "q": "FedRAMP: ¿para qué sirve?",
        "a": "Autorización de seguridad estandarizada para servicios en la nube federales de EE. UU.",
        "x": "Una autorización FedRAMP ahorra a cada agencia una revisión separada.",
        "wrong": [
          "Reglas de la UE que gobiernan qué servicios en la nube pueden comprar y usar los gobiernos de estados miembros",
          "Un servicio VPN para personal federal",
          "Un catálogo de software federal aprobado"
        ]
      },
      "0a9a39d7-b249-4341-a096-39f72338df4c": {
        "q": "¿Qué debe cubrir una Política de Uso Aceptable?",
        "a": "Usos permitidos y prohibidos de sistemas, manejo de datos y consecuencias",
        "x": "Todos la firman; la aplicación debe ser consistente para sobrevivir impugnaciones.",
        "wrong": [
          "Solo con qué frecuencia deben cambiarse las contraseñas y qué caracteres deben contener",
          "Horarios de trabajo y descansos",
          "El código de vestimenta del personal, en un entorno de producción típico, con este enfoque"
        ]
      },
      "42298cd4-3dac-456c-9163-bf3b275f5d32": {
        "q": "¿Política de contraseñas en la era NIST 800-63B?",
        "a": "Frases de paso largas, sin rotación forzada sin causa, comprobación contra listas filtradas",
        "x": "El teatro de la complejidad se acabó; la longitud y la unicidad están dentro.",
        "wrong": [
          "Cambiar contraseñas mensualmente y exigir símbolos, números y mayúsculas en cada contraseña, en la operación diaria",
          "Contraseñas de como máximo ocho caracteres",
          "Las frases de paso largas hacen innecesario MFA"
        ]
      },
      "3b6e6946-be8e-4a5f-8646-6fb03151d5ee": {
        "q": "¿Qué define una política de retención de datos?",
        "a": "Cuánto tiempo se guarda cada tipo de datos y cómo se elimina",
        "x": "Guarda por necesidad legal, no para siempre: la retención también es un multiplicador de brechas.",
        "wrong": [
          "El calendario de copias nocturnas y semanales, y en qué medios se escribe cada copia",
          "La longitud mínima de contraseña",
          "Qué reglas de cortafuegos mantener, en un entorno de producción típico, en este modelo"
        ]
      },
      "626d2b0f-ac77-454e-a5dd-c57fc7e46a78": {
        "q": "Política BYOD: ¿cuáles son los dos pilares técnicos?",
        "a": "Inscripción MDM y contenedorización que separa datos laborales de personales, para este fin",
        "x": "Más derechos de borrado remoto que el usuario acepta explícitamente.",
        "wrong": [
          "Un teléfono pagado por la empresa para cada miembro del personal, configurado y propiedad de TI",
          "Sin controles técnicos, solo una política firmada, en el marco de la operación diaria, por este medio",
          "Un cliente VPN como único control"
        ]
      },
      "8577277e-638f-4d2f-a044-f4042bcd5b40": {
        "q": "¿Qué necesita una política de trabajo remoto más allá de «usar VPN»?",
        "a": "Dispositivos aprobados, almacenamiento cifrado, expectativas de Wi-Fi seguro e informe de incidentes, en la operación diaria",
        "x": "Las redes domésticas son territorio hostil.",
        "wrong": [
          "Nada más: una VPN cubre cada riesgo de trabajo remoto, incluidos dispositivo y red doméstica",
          "Banda ancha doméstica más rápida",
          "Portátiles nuevos para todo el personal remoto"
        ]
      },
      "993cb5f9-1426-43f4-a971-e290641aa5f8": {
        "q": "¿Por qué tener una política de redes sociales?",
        "a": "Para impedir que el personal filtre información sensible o dañe la marca en línea",
        "x": "Cubre cuentas personales frente a oficiales y revisión previa a publicación para roles sensibles.",
        "wrong": [
          "Para animar a cada miembro del personal a promover la marca en sus cuentas personales",
          "Para animar al personal a promover la marca",
          "Para hacer crecer el número de seguidores de la empresa, en un entorno de producción típico, en uso normal"
        ]
      },
      "511ff6b8-02c7-4474-a34e-fda88be327e8": {
        "q": "Política de clasificación de datos: ¿qué asigna?",
        "a": "Etiquetas (Público/Interno/Confidencial/Restringido) más reglas de manejo por etiqueta",
        "x": "La clasificación sin reglas de manejo es decoración.",
        "wrong": [
          "Bandas salariales para cada rol",
          "Títulos de puesto y líneas de reporte para cada departamento, para que el acceso siga el organigrama",
          "Ubicaciones de oficina para cada equipo"
        ]
      },
      "a1d811b5-2a30-4632-a7f2-bd2984dad606": {
        "q": "Política de cifrado: ¿qué debe especificar?",
        "a": "Qué datos, qué algoritmos y longitudes de clave, y quién gestiona las claves",
        "x": "Impone TLS 1.2+, AES-256 y claves de CA respaldadas por HSM donde el riesgo lo justifique.",
        "wrong": [
          "Una longitud de clave aprobada para todos los datos, en el marco de la operación diaria, en los hechos",
          "La contraseña Wi-Fi de la oficina",
          "Qué proveedores pueden vender productos de cifrado a la empresa y a qué precio"
        ]
      },
      "f112afaf-609b-42a6-a8d8-a2c3d3b39dcf": {
        "q": "¿Política IR frente a plan IR frente a playbook?",
        "a": "Política: intención de la dirección; plan: enfoque para toda la organización; playbook: paso a paso para un escenario",
        "x": "La política autoriza, el plan organiza, el playbook ejecuta.",
        "wrong": [
          "La política da las acciones paso a paso; el plan enuncia la intención de la dirección; el playbook cubre toda la organización",
          "Solo los playbooks importan en la práctica",
          "La política se escribe como código"
        ]
      },
      "6eb6e58d-5e93-4cf3-94a4-b3ee9066c706": {
        "q": "Política de gestión de cambios: ¿qué requiere?",
        "a": "Aprobación, análisis de impacto, pruebas, ventanas programadas y planes de reversión",
        "x": "Los cambios de emergencia siguen una vía rápida, aún documentada.",
        "wrong": [
          "Una congelación de todos los cambios de producción, en el marco de la operación diaria, en el caso presente",
          "Aprobación verbal de cualquier gerente",
          "Los cambios pueden hacerse en cualquier momento, mientras el ingeniero los documente después"
        ]
      },
      "5c6e7999-3cfe-49f2-b906-fd99fb990bf1": {
        "q": "Auditoría interna frente a externa: ¿a quién sirven?",
        "a": "La interna sirve a la dirección y la junta; la externa sirve a reguladores, clientes o el público",
        "x": "La interna puede ser continua; la externa es puntual e independiente.",
        "wrong": [
          "La interna sirve a reguladores y al público; la externa sirve a la dirección y la junta, que la encargan",
          "Ambas sirven solo al departamento de TI",
          "Ninguna tiene audiencia definida"
        ]
      },
      "607f8a03-3cdf-4588-a80c-a253c95f09a2": {
        "q": "¿Qué define un buen alcance de auditoría?",
        "a": "Objetivos, sistemas, período y criterios claros",
        "x": "La deriva de alcance desperdicia esfuerzo; los huecos de alcance pierden riesgo.",
        "wrong": [
          "Metas amplias dejadas abiertas para que los auditores sigan cualquier pista que encuentren",
          "Sin período, para que toda la historia esté en alcance",
          "Cada sistema de la organización, para la mayoría de las cargas de trabajo"
        ]
      },
      "1ee00426-30d5-46b5-ab7e-5fb208d63e32": {
        "q": "SSAE 18: ¿qué es?",
        "a": "El estándar de auditoría detrás de los informes SOC 1, 2 y 3",
        "x": "Un auditor opina sobre el diseño y la eficacia operativa de los controles.",
        "wrong": [
          "Un estándar de cifrado que define cómo debe guardarse la evidencia de auditoría",
          "Una ley de EE. UU. sobre protección de datos, en condiciones ordinarias de operación",
          "Una metodología de pruebas de penetración, en esta arquitectura"
        ]
      },
      "f343f3d2-0cb9-4a4d-b178-0061e6d890e4": {
        "q": "¿Qué cuenta como evidencia de auditoría?",
        "a": "Documentos, registros, configuraciones, entrevistas y observación directa",
        "x": "La evidencia más fuerte es independiente y corroborada.",
        "wrong": [
          "Rumores del personal",
          "Las diapositivas de marketing del proveedor, testimonios de clientes y garantías del equipo de ventas",
          "Los supuestos del auditor"
        ]
      },
      "755c7f8b-b3cf-4fb6-a8c9-1ed3563eb459": {
        "q": "¿Hallazgo de auditoría frente a observación frente a recomendación?",
        "a": "Hallazgo: el control falló; observación: debilidad anotada; recomendación: cómo arreglarlo, para esta red",
        "x": "Los hallazgos exigen respuesta de la dirección y fechas.",
        "wrong": [
          "Las observaciones son hallazgos con otro nombre",
          "Los hallazgos significan que un control funcionó bien",
          "Las recomendaciones prueban que el control falló"
        ]
      },
      "e8c6de31-c5a0-4b55-9e7c-19d218f35b8e": {
        "q": "¿Pruebas de cumplimiento frente a sustantivas en auditorías?",
        "a": "Cumplimiento: ¿operan los controles como se diseñaron?; sustantiva: ¿están bien los números/datos?",
        "x": "Prueba la cerradura y comprueba también que la puerta permaneció cerrada.",
        "wrong": [
          "Las pruebas sustantivas verifican controles; el cumplimiento verifica los números",
          "Solo se usa un tipo en auditorías",
          "Ninguno se usa en auditorías modernas"
        ]
      },
      "832ab0c8-fde7-40cc-a072-01fd033d0376": {
        "q": "¿Qué es la auditoría continua?",
        "a": "Pruebas de controles automatizadas y permanentes en vez de muestreo anual",
        "x": "Paneles sobre hojas de cálculo.",
        "wrong": [
          "Auditores probando cada control a mano todo el año en vez de muestrear",
          "Detener auditorías una vez automatizados los controles",
          "Probar controles una vez al año"
        ]
      },
      "074651eb-ac45-4efb-869b-d51209a60e12": {
        "q": "¿Qué es la minimización de datos?",
        "a": "Recoger y conservar solo los datos personales que necesitas",
        "x": "Menos datos significa menor radio de impacto de brecha y cumplimiento más fácil.",
        "wrong": [
          "Recoger todo lo que podría ser útil después, pero cifrarlo",
          "Conservar cada registro indefinidamente",
          "Cifrar todo lo que recoges"
        ]
      },
      "9f489810-6061-4820-871b-43aae19800a4": {
        "q": "¿Qué es la limitación de finalidad?",
        "a": "Usar datos personales solo para el fin para el que se recogieron",
        "x": "La reutilización en marketing de datos de tickets de soporte la viola.",
        "wrong": [
          "Usar datos personales para cualquier fin una vez recogidos legalmente",
          "Vender los datos a socios",
          "Sin límites para uso interno, en condiciones normales de operación, para esta red"
        ]
      },
      "8be5ad90-05ce-4375-a19e-0c155a03cc15": {
        "q": "¿Datos PII frente a PHI frente a PCI?",
        "a": "PII: identifica a una persona; PHI: datos de salud; PCI: datos de titulares de tarjetas",
        "x": "Leyes distintas, manejo distinto: sabe qué régimen desencadena cada conjunto.",
        "wrong": [
          "PII: datos de salud; PHI: datos de titulares; PCI: cualquier información sobre una persona",
          "Solo la PII está regulada",
          "Los datos PHI y PCI son lo mismo"
        ]
      },
      "ece3db6e-f9b8-4a3f-a027-ccf0e7780f04": {
        "q": "¿Qué es la soberanía de datos?",
        "a": "Datos sujetos a las leyes del país donde residen",
        "x": "Impulsa requisitos de residencia y elecciones de región en la nube.",
        "wrong": [
          "Ser propietario de los servidores donde se guardan los datos",
          "Un documento que deja a los datos cruzar cualquier frontera sin más comprobaciones",
          "El centro de datos que usa un proveedor, para este sistema"
        ]
      },
      "4febccda-f55a-4cd8-a262-5f6ff7d2f1b3": {
        "q": "Derecho de supresión: ¿cuál es la parte difícil?",
        "a": "Encontrar cada copia: copias de seguridad, registros, analíticas, sistemas de proveedores",
        "x": "La supresión debe ser verificable en todo el ciclo de vida de los datos.",
        "wrong": [
          "Eliminar una fila de base de datos",
          "Nada; la supresión es fácil",
          "Obtener la aprobación escrita del regulador antes de cada eliminación"
        ]
      },
      "1aa6ff32-a581-4c89-97c3-0f17a9439f59": {
        "q": "¿Consentimiento opt-in frente a opt-out?",
        "a": "Opt-in: consentimiento antes de recoger; opt-out: recoger hasta que se rechace",
        "x": "El RGPD exige opt-in para la mayoría de tratamientos; opt-out es más débil.",
        "wrong": [
          "Opt-in: recoger primero y preguntar después; opt-out: preguntar antes de recoger cualquier dato",
          "Opt-out protege mejor la privacidad",
          "El consentimiento es opcional en ambos casos, para la mayoría de las cargas de producción, para esta red"
        ]
      },
      "50fa4c88-53d8-42c3-8d17-de5d2b945881": {
        "q": "Privacidad por diseño: ¿qué requiere?",
        "a": "Incorporar la privacidad en los sistemas desde el principio",
        "x": "Los siete principios fundacionales de Ann Cavoukian.",
        "wrong": [
          "Añadir controles de privacidad tras el lanzamiento, para esta configuración",
          "Añadir controles de privacidad tras el lanzamiento una vez conocido el uso real",
          "Un aviso de privacidad en el sitio web"
        ]
      },
      "8cb138a1-90df-4feb-b58a-b59a63ffa992": {
        "q": "Responsable frente a encargado: ¿quién decide el «porqué»?",
        "a": "El responsable decide fines y medios; el encargado actúa solo según instrucciones",
        "x": "Ambos tienen deberes del RGPD, pero el responsable carga con la responsabilidad principal.",
        "wrong": [
          "Son el mismo rol",
          "El encargado decide fines y medios; el responsable solo sigue instrucciones",
          "Ninguno; decide el regulador"
        ]
      },
      "bae85109-24b2-4b16-bde4-a7e6968aee7b": {
        "q": "Transferencias transfronterizas bajo el RGPD: ¿qué mecanismos?",
        "a": "Decisiones de adecuación, Cláusulas Contractuales Tipo o Normas Corporativas Vinculantes",
        "x": "Schrems II (2020) invalidó Privacy Shield; el Marco de Privacidad de Datos UE-EE. UU. (2023) ahora da adecuación para empresas estadounidenses certificadas. Las CCT aún necesitan evaluaciones de impacto de transferencia.",
        "wrong": [
          "Solo cifrado, sin ningún mecanismo legal de transferencia, en el marco de la operación diaria, para este sistema",
          "No se necesita mecanismo cuando la transferencia permanece dentro del mismo grupo corporativo",
          "Enviar por correo con consentimiento del destinatario"
        ]
      },
      "45582ae4-f156-4158-92e9-d9ab1896a96a": {
        "q": "¿Desidentificación frente a anonimización?",
        "a": "La desidentificación retira identificadores directos pero la reidentificación puede ser posible; la anonimización la impide irreversiblemente",
        "x": "Solo la verdadera anonimización escapa del alcance del RGPD.",
        "wrong": [
          "La anonimización retira identificadores directos pero puede revertirse; la desidentificación es permanente y saca los datos del alcance del RGPD",
          "Ambas son totalmente reversibles",
          "Ambas simplemente retiran nombres"
        ]
      },
      "1908c60b-9e87-4a36-96de-61bf026302c6": {
        "q": "¿Cuándo se requiere una EIPD?",
        "a": "Antes de un tratamiento de alto riesgo: nueva tecnología, perfilado a gran escala o datos sensibles",
        "x": "Artículo 35 del RGPD; consulta al DPO y documenta mitigaciones.",
        "wrong": [
          "Antes de enviar cualquier correo con datos personales a alguien fuera de la empresa",
          "Tras el lanzamiento, una vez que fluyen datos reales",
          "Solo tras una brecha"
        ]
      },
      "6f80ae55-5d90-41c9-834d-43f0b9b9d39a": {
        "q": "Diligencia debida de proveedores: ¿qué compruebas realmente?",
        "a": "Postura de seguridad, salud financiera, certificados de cumplimiento e historial de incidentes",
        "x": "Cuestionarios más evidencia: SOC 2, resúmenes de pruebas de penetración y referencias.",
        "wrong": [
          "Su reputación de marca y logos de clientes",
          "El tamaño de sus oficinas",
          "Cuán rápido responde su equipo de ventas y cuán pulida es su propuesta"
        ]
      },
      "07a84bce-06db-45fd-b447-9a5fb02e9659": {
        "q": "¿Qué debería darte una cláusula de derecho de auditoría?",
        "a": "El derecho a evaluar los controles del proveedor tú mismo o mediante un tercero",
        "x": "Sin ella dependes totalmente de su marketing.",
        "wrong": [
          "Un reembolso si los controles fallan",
          "Un descuento en la renovación",
          "Actualizaciones gratuitas a nuevas versiones del producto durante el contrato"
        ]
      },
      "1c69e30b-8127-4271-b06a-0c09320bfe58": {
        "q": "¿Qué lección de cadena de suministro enseñó SolarWinds?",
        "a": "Las actualizaciones de proveedores confiables pueden llevar malware a miles a la vez",
        "x": "Examina canalizaciones de construcción, exige SBOM y segmenta el acceso de proveedores.",
        "wrong": [
          "Las actualizaciones de proveedores siempre son seguras de instalar de inmediato al publicarse",
          "Los proveedores confiables no cometen errores",
          "Aislar físicamente cada sistema que recibe actualizaciones, en el marco de la operación diaria, en este diseño"
        ]
      },
      "d6fc404c-b569-46c4-b651-4c64fe3e3afa": {
        "q": "SLA: ¿qué tres cosas debe definir?",
        "a": "Niveles de servicio, cómo se miden y remedios/créditos por incumplimientos",
        "x": "Sin remedios es un deseo, no un acuerdo.",
        "wrong": [
          "Solo precios",
          "Las directrices de marca y reglas de uso del logo del proveedor",
          "Calendarios de reuniones"
        ]
      },
      "4d732312-b229-47f6-86c9-ef2d9e29e2e7": {
        "q": "¿SLA frente a SLO frente a SLI?",
        "a": "SLA: promesa contractual; SLO: objetivo interno; SLI: la métrica medida",
        "x": "Los SLI alimentan los SLO; las violaciones de SLO desencadenan consecuencias SLA.",
        "wrong": [
          "SLI: la promesa contractual; SLA: la métrica medida",
          "Solo existen SLA en la práctica",
          "Los SLO son la promesa contractual"
        ]
      },
      "30169aca-806e-42c7-941c-3ec713fdb164": {
        "q": "¿Qué es el riesgo de cuarta parte?",
        "a": "Riesgo de los proveedores de tus proveedores, a quienes nunca examinaste",
        "x": "Mapea cadenas de suministro críticas al menos una capa más profunda.",
        "wrong": [
          "Riesgo de una cuarta capa de cortafuegos que nadie gestiona",
          "No existe tal riesgo",
          "Riesgo solo de proveedores directos"
        ]
      },
      "e4d407bd-26e1-448f-a841-572348366efd": {
        "q": "Baja de un proveedor: ¿qué debe ocurrir?",
        "a": "Revocar acceso, recuperar datos, confirmar eliminación y cerrar cuentas",
        "x": "Las cuentas VPN huérfanas de proveedores son una vía clásica de brecha.",
        "wrong": [
          "Dejar que el proveedor conserve copias de los datos",
          "Enviar una carta de cierre confirmando la fecha final",
          "Mantener su acceso abierto por si el proveedor se necesita otra vez"
        ]
      },
      "00f936af-b80f-41c3-8410-62000d3f33db": {
        "q": "¿Por qué incluir requisitos de seguridad en adquisiciones, no tras firmar?",
        "a": "La palanca desaparece tras firmar el contrato",
        "x": "Incorpora cifrado, derechos de auditoría, aviso de brecha y devolución de datos desde el principio.",
        "wrong": [
          "Los requisitos de seguridad cuestan menos de negociar una vez firmado el contrato",
          "Los proveedores prefieren exigencias de seguridad tardías",
          "Las cláusulas de seguridad solo retrasan la firma"
        ]
      }
    }
  },
  "secplus-soc-scenarios": {
    "title": "Operaciones de seguridad: escenarios SOC",
    "summary": "Clasificación SIEM/SOAR, análisis de registros y decisiones sobre alertas como escenarios tipo examen. (Dominio 4.0)",
    "cards": {
      "e89233b9-f7c4-4889-bdda-64d169ff41bb": {
        "q": "Son las 11:47 p. m. de un viernes. Tu SIEM dispara una alerta crítica: la cuenta backup_svc acaba de autenticarse interactivamente en un controlador de dominio desde una estación en la VLAN de contabilidad, luego ejecutó whoami y net user. Esa cuenta normalmente solo se autentica desde el servidor de copias a las 2 a. m. Eres el único analista de turno. ¿Cuál es la primera acción más defendible?",
        "a": "Desactivar la cuenta y aislar la estación de la red",
        "x": "Una fuente de autenticación anómala más comandos de reconocimiento es un patrón de movimiento lateral; la contención viene antes que la investigación porque cada minuto de acceso es pérdida de datos.",
        "wrong": [
          "Escribir al equipo de copias para preguntar si están haciendo una prueba fuera de horario",
          "Esperar una segunda alerta para confirmar el patrón, en este contexto",
          "Reiniciar la estación para limpiar cualquier malware"
        ]
      },
      "175eded5-c28c-4f36-afe3-d722bc3b080b": {
        "q": "La alerta principal de tu SOC se dispara 2.400 veces al día: «posible movimiento lateral» en el puerto 445 entre equipos y el servidor de impresión. En seis meses ha producido un verdadero positivo. Los analistas han empezado a cerrarla en masa sin leerla. ¿Cuál es el cambio de ajuste más defendible?",
        "a": "Restringir la regla a fuentes que no sean servidores y exigir un inicio de sesión admin",
        "x": "La solución para alertas ruidosas es precisión, no silencio: estrecha el alcance de la regla para que se dispare en condiciones genuinamente sospechosas en vez de desactivarla o dejar ahogándose a los analistas.",
        "wrong": [
          "Eliminar la regla por completo para detener el ruido",
          "Bajar su gravedad a informativa y seguir cerrándola en masa en períodos tranquilos",
          "Enrutarla a un buzón compartido para revisión semanal"
        ]
      },
      "c4b60347-b127-4398-8988-3f57bc3ee79e": {
        "q": "Un empleado de finanzas informa un correo sospechoso con una factura adjunta a las 9:05 a. m. A las 9:20 a. m., tres empleados más informan el mismo correo, y la puerta de correo muestra 60 copias entregadas. El hash del adjunto es desconocido. ¿Qué debería hacer primero el playbook SOAR?",
        "a": "Detonar el adjunto en el entorno aislado mientras busca el mensaje en todos los buzones y lo retiene para cuarentena",
        "x": "La clasificación escala conteniendo primero el radio de impacto: encuentra cada copia, analiza la carga útil y luego retírala: un analista no puede correr tras 60 bandejas a mano.",
        "wrong": [
          "Eliminar la copia informada y recordar al empleado que tenga cuidado",
          "Bloquear el dominio del remitente y cerrar el incidente",
          "Reenviar el adjunto al equipo de seguridad para opiniones"
        ]
      },
      "28f86d7d-4fab-44af-aa07-761677763c77": {
        "q": "El lunes por la mañana tu SIEM muestra que el EPS cayó 40 % durante la noche para la fuente del cortafuegos. Ninguna alerta se disparó sobre la fuente misma. El gerente del SOC pregunta si se perdió algo. ¿Cuál es la primera comprobación más defendible?",
        "a": "Verificar el colector/reenviador del lado del cortafuegos y buscar un hueco de ingestión en registros en bruto",
        "x": "Una caída silenciosa de ingestión es un fallo de visibilidad, no normalidad tranquila: el SIEM no puede alertar sobre registros que nunca recibió.",
        "wrong": [
          "Suponer que el fin de semana fue simplemente tranquilo",
          "Reiniciar el SIEM y ver si la fuente se recupera",
          "Aumentar la licencia EPS"
        ]
      },
      "bf7f25db-6032-4ecf-8ef9-909b3a17c6e2": {
        "q": "Dos alertas se disparan para el mismo usuario en una hora: un inicio VPN fallido desde un país nuevo, luego un inicio exitoso desde ese país seguido de una descarga grande de SharePoint. Individualmente cada alerta tiene alta tasa de falsos positivos. ¿Cuál es la acción más defendible?",
        "a": "Tratarlo como una cuenta probablemente comprometida y contenerla",
        "x": "La correlación es todo el sentido del SIEM: señales individualmente ruidosas se componen en un indicador fuerte. Actúa sobre el patrón, no la alerta sola.",
        "wrong": [
          "Cerrar ambas alertas, ya que el inicio tuvo éxito, tal como se indica aquí",
          "Escribir al usuario para preguntar si está viajando, en este escenario",
          "Desactivar el acceso VPN para todos hasta que el usuario responda confirmando el viaje"
        ]
      },
      "d44ef4bf-9594-4e28-b3ec-25d72fa45e51": {
        "q": "Legal pide registros de cortafuegos de hace 14 meses para una demanda. Tu política de retención guarda registros calientes 90 días, tibios 12 meses y archivos fríos 7 años. El líder del SOC dice que las cintas de archivo están «en algún lugar». ¿Cuál es la respuesta operacional correcta?",
        "a": "Restaurar el archivo frío de ese período, documentar la cadena de custodia y entregar a legal los registros verificados",
        "x": "Los niveles de retención existen precisamente para esto: el almacenamiento frío es el archivo de cumplimiento. «En algún lugar» significa que el proceso de recuperación nunca se probó: arréglalo después de esta solicitud.",
        "wrong": [
          "Decir a legal que los registros se fueron tras 90 días",
          "Enviar los registros tibios de los últimos 12 meses y decir a legal que los dos meses extra nunca se recogieron",
          "Pedir a legal que estreche la solicitud a 90 días"
        ]
      },
      "2ddab55d-8e52-4681-a9db-1812a74ac132": {
        "q": "NetFlow muestra una estación abriendo una conexión HTTPS a la misma IP externa cada 60 segundos, ±2 segundos, transfiriendo unos 4 KB cada vez, durante seis horas. La IP no tiene nombre de dominio ni entrada de inteligencia de amenazas. El usuario insiste en que «solo estaba navegando». ¿Cuál es la conclusión más defendible?",
        "a": "Tratarlo como probable balizado C2: aislar el host y capturar memoria antes de remediar",
        "x": "Intervalos regulares como máquina con cargas diminutas y consistentes son la firma del balizado; la ausencia en fuentes de inteligencia no prueba nada sobre un C2 fresco o privado.",
        "wrong": [
          "Aceptar la explicación del usuario de que navegaba y cerrar el ticket",
          "Bloquear la IP y cerrar el caso",
          "Esperar a que el agente del equipo lo ponga en cuarentena"
        ]
      },
      "87e957bf-afbc-41ee-8e08-5d3361987b7a": {
        "q": "Estás cazando amenazas en una flota de 2.000 equipos. Tu hipótesis: un atacante usa tareas programadas para persistencia. ¿Qué caza es más probable que lo revele?",
        "a": "Contar en pila eventos de creación de tareas programadas e investigar los atípicos raros",
        "x": "La caza funciona por anomalía, no por volumen: las tareas programadas legítimas se repiten miles de veces, así que los atípicos raros son donde se esconden los atacantes.",
        "wrong": [
          "Leer manualmente cada tarea programada en cada equipo",
          "Contar el total de tareas programadas de la flota y compararlo con el mes pasado",
          "Buscar la palabra malware en nombres de tareas"
        ]
      },
      "0a9adb7c-0e2f-4b82-af9d-0ce4e1b35a3e": {
        "q": "Los registros de tu proveedor de identidad muestran que un usuario recibió 47 solicitudes push MFA en 20 minutos a las 3 a. m., luego aprobó una. Diez minutos después la cuenta accedió a la base de datos de clientes que nunca toca normalmente. ¿Cuál es la primera acción más defendible?",
        "a": "Desactivar la cuenta, revocar sus sesiones y exigir reinscripción MFA resistente al phishing",
        "x": "47 solicitudes y luego una aprobación es bombardeo push, y el acceso anómalo a la base confirma el compromiso de sesión. La sesión debe morir, y SMS/push solos no deben ser la vía de reingreso.",
        "wrong": [
          "Preguntar al usuario si aprobó la solicitud",
          "Bloquear la base de datos para el departamento del usuario, en un entorno de producción típico, en muchos casos",
          "Restablecer la contraseña del usuario pero dejar sesiones existentes activas para que siga trabajando"
        ]
      },
      "15e1433a-b0f9-4299-abf5-7638ba83b5eb": {
        "q": "DLP marca a un ingeniero subiendo 12 GB de código fuente a una nube personal durante tres noches. RR. HH. confirma que el ingeniero renunció la semana pasada y su último día es el viernes. No hay malware involucrado. ¿Cuál es la respuesta más defendible?",
        "a": "Escalar de inmediato a la dirección y legal como presunto robo interno de datos, preservando los registros DLP",
        "x": "Empleados salientes exfiltrando datos es el patrón interno clásico; es primero un asunto de personal y legal, técnico después. Preserva evidencia antes de confrontar a nadie.",
        "wrong": [
          "Bloquear la nube y enviar una advertencia al ingeniero",
          "Suponer que es una copia personal y cerrar la alerta",
          "Borrar de inmediato el portátil del ingeniero"
        ]
      },
      "086777e0-634b-4a65-b173-70d331708f27": {
        "q": "La cuenta de un contratista inicia sesión desde Chicago a la 1:00 p. m. y desde Singapur a la 1:40 p. m. El gerente del contratista dice que «viaja mucho». ¿Cuál es la acción más defendible?",
        "a": "Desactivar la cuenta y revocar sesiones pendiente de verificación",
        "x": "El viaje imposible es física, no política: ninguna garantía de un gerente anula una cuenta en dos lugares a la vez. Verifica tras la contención, nunca antes.",
        "wrong": [
          "Aceptar la explicación del gerente y poner al contratista en lista de permitidos",
          "Pedir al contratista que confirme por correo, en operación rutinaria",
          "Elevar el umbral de alerta para contratistas"
        ]
      },
      "da3fb8e2-6af2-4fb2-9230-38a90eff725f": {
        "q": "Tu equipo de tres analistas maneja 400 informes de phishing al mes a mano. El CISO aprobó un proyecto de automatización SOAR este trimestre. ¿Qué debería automatizar primero?",
        "a": "Extracción de URL y adjuntos, detonación en entorno aislado, búsqueda en buzones y bloqueo de IoC para phishing informado, en esta configuración",
        "x": "Automatiza primero el flujo de mayor volumen y menor juicio: la clasificación de phishing es repetitiva, urgente y probada. El mando de incidentes sigue humano.",
        "wrong": [
          "Cierre automático de informes de phishing al llegar, con un correo resumen semanal al CISO de lo cerrado",
          "Desactivar automáticamente a usuarios que hacen clic en enlaces",
          "Un chatbot que recuerda a los usuarios no hacer clic"
        ]
      },
      "6e2740a3-b7c7-4290-b454-12e6596621ab": {
        "q": "Durante una revisión de incidente descubres que el nuevo sistema de RR. HH. en la nube no envía registros al SIEM. Guarda números de seguridad social y datos bancarios de 4.000 empleados. ¿Cuál es la acción inmediata más defendible?",
        "a": "Activar ahora el reenvío de registros del sistema de RR. HH. y añadir una detección de exportaciones masivas anómalas",
        "x": "Un sistema con datos joya de la corona y cero visibilidad SIEM es un punto ciego, no un elemento atrasado: la cobertura viene antes del análisis perfecto.",
        "wrong": [
          "Añadir el sistema de RR. HH. al plan de incorporación SIEM del próximo año, con las demás apps SaaS",
          "Confiar en el registro propio del proveedor",
          "Bloquear el sistema de RR. HH. de Internet"
        ]
      },
      "69407531-0dc0-4593-a88d-de6ad807d50e": {
        "q": "El análisis cronológico forense muestra que el reloj de una estación estaba 47 minutos detrás del controlador de dominio durante la ventana del incidente. El SIEM correlacionó sus eventos con registros del cortafuegos por marca de tiempo. ¿Cuál es el impacto en tu investigación?",
        "a": "El orden de eventos entre fuentes no es confiable hasta corregir el desfase",
        "x": "La correlación supone relojes sincronizados; un desfase de 47 minutos puede invertir causa y efecto. NTP es un control de seguridad, no solo higiene.",
        "wrong": [
          "Ninguno; las marcas de tiempo están suficientemente cerca, tal como se describe aquí",
          "Descartar por completo los registros de la estación",
          "Desplazar cada marca del cortafuegos 47 minutos y tratar la correlación como correcta"
        ]
      },
      "4417807d-ff07-48e7-a855-c482360e1de2": {
        "q": "Un analista de nivel 1 ve extensiones de archivo tipo ransomware apareciendo en un recurso compartido, más copias sombra desactivadas en dos hosts. El manual dice «escalar ransomware sospechado». El analista duda, sin querer «gritar lobo» un viernes por la noche. ¿Qué deberían dictar la cultura y el proceso del SOC?",
        "a": "Escalar de inmediato: el ransomware sospechado siempre alcanza la barra de escalación, y nadie es castigado por una escalación de buena fe",
        "x": "Los criterios de escalación deben ser explícitos y sin culpa: el costo de una llamada de ransomware retrasada eclipsa el de una falsa alarma. La duda es un fallo de proceso.",
        "wrong": [
          "Esperar hasta el lunes para que el personal senior lo revise",
          "Restaurar en silencio los archivos sin decirle a nadie",
          "Ejecutar primero un escaneo antivirus y escalar solo si encuentra algo"
        ]
      },
      "61f95335-9eb7-48db-ac5f-6e6229b944f7": {
        "q": "El CISO pide «un informe sobre tendencias de phishing este trimestre» y el gerente del SOC pide «un panel de campañas de phishing actuales». ¿Cuál es la distinción correcta en lo que entregas?",
        "a": "El CISO recibe un informe puntual con tendencias; el gerente del SOC recibe un panel en vivo",
        "x": "Los informes responden «qué pasó y qué deberíamos hacer»; los paneles responden «qué está pasando ahora». Confundirlos da a los ejecutivos una pantalla parpadeante y a los analistas un PDF obsoleto.",
        "wrong": [
          "Enviar a ambos el mismo enlace de panel",
          "Enviar a ambos el mismo PDF trimestral",
          "El CISO recibe un panel en vivo; el gerente del SOC recibe el informe trimestral de tendencias"
        ]
      },
      "dbb2c4f2-d1da-46d8-b5e8-d41a1a89c892": {
        "q": "Una alerta se dispara en un hash sin resultados de reputación. El siguiente paso del analista es enriquecimiento antes de escalar. ¿Qué enriquecimiento es más valioso?",
        "a": "Detonar el archivo en un entorno aislado y extraer proceso padre, línea de comandos y conexiones de red del EDR",
        "x": "Los hashes desconocidos se deciden por comportamiento, no reputación: lo que el archivo hizo en el equipo supera lo que ninguna base sabe de él.",
        "wrong": [
          "Buscar el nombre de archivo en línea y confiar en el primer resultado",
          "Enviar el archivo por correo al equipo para opiniones",
          "Comprobar si el tamaño del archivo es inusualmente grande"
        ]
      },
      "c9fc58c9-cbdc-481f-a770-0dcaf8e33882": {
        "q": "Tus registros DNS muestran un host interno generando 40.000 consultas por hora a subdominios de aspecto aleatorio de un solo dominio, cada uno de más de 60 caracteres de texto de alta entropía. Los registros del proxy web no muestran nada inusual. ¿Cuál es la conclusión y acción más defendibles?",
        "a": "Probable túnel DNS para exfiltración o C2: bloquear el dominio e investigar el host",
        "x": "DNS de alto volumen y alta entropía a un dominio sin tráfico web correspondiente es la firma del túnel; el bloqueo en la capa DNS lo detiene para cada protocolo.",
        "wrong": [
          "Una aplicación mal configurada reintentando consultas; ignorarlo salvo quejas de usuarios",
          "Bloquear el puerto 80 en el host",
          "Esperar a que el EDR detecte algo"
        ]
      },
      "c902aba9-80a6-4b8d-b205-35b5945c81f2": {
        "q": "Tu líder de SOC quiere probar que las nuevas reglas EDR funcionan. Propone seguir el volumen total de alertas. ¿Qué métrica debería seguir en su lugar y por qué?",
        "a": "Tasa de verdaderos positivos y tiempo medio de detección/respuesta",
        "x": "El volumen de alertas mide ruido, no seguridad: una regla que se dispara 10.000 veces con 3 verdaderos positivos es peor que una que se dispara 10 veces con 9. Mide resultados.",
        "wrong": [
          "El volumen total de alertas",
          "El número de paneles construidos",
          "Cuán rápido cierran tickets los analistas tras cada nueva regla"
        ]
      },
      "eac09f82-d3c9-405a-b3b7-8b7a7a04c52e": {
        "q": "Tras una actualización de firmware del cortafuegos, el SIEM deja de analizar sus registros: los eventos llegan pero los campos están vacíos, y el panel de «principales puertos bloqueados» queda en blanco. Ninguna alerta se dispara. ¿Cuál es la respuesta más defendible?",
        "a": "Tratarlo como una caída de detección: arreglar el analizador y reprocesar los registros en bruto, en un entorno de producción típico",
        "x": "Registros sin analizar son registros invisibles: paneles y reglas construidos sobre campos quedan ciegos en silencio. La retención en bruto hace recuperable la caída.",
        "wrong": [
          "Esperar a que el proveedor lo arregle en la próxima versión",
          "Reescribir el analizador desde cero antes de comprobar qué cambió en el formato de registro",
          "Nada se pierde, porque el cortafuegos sigue bloqueando"
        ]
      },
      "e17ef1f6-1be6-4241-a28c-e7b211358d78": {
        "q": "Llegan dos tickets: (1) un CVE crítico en la página de inicio protegida por WAF del sitio público, sin exploit observado; (2) una alerta de gravedad media de preparación de datos (archivos grandes) en el servidor de archivos de finanzas por una cuenta de servicio. ¿Cuál es la mayor prioridad operacional y por qué?",
        "a": "La alerta de preparación de datos: comportamiento adversario observado en datos joya de la corona supera a un CVE sin explotar, incluso crítico",
        "x": "La clasificación de gravedad debe pesar la actividad maliciosa observada sobre la gravedad teórica: la preparación es un paso tardío de la cadena de ataque, mientras el CVE es una posibilidad tras un WAF.",
        "wrong": [
          "El CVE crítico en la página de inicio, porque una gravedad crítica siempre supera a una alerta media, sea lo que sea observado",
          "Ambos son iguales; trabájalos en orden de llegada",
          "El sitio web, porque enfrenta a clientes"
        ]
      },
      "0b9c0c84-f74a-4ad1-a3e6-762c031df9ce": {
        "q": "Son las 6 p. m. y entregas una clasificación en vivo al analista nocturno: una cuna de descarga PowerShell sospechosa fue bloqueada en una estación, la usuaria es la asistente ejecutiva del CFO, y el EDR no muestra más actividad. ¿Cuál es el relevo más defendible?",
        "a": "Un relevo escrito con cronología, IoC, lo bloqueado, lo que AÚN NO se comprobó y próximos pasos explícitos",
        "x": "Los relevos de turno son donde mueren las investigaciones: supuestos no dichos se convierten en seguimientos perdidos. Documenta las preguntas abiertas, no solo las cerradas.",
        "wrong": [
          "Decirle que el EDR se encargó",
          "Un resumen verbal rápido de que la descarga fue bloqueada, con promesa de enviar los IoC por la mañana",
          "Escribir al CFO sobre el incidente"
        ]
      },
      "b37b0b5c-57ae-4f78-bb52-4a0bd7ea76fe": {
        "q": "Tu equipo se suscribe a tres fuentes comerciales de inteligencia de amenazas. Los analistas se quejan de que las fuentes producen miles de IoC diarios y nadie los usa. ¿Cuál es la solución más defendible?",
        "a": "Definir primero requisitos de detección, luego filtrar y caducar IoC de las fuentes contra ellos",
        "x": "La inteligencia sin requisitos es ruido: las fuentes deben filtrarse a lo que tu pila puede accionar, y los IoC deben caducar o se vuelven listas de bloqueo obsoletas que rompen el negocio.",
        "wrong": [
          "Comprar una cuarta fuente para mejor cobertura",
          "Bloquear de inmediato cada IoC de cada fuente",
          "Cancelar las fuentes y confiar en blogs de proveedores y alertas de búsqueda web para nuevas amenazas"
        ]
      },
      "06767b06-3cfb-4781-897f-aea66e5ed8b1": {
        "q": "El EDR marca una estación: un binario firmado cargó lateralmente una DLL maliciosa, luego abrió una conexión saliente. El usuario está en medio de una presentación a un cliente en esa máquina. ¿Cuál es la acción más defendible?",
        "a": "Aislar el host de la red de inmediato y mover la presentación",
        "x": "Carga lateral de DLL más C2 es una intrusión activa, no una alerta sospechosa; el aislamiento de red preserva el host para forense mientras detiene la hemorragia. La presentación puede moverse.",
        "wrong": [
          "Dejar terminar la presentación, luego investigar, por este medio",
          "Matar el proceso malicioso pero dejar la red activa para que la presentación continúe",
          "Pedir al usuario que ejecute antivirus cuando le convenga, sobre esta base"
        ]
      },
      "394077b9-2588-4806-b5b0-031316fada70": {
        "q": "Un informe de inteligencia de amenazas dice que un afiliado de ransomware abusa suscripciones de eventos WMI para persistencia en redes de manufactura. Operas una planta con 300 hosts Windows. ¿Cuál es la caza más defendible?",
        "a": "Consultar todos los hosts por consumidores, filtros y enlaces de eventos WMI, comparar contra una línea base conocida buena e investigar desviaciones",
        "x": "La caza parte de una hipótesis y una línea base: enumera el mecanismo en todas partes, y los atípicos —no el volumen— revelan al atacante.",
        "wrong": [
          "Desactivar WMI en los 300 hosts de inmediato por directiva de grupo, luego esperar a ver si la actividad del afiliado se detiene",
          "Buscar la palabra ransomware en registros de eventos",
          "Reinstalar cada host antes de cazar"
        ]
      }
    }
  },
  "secplus-hardening-vuln": {
    "cards": {
      "018dc9b8-cd68-49c3-be77-84710ce5a580": {
        "a": "Reaplicar la línea base con gestión de configuración, exigir tickets para desvíos y alertar sobre la deriva",
        "q": "Una auditoría trimestral encuentra 40 de 200 servidores desviados del benchmark CIS: sobre todo registro de auditoría desactivado y cuentas admin locales extra. El equipo de servidores dice que fue «necesario para diagnosticar». ¿Qué corrección sistémica es más defendible?",
        "wrong": [
          "Actualizar la línea base para reflejar el estado actual de los servidores, de modo que los cambios de diagnóstico se vuelvan el estándar aprobado del próximo trimestre",
          "Corregir los 40 servidores a mano esta semana y repetir la auditoría el próximo trimestre, en este flujo de trabajo",
          "Dar al equipo de servidores excepciones permanentes para diagnosticar"
        ],
        "x": "La deriva es enemiga del hardening: línea base impuesta como código y excepciones monitoreadas convierten el «necesario para diagnosticar» en estado rastreado, temporal y aprobado."
      },
      "1dbabd01-c03d-4c96-a7bb-81cf0aecb6db": {
        "a": "Reconstruir la imagen dorada cada mes en un pipeline que la parchee y escanee antes de publicarla",
        "q": "Tu equipo despliega 50 VM nuevas al mes desde una imagen dorada construida en 2021. Cada VM nueva llega con los mismos 40 parches faltantes. ¿Corrección más defendible?",
        "wrong": [
          "Parchear cada VM tras el despliegue como paso de la lista de construcción, y auditar una muestra de VM nuevas cada mes sin excepción",
          "Conservar la imagen 2021 por consistencia, parchearla una vez al año, de acuerdo con la práctica habitual, para esta red",
          "Desplegar menos VM hasta reconstruir la imagen"
        ],
        "x": "Cada construcción manual multiplica la misma deuda: un pipeline de imágenes hace lo seguro el defecto, en vez de un simulacro mensual."
      },
      "2e844563-8fda-4d57-8685-dee244aa9eeb": {
        "a": "Parche de emergencia fuera de ciclo para Exchange hoy; el resto por cambio normal",
        "q": "Es martes. Tu escáner marca: (1) un RCE crítico en un servidor Exchange expuesto a Internet, con exploit público, (2) un RCE crítico en un servidor interno de RR. HH., sin exploit conocido, (3) una falla de severidad alta en 200 laptops de desarrolladores. El comité de cambios se reúne el viernes y odia las urgencias. ¿Qué defiendes?",
        "wrong": [
          "Esperar al comité del viernes y presentar los tres hallazgos juntos, con un plan detallado y presupuestado para cada uno de ellos",
          "Parchear primero las 200 laptops, la población expuesta más grande, y plantear los servidores el viernes",
          "Parchear primero el servidor de RR. HH., porque sus datos son los más sensibles, brevemente"
        ],
        "x": "La exposición más la explotabilidad activa superan al calendario: un RCE expuesto a Internet y explotado públicamente no puede esperar al comité. El proceso sirve al riesgo, no al revés."
      },
      "32d6fbd0-5b52-46ee-83c8-e28d8db2f1a8": {
        "a": "Los activos desconocidos quedan sin parche: descubrimiento continuo reconciliado con la CMDB y escaneo de lo que encuentre",
        "q": "Una prueba de penetración halla un servidor Jenkins olvidado, expuesto a Internet, con credenciales por defecto — nunca estuvo en la CMDB. El CISO pregunta cómo pasa esto. ¿Qué respuesta y corrección son más defendibles?",
        "wrong": [
          "Sancionar a quien construyó el servidor Jenkins y exigir aprobación escrita del CISO antes de crear cualquier servidor nuevo, sea cual sea su propósito",
          "Escanear más seguido los rangos CMDB existentes, mismos ajustes",
          "Tratarlo como error aislado y retirar el servidor"
        ],
        "x": "Los escaneos solo ven lo que se les apunta; la CMDB vale lo que valen sus entradas. El descubrimiento debe ser continuo y reconciliado, nunca supuesto."
      },
      "4a2c8292-2d6d-408d-b6f4-91ef338c734f": {
        "a": "Corregir la exposición de credenciales de inmediato como cambio de emergencia; programar el resto por riesgo, con dueños",
        "q": "Un reporte de prueba de penetración lista 15 hallazgos. La gerencia quiere todo corregido el viernes. El primero: «credenciales admin de dominio en un script de soporte». ¿Priorización más defendible?",
        "wrong": [
          "Corregir los 15 para el viernes, saltando las pruebas habituales y desplegando directo a producción en cuanto cada parche esté listo",
          "Cuestionar la exactitud del reporte antes de corregir nada",
          "Aceptar los 15 como riesgos conocidos hasta la próxima prueba"
        ],
        "x": "Credenciales admin de dominio en texto plano son invitación permanente, no tarea del viernes: separa la emergencia del plan y da dueño a cada hallazgo."
      },
      "514adc91-f0c2-4562-8ae6-92f577ab8d0b": {
        "a": "Comprar soporte extendido si existe, aislar el segmento ERP, endurecer el monitoreo y financiar la actualización como proyecto rastreado",
        "q": "Tu ERP corre en un sistema operativo que llega a fin de vida en 60 días. La ruta de actualización soportada cuesta 180 k$ y seis meses. ¿Plan más defendible?",
        "wrong": [
          "Seguir con el ERP sin cambios tras el fin de vida hasta aprobar el presupuesto de actualización, y revisar el plan el próximo año fiscal completo",
          "Migrar el ERP a un sistema nuevo en un fin de semana sin el proveedor",
          "Desconectar el ERP de la red permanentemente"
        ],
        "x": "Fin de vida sin plan es elegir ser comprometido: puente con soporte del proveedor y segmentación mientras la migración real recibe presupuesto y fecha."
      },
      "75fccd04-319f-4b66-9ceb-b3d50b153777": {
        "a": "Revocar las sesiones de correo del dispositivo y borrar datos corporativos con el borrado remoto de la plataforma de correo",
        "q": "Ventas usa teléfonos personales para correo bajo BYOD, sin MDM. Roban un teléfono con el buzón del CEO. ¿Acción inmediata más defendible, y qué debió existir?",
        "wrong": [
          "Cambiar la contraseña del CEO y esperar a ver si el teléfono se usa, vigilando los inicios de sesión entrantes durante algunos días seguidos",
          "Prohibir teléfonos personales desde mañana y dar equipos de empresa",
          "Reportar el robo a la policía y esperar la recuperación"
        ],
        "x": "Sin MDM, tu plano de control es la capa de identidad: mata sesiones y borra el contenedor corporativo. BYOD sin contenedorización es solo esperanza."
      },
      "7b38637f-ba61-47a5-895f-a4d8777206f5": {
        "a": "Reconstruir la imagen base ahora, priorizar servicios expuestos a Internet, resto en plan de sprint rastreado con riesgo formalmente aceptado mientras tanto",
        "q": "Un escaneo de tu registro de contenedores halla CVE críticos en la imagen base de 40 microservicios. Reconstruir todo tomará dos sprints. ¿Plan más defendible?",
        "wrong": [
          "Reconstruir y redesplegar los 40 servicios esta noche sin las pruebas habituales, porque un CVE crítico en imagen compartida justifica saltárselas, según el procedimiento estándar aplicado en este tipo de situación común",
          "Ignorarlo: los contenedores viven poco y se reemplazan seguido",
          "Suprimir los hallazgos hasta la próxima reconstrucción planeada"
        ],
        "x": "Las imágenes base compartidas son puntos únicos de falla: corrige la fuente, secuencia por exposición y haz explícito y con dueño el riesgo residual — no silencioso."
      },
      "7dd0afc5-da03-4021-ba71-3a9db43ffdbd": {
        "a": "Escalar para remediación inmediata o aceptación formal del riesgo al nivel de autoridad correcto",
        "q": "Una excepción para una base de datos sin parche, aprobada «temporalmente» hace 18 meses, se renovó dos veces sin revisión. Contiene datos personales de clientes y el control compensatorio (una regla WAF) se retiró el año pasado. ¿Qué acción es más defendible?",
        "wrong": [
          "Renovar la excepción otro año, porque la base no ha sido comprometida y su dueño conoce el riesgo que se viene asumiendo desde el inicio",
          "Que el dueño acepte el riesgo verbalmente y anotarlo en el ticket",
          "Marcar el hallazgo como aceptado en el escáner para que desaparezca de los reportes, en el marco de la operación diaria"
        ],
        "x": "Las excepciones son aceptaciones de riesgo limitadas en el tiempo, no indultos permanentes: cuando el control compensatorio muere o vencen las revisiones, la excepción muere con ellos."
      },
      "7f4d797b-73f1-4f07-aa05-7493eed1982a": {
        "a": "Aislarlo en una VLAN dedicada, firewall estricto solo para el historiador, monitoreo reforzado",
        "q": "Una línea de manufactura corre Windows XP que controla una prensa de 2 M$. El proveedor desapareció; no existe parche. El sistema debe seguir conectado al historiador de planta. ¿Qué control compensatorio es más defendible?",
        "wrong": [
          "Permitir la vieja herramienta de acceso remoto del proveedor desaparecido a través del firewall para mantener soporte posible, registrando cada sesión abierta",
          "Reemplazar la prensa de inmediato, cueste lo que cueste, porque XP no se puede asegurar, en un entorno típico",
          "Aceptar el riesgo informalmente, la prensa lleva años sin incidentes"
        ],
        "x": "Cuando parchear es imposible, reduce la exposición al mínimo viable: segmentación, tráfico en lista blanca y vigilancia, documentados como excepción de riesgo con revisión."
      },
      "8554f2fe-abe7-4506-83bf-b4c99bfe87e7": {
        "a": "Aislarlos de inmediato, verificar que no haya dependencias de producción, luego darlos de baja y retirarlos del dominio",
        "q": "Una auditoría halla 30 servidores dados de baja aún encendidos en un rack remoto, sin parche por dos años, aún unidos al dominio. ¿Acción más defendible?",
        "wrong": [
          "Desenchufar los 30 de inmediato y retirarlos del rack hoy mismo, y luego preguntar a los dueños de aplicaciones si algo dejó de funcionar",
          "Dejarlos corriendo por si un equipo los necesita",
          "Parchearlos y guardarlos como repuestos"
        ],
        "x": "Los servidores zombi son infraestructura de atacante en espera: encendidos, sin parche y unidos al dominio, la peor combinación. Verifica dependencias antes de desenchufar."
      },
      "afcd11bf-fdc1-45b6-8fdb-31820555ecba": {
        "a": "Moverlos a una VLAN IoT aislada sin Internet, cambiar las credenciales cambiables y monitorear el segmento",
        "q": "Instalaciones puso 60 termostatos inteligentes en la red corporativa, contraseñas admin por defecto, sin mecanismo de actualización. El proveedor quebró. ¿Enfoque más defendible?",
        "wrong": [
          "Dejarlos en la red corporativa, cambiar las contraseñas cambiables e inscribir los termostatos en la próxima auditoría anual de seguridad de la empresa",
          "Reemplazar los 60 de inmediato por una marca soportada antes que nada, en la mayoría de los despliegues reales, en este modelo",
          "Moverlos al Wi-Fi de invitados, separado de la LAN corporativa"
        ],
        "x": "El IoT sin parche recibe el mismo trato que el legacy: segmentar, restringir y vigilar. Credenciales por defecto en red plana son una invitación."
      },
      "b19fcd8f-cceb-4a99-94a6-be9d6ea472ee": {
        "a": "Imponer bloqueo de acceso público por defecto en toda la organización y un control CI que falle builds que creen almacenamiento público",
        "q": "Un desarrollador despliega almacenamiento cloud para un sitio de marketing y deja el bucket público: 50.000 registros de clientes expuestos. Tercera vez este año. ¿Corrección sistémica más defendible?",
        "wrong": [
          "Enviar al desarrollador y a todo su equipo a capacitación de seguridad cloud sobre permisos de almacenamiento, y añadir un aviso en la consola",
          "Revisar manualmente cada bucket nuevo antes de publicarlo",
          "Aceptar buckets públicos ocasionales, costo de ir rápido"
        ],
        "x": "Las malas configuraciones repetidas son fallo de guardarraíles, no de capacitación: haz imposible el estado inseguro por defecto y atrápalo antes del despliegue."
      },
      "c1379640-4b70-4197-beca-485d2e5a24b6": {
        "a": "Reportar tiempo medio de remediación de KEV/críticos expuestos, envejecimiento de excepciones y hallazgos repetidos — resultados",
        "q": "El consejo pregunta «¿estamos más seguros?» Tu programa reporta «10.000 hallazgos cerrados este trimestre». ¿Respuesta más defendible?",
        "wrong": [
          "Reportar los 10.000 hallazgos cerrados con un gráfico comparativo trimestre a trimestre, mostrando los tickets cerrados por cada equipo involucrado",
          "Mostrar al consejo el panel del escáner en vivo",
          "Responder que sí y ofrecer una sesión detallada después"
        ],
        "x": "Los conteos de tickets cerrados premian hallazgos fáciles: el consejo debe saber qué tan rápido mueren los peligrosos y si vuelven."
      },
      "ccfe7ca1-4313-4f9d-95a2-9c51b74964a1": {
        "a": "Parchear de inmediato, aceptar la ruptura del cliente legacy y comunicar la alternativa",
        "q": "Sale un parche crítico zero-day para tus concentradores VPN. El proveedor advierte problemas conocidos con un cliente legacy de ventas. Hay explotación activa. ¿Decisión más defendible?",
        "wrong": [
          "Esperar la próxima versión del proveedor que corrija el cliente legacy, monitoreando la VPN muy de cerca mientras tanto y registrando todas las conexiones",
          "Parchear la mitad de los concentradores ahora y el resto al corregirse el cliente, en resumen",
          "Desactivar la VPN hasta un parche sin problemas conocidos"
        ],
        "x": "La matemática del riesgo: la explotación activa segura de tu borde de acceso remoto supera una experiencia degradada para un cliente legacy. Prueba en paralelo, sin demorar."
      },
      "cd385ec2-88a2-498a-903d-0539cb25f5b8": {
        "a": "Aceptación formal del riesgo firmada al nivel de autoridad correcto, controles compensatorios y plan de remediación con fecha",
        "q": "El negocio quiere lanzar un portal de clientes en dos semanas con dos hallazgos de severidad alta sin corregir. ¿Vía más defendible?",
        "wrong": [
          "Lanzar en la fecha prevista y corregir los hallazgos en el próximo sprint, informando al negocio de los riesgos residuales con un simple correo",
          "Bloquear el lanzamiento hasta corregir todo, sea cual sea el impacto",
          "Reclasificar los hallazgos como medios para poder lanzar"
        ],
        "x": "«El negocio acepta el riesgo» solo es real escrito, firmado, limitado en el tiempo y con dueño: la aceptación verbal se evapora en el primer incidente."
      },
      "d7464012-dd00-42f5-908d-2348cb4a830a": {
        "a": "Ponerla bajo gobernanza: revisar su seguridad, asegurar datos e integraciones, luego aprobar o migrar",
        "q": "Finanzas adoptó una app cloud de gastos sin revisión de TI. Contiene datos bancarios de empleados y se integra con nómina por API. ¿Acción inmediata más defendible?",
        "wrong": [
          "Bloquear la app en el firewall de inmediato y decir a finanzas que vuelva al proceso anterior hasta comprar y aprobar un reemplazo adecuado",
          "Borrar los datos de empleados de la app y cancelar la suscripción, en una configuración de producción clásica, en este entorno",
          "Dejar que finanzas la conserve, ya integrada con nómina"
        ],
        "x": "El shadow IT es un fallo de gobernanza, no solo violación de política: los datos ya viven ahí, la prioridad es asegurarlos y evitar el próximo, no castigar."
      },
      "d82b2ca1-ab5b-4875-bf9a-ab88e64c5482": {
        "a": "Limitados en el tiempo por explotabilidad y exposición: KEV expuestos en días, medios internos en meses",
        "q": "Ingeniería ignora los hallazgos del escáner porque «todo es crítico». Propones SLA. ¿Estructura más defendible?",
        "wrong": [
          "Cada hallazgo, sea cual sea su severidad o exposición, corregido en 24 horas desde su detección, con escalación al CTO pasado ese plazo",
          "Sin SLA; ingeniería decide qué corregir y cuándo",
          "Solo los hallazgos que pidan los auditores"
        ],
        "x": "«Todo es crítico» significa que nada lo es: los SLA deben codificar el riesgo para distinguir un RCE expuesto de un medio teórico."
      },
      "d9be531b-fb88-489a-8f6f-b38a39c4f349": {
        "a": "Empujar la actualización con la plataforma de gestión de endpoints, por oleadas desde los de mayor riesgo, cumplimiento rastreado centralmente",
        "q": "Se anuncia una vulnerabilidad crítica en el cliente VPN de 800 trabajadores remotos. La actualización automática del proveedor está rota; manual toma 20 minutos cada una. ¿Enfoque más defendible?",
        "wrong": [
          "Escribir a los 800 trabajadores remotos instrucciones paso a paso con plazo de una semana, y recordar a quienes aún no hayan actualizado su cliente",
          "Esperar a que el proveedor arregle la actualización automática",
          "Bloquear sin aviso de la VPN a todo usuario sin parche"
        ],
        "x": "La escala exige empuje central, no buena voluntad: despliegue por etapas con rastreo de cumplimiento convierte 800 actualizaciones manuales en una operación controlada."
      },
      "e1dcf0a9-c5e2-4b1a-8136-fd966da610ef": {
        "a": "Faltaron plan de reversión probado y despliegue por fases: revertir el parche y redesplegar por anillos",
        "q": "Un parche de seguridad provoca pantalla azul en 10 % de las estaciones. Soporte está desbordado. ¿Qué faltó, y acción inmediata más defendible?",
        "wrong": [
          "Empujar el parche al 90 % restante más rápido para acabar con la interrupción, y que soporte reinstale todo lo que se rompa en el camino",
          "Reinstalar cada máquina afectada desde cero",
          "Dejar de parchear hasta que el proveedor confirme la corrección"
        ],
        "x": "Parchear sin anillos ni reversión es apostar la flota: piloto, anillo, monitoreo — y saber revertir antes de empezar."
      },
      "e8b959b0-24b4-4715-9a95-61e8cfc5cf56": {
        "a": "Las credenciales de escaneo fallan o carecen de privilegios",
        "q": "Un escaneo con credenciales de la flota de servidores casi no devuelve hallazgos, pero un escaneo de red sin agente de la misma flota encuentra cientos de parches faltantes. ¿Causa más probable?",
        "wrong": [
          "Los servidores están totalmente parcheados; el escaneo de red produce falsos positivos en masa porque desconoce el estado real de los parches instalados",
          "Los plug-ins del escáner de red están desactualizados, en la configuración habitual",
          "Los escaneos con credenciales solo reportan parches del sistema operativo, no de aplicaciones"
        ],
        "x": "Un escaneo con credenciales sospechosamente limpio suele significar que nunca se autenticó de verdad; verifica el propio escaneo antes de celebrar."
      },
      "f2cbcb76-7ff2-41bd-b820-19f86f85c6be": {
        "a": "Descubrirlos e inventariarlos, luego segmentarlos fuera de la LAN corporativa",
        "q": "Heredas una red con 200 dispositivos IoT no gestionados (cámaras, impresoras, sensores) en la LAN corporativa plana. No hay inventario. ¿Primer paso más defendible?",
        "wrong": [
          "Cambiar cada contraseña por defecto a mano hoy, empezando por las cámaras, y luego verificar qué dispositivos siguen funcionando correctamente",
          "Desconectar los 200 dispositivos de inmediato, en el marco de la operación diaria, en esta aplicación",
          "Instalar agentes en cada dispositivo"
        ],
        "x": "No puedes endurecer lo que no ves: inventario primero, segmentación después. Las redes planas vuelven cada cámara un punto de pivote."
      },
      "fe2d29eb-246f-41aa-b5fd-4e70c7f6d278": {
        "a": "Restaurar la GPO según política, excepción documentada y con vencimiento para el VIP, alerta ante futuros cambios GPO de seguridad",
        "q": "Una auditoría CIS de estaciones muestra almacenamiento USB activado en todas partes, aunque la política exige desactivarlo. Soporte lo reactivó «para un VIP» hace meses vía GPO. ¿Corrección más defendible?",
        "wrong": [
          "Dejar USB activado para todos, el VIP aún lo necesita, y añadir a la política de uso aceptable una línea pidiendo no copiar datos sensibles",
          "Desactivar USB en el BIOS de cada estación a mano",
          "Sancionar al técnico que cambió la GPO"
        ],
        "x": "Una excepción VIP se volvió en silencio el estándar de la flota: las excepciones deben ser acotadas, con vencimiento y monitoreadas — y las GPO de seguridad, alertadas al cambiar."
      },
      "fe363006-4a91-4abb-8061-c2ed461ba932": {
        "a": "Automatizar copias de configuración en cada cambio en control de versiones y probar restauraciones",
        "q": "Un empuje de firewall mal configurado deja al SOC fuera de la interfaz de gestión. La última copia de configuración tiene seis meses. ¿Lección y corrección más defendibles?",
        "wrong": [
          "Restablecer el firewall de fábrica y reconstruir las reglas de memoria y tickets viejos de cambio, y luego tomar una copia fresca completa",
          "Congelar cambios de firewall hasta escribir un proceso nuevo",
          "Sancionar al ingeniero que empujó el cambio"
        ],
        "x": "Una copia de seis meses apenas es copia: configuración como código con restauración probada convierte un bloqueo en reversión de diez minutos."
      },
      "ffcd5420-6568-4f17-929e-6fed9f46c041": {
        "a": "Controlador de credenciales primero, luego tarjetas UPS, luego impresoras",
        "q": "Un escaneo halla credenciales por defecto en 12 impresoras de red, 3 tarjetas de gestión de UPS y el controlador del sistema de credenciales físicas. ¿Orden de remediación más defendible?",
        "wrong": [
          "Impresoras primero, porque son las más numerosas y las más fáciles de corregir rápidamente en una sola pasada de mantenimiento programado",
          "Todo en un solo cambio, sin orden particular",
          "Controlador y UPS solamente; las impresoras no importan, en la mayoría de los entornos"
        ],
        "x": "Prioriza por radio de impacto: control de acceso físico y energía superan a las impresoras. Luego elimina la clase de problema con un runbook de cambio de credenciales."
      }
    },
    "summary": "Priorización de parches, líneas base seguras y decisiones sobre activos como escenarios tipo examen. (Dominio 4.0)",
    "title": "Operaciones de seguridad: escenarios de hardening y vulnerabilidades"
  },
  "secplus-secops-tooling": {
    "cards": {
      "16c7e070-4803-42b7-afbc-276d192ec1ec": {
        "a": "La comprobación de salud NAC lee una caché de cumplimiento vieja o una fuente de actualización equivocada, en este servicio",
        "q": "La laptop de un contratista nuevo entra en cuarentena NAC por «parches faltantes», pero Windows Update la muestra totalmente parcheada. No puede trabajar. ¿Causa y corrección más probables?",
        "wrong": [
          "Dar a la laptop una excepción NAC permanente para que pueda trabajar, y revisar la lista de excepciones al final del contrato del contratista",
          "Desactivar las comprobaciones de salud NAC para todos los contratistas, en la mayoría de los despliegues reales, para este diseño",
          "Decir al contratista que reinstale Windows"
        ],
        "x": "Los bucles de cuarentena suelen ser desajuste de telemetría, no un mentiroso: verifica la definición NAC de «parcheado» contra la del endpoint antes de saltar el control."
      },
      "1bfc8b49-5f1f-4bc7-a28d-1ce437fe86d7": {
        "a": "Cuentas break-glass probadas y procedimientos fuera de línea debieron existir; úsalos para coordinar y restaurar",
        "q": "Tu proveedor de identidad SSO cayó. Nadie puede entrar a correo, VPN ni tickets — incluido el SOC. ¿Qué debió existir, y acción inmediata más defendible?",
        "wrong": [
          "Esperar a que el proveedor de identidad restaure el servicio antes de hacer nada, y enviar un estado cuando el correo vuelva a funcionar",
          "Enviar a todos una contraseña maestra compartida mientras tanto",
          "Desactivar MFA para inicios directos"
        ],
        "x": "SSO es punto único de falla por diseño: el control son accesos break-glass probados y runbooks que no viven tras el SSO perdido."
      },
      "1d3cec76-0ef6-4c2a-b7d7-bdab95ebf305": {
        "a": "Ajustar el patrón DLP y añadir una excepción acotada al flujo documental de legal, con aprobación",
        "q": "DLP bloquea al equipo legal que envía un contrato anotado con números «tipo SSN» que en realidad son referencias de cláusulas. Legal está furioso y exige apagar DLP para ellos. ¿Respuesta más defendible?",
        "wrong": [
          "Eximir al equipo legal de DLP de forma permanente y sin condiciones, para que nunca vuelva a bloquearse al enviar sus contratos anotados",
          "Decir a legal que deje las referencias numéricas de cláusulas, de acuerdo con la práctica habitual, en esta arquitectura",
          "Apagar DLP globalmente hasta corregir el patrón"
        ],
        "x": "Bloquear el negocio es como DLP se apaga para siempre: ajusta el detector y exceptúa estrechamente el flujo legítimo, con visto bueno, en vez de rendir el control."
      },
      "21c054ee-c3cf-42b1-816e-078087a13b65": {
        "a": "Impulsar aprovisionamiento y desaprovisionamiento desde el sistema de RR. HH. de registro, plantillas por rol y revocación el mismo día, en la implementación habitual",
        "q": "La incorporación de RR. HH. es manual: TI crea cuentas desde hojas enviadas por correo. El mes pasado dos contrataciones esperaron una semana y un excontratista conservó VPN un mes. ¿Corrección sistémica más defendible?",
        "wrong": [
          "Contratar más personal de TI para procesar las hojas por correo más rápido, y añadir un recordatorio semanal de revisar salidas a mano, e informando a las partes interesadas en la próxima reunión de seguimiento",
          "Dar a las contrataciones acceso amplio el primer día",
          "Conservar las hojas; el excontratista fue caso aislado"
        ],
        "x": "El JML manual es donde nacen las cuentas huérfanas: RR. HH. sabe quién entró, se movió y salió — hazlo la fuente de verdad de identidad."
      },
      "27bc2919-a0d5-4505-8ac0-6c229d9a6d24": {
        "a": "Federar los proveedores de identidad para que los usuarios de la startup entren con sus cuentas existentes",
        "q": "Tras adquirir una startup, sus usuarios de Google Workspace necesitan tus apps de Azure AD. TI propone cuentas duplicadas para todos. ¿Enfoque más defendible?",
        "wrong": [
          "Crear cuentas duplicadas, porque es más simple de implementar y cada quien tendrá así una cuenta en cada sistema involucrado en el acceso",
          "Compartir las contraseñas admin de la startup con tu TI",
          "Bloquear a los usuarios de la startup hasta completar la migración"
        ],
        "x": "Las cuentas duplicadas duplican superficie de ataque y carga de desaprovisionamiento: la federación conserva una identidad, una política MFA, un interruptor de apagado."
      },
      "2a782543-4336-448c-9c18-697b55b63ccd": {
        "a": "NAC sin agente con perfilado de dispositivos, sensores en un segmento restringido",
        "q": "Instalaciones quiere 200 sensores inteligentes en la LAN corporativa. No pueden correr agentes y usan credenciales por defecto compartidas. ¿Enfoque NAC más defendible?",
        "wrong": [
          "Poner los sensores en la LAN principal con sus credenciales por defecto, porque no pueden correr agentes y NAC los bloquearía al conectarse",
          "Desactivar NAC para la VLAN de sensores",
          "Reemplazar sensores por laptops con agentes"
        ],
        "x": "Los dispositivos sin agente se perfilan, no se confía en ellos: huella más microsegmentación dan a dispositivos no gestionables un hogar de red gestionable."
      },
      "375b95d4-a19c-40a3-8db5-c9a42aa6a278": {
        "a": "Aislar el host de la red de inmediato",
        "q": "Alerta EDR: un proceso acaba de desactivar el servicio del agente de endpoint y luego borró el registro de eventos del sistema. El host es una estación de desarrollador con admin local. ¿Primera acción más defendible?",
        "wrong": [
          "Reiniciar el agente EDR y confirmar que sigue corriendo antes de investigar lo ocurrido en la estación del desarrollador afectado por la alerta",
          "Preguntar al desarrollador si probaba algo con admin",
          "Reinstalar el agente y cerrar la alerta"
        ],
        "x": "Los atacantes matan el agente antes del trabajo real: manipulación del servicio y borrado de registros no es un fallo, es técnica. Aísla primero."
      },
      "3fc8cd80-e46e-44b0-943e-d01318b43b3d": {
        "a": "Concederlo con grabación impuesta; la grabación es la condición del acceso de emergencia",
        "q": "Un admin de base de datos necesita acceso de emergencia a producción a las 2 a. m. PAM puede darlo con grabación completa de sesión. El DBA objeta: «grabar me frena». ¿Postura más defendible?",
        "wrong": [
          "Saltar la grabación esta vez, porque la velocidad importa a las 2 a. m. y el DBA es de confianza, y anotar la excepción en el ticket",
          "Negar el acceso hasta horario laboral",
          "Dejar que el DBA use un login admin compartido"
        ],
        "x": "La grabación de sesión es la mitad de responsabilidad del acceso privilegiado: elevación JIT sin registro es solo privilegio permanente con pasos extra."
      },
      "59401922-63fd-42b9-aff2-be43530d0d94": {
        "a": "Delimitar qué toca, reemplazar su función con una cuenta gestionada de privilegio mínimo y luego desactivarla",
        "q": "Una auditoría halla una cuenta de servicio con admin de dominio, sin dueño, contraseña sin cambiar en seis años, entrando cada noche a 40 servidores para «copias» inexplicables. ¿Secuencia más defendible?",
        "wrong": [
          "Desactivarla de inmediato sin investigar, y esperar a ver qué copias o servicios fallan durante la noche siguiente a la desactivación",
          "Dejarla tranquila, quizá sea importante",
          "Cambiar su contraseña y seguir usándola tal cual"
        ],
        "x": "Las viejas cuentas de servicio privilegiadas son persistencia de atacante en espera: entiende la dependencia antes de cortar, o rompes las copias a las 2 a. m."
      },
      "6f7ed760-b169-4095-b9e1-382b6b22066f": {
        "a": "Ajustar y probar EDR específicamente para cargas de servidor, con emulación de adversario",
        "q": "Un ejercicio de equipo rojo muestra que EDR perdió una carga útil personalizada en memoria en servidores, aunque atrapó malware común en estaciones. ¿Conclusión más defendible?",
        "wrong": [
          "El producto EDR es ineficaz y debe reemplazarse por otro, más adecuado para las cargas de trabajo de los servidores críticos de producción",
          "Los servidores no necesitan EDR si las estaciones están cubiertas, en un entorno de producción típico, en este caso",
          "Los métodos del equipo rojo fueron irreales, ignóralos"
        ],
        "x": "EDR no es un control sino configuración por plataforma: los servidores exigen sus políticas, revisión de exclusiones y emulación — atrapar malware común es lo mínimo."
      },
      "991d36f5-621e-45d0-992f-7d2f5fd9f5d1": {
        "a": "Aislar el host e investigar la DLL, su fuente y la conexión saliente",
        "q": "EDR marca: rundll32.exe lanzándose con una DLL desde Descargas de un usuario, luego abriendo conexión saliente. El usuario dice «instalar un controlador de impresora». ¿Acción más defendible?",
        "wrong": [
          "Permitirlo, porque rundll32 es componente firmado de Windows y los controladores de impresora suelen usarlo para registrar sus DLL del sistema",
          "Ayudar al usuario a terminar de instalar el controlador, en un entorno de producción típico",
          "Poner rundll32 en lista blanca global para reducir alertas, en realidad"
        ],
        "x": "Los LOLBins abusan de herramientas legítimas: la relación padre-hijo más la ubicación de la DLL más la salida cuentan la historia, no la firma. Las explicaciones no superan la telemetría."
      },
      "9b6e7d68-c253-4432-8252-6cba5fea86a0": {
        "a": "Aislar por completo el tráfico de invitados, términos de portal cautivo y límites de velocidad",
        "q": "El registro Wi-Fi de invitados solo pide un correo y luego da Internet completo. Un probador pivota de un dispositivo invitado a la LAN corporativa. ¿Corrección más defendible?",
        "wrong": [
          "Exigir una contraseña Wi-Fi de invitados que cambie cada mes, impresa en una tarjeta en recepción para los visitantes que pasen por las oficinas",
          "Prohibir invitados en el edificio",
          "Monitorear el tráfico de invitados más de cerca"
        ],
        "x": "Las redes de invitados no son confiables por definición: la falla no fue el registro débil, fue el aislamiento faltante entre invitados y corporativo."
      },
      "9fd2eced-97d8-4382-954d-e6887acdb8b7": {
        "a": "Reenviar registros en tiempo real al SIEM o a un colector",
        "q": "Un atacante con admin local detiene el servicio de registro de eventos de Windows antes de correr ransomware. El SIEM muestra un hueco. ¿Qué control habría preservado la evidencia?",
        "wrong": [
          "Archivos de registro locales más grandes, para conservar más historial en cada estación antes de que los eventos viejos se sobrescriban por completo",
          "Contraseñas admin locales más fuertes",
          "Desactivar el servicio de registro antes que los atacantes"
        ],
        "x": "Un atacante admin posee el almacén local de registros: el reenvío en tiempo real hace del SIEM la copia inmutable, la manipulación local deja hueco visible en vez de pizarra limpia."
      },
      "a387171d-830f-4c2c-aa75-93bf1288a0bc": {
        "a": "Imponer bloqueo de almacenamiento USB con GPO/MDM bien vinculada, monitorear violaciones y proceso de excepción USB cifrada aprobada",
        "q": "Una prueba de penetración exfiltra 2 GB por USB desde una estación pese a política «sin USB». La GPO nunca se vinculó. ¿Corrección más defendible?",
        "wrong": [
          "Bloquear físicamente los puertos USB de cada estación",
          "Enviar otro recordatorio de política USB a todo el personal, y pedir a los gerentes confirmar que sus equipos lo leyeron y entendieron",
          "Añadir la prohibición USB al manual del empleado"
        ],
        "x": "Política sin aplicar es teatro: aplicación técnica más monitoreo más vía legítima de excepción vencen una regla imposible de seguir."
      },
      "a4b32562-c0f1-4856-8795-71587b8daf0f": {
        "a": "Simplificar a tres etiquetas utilizables con ejemplos claros, capacitar con documentos reales y ajustar DLP a las etiquetas que importan",
        "q": "Los ingenieros marcan todo «Confidencial», DLP bloquea el trabajo rutinario y la gente lo rodea. ¿Corrección más defendible?",
        "wrong": [
          "Marcar cada documento Público por defecto para que DLP deje de bloquear el trabajo rutinario, confiando en que ingeniería restrinja lo importante",
          "Quitar DLP para no bloquear el trabajo",
          "Sancionar a ingenieros que etiquetan mal"
        ],
        "x": "Clasificación que grita lobo enseña a ignorarla: etiquetas utilizables y aplicación ajustada vencen una taxonomía perfecta que nadie sigue."
      },
      "a788b39b-337f-4ca9-8db2-eaef7d4d37e1": {
        "a": "Volver el playbook a aprobación humana para acciones de alto impacto, y período de prueba solo-alerta para automatizaciones nuevas",
        "q": "Un playbook SOAR nuevo aísla automáticamente todo host con alerta «malware detectado». De noche aisló 30 hosts — incluido el servidor de nómina — por una firma luego confirmada falso positivo. ¿Corrección más defendible?",
        "wrong": [
          "Dejar el playbook sin cambios, nómina se recuperará y los brotes reales de malware necesitan la respuesta más rápida posible siempre",
          "Dejarlo corriendo; nómina se recuperará",
          "Hacer el playbook más agresivo para atrapar malware real"
        ],
        "x": "La remediación automática sin período de prueba convierte un falso positivo en caída: gradúa la automatización de solo-alerta a aprobación a autónoma, por radio de impacto."
      },
      "adb569e6-fde2-4cc2-8f41-65aebd857a63": {
        "a": "Una respuesta coordinada única, un comandante de incidente cubriendo malware y privacidad",
        "q": "Un archivo está en cuarentena EDR como malware y marcado por DLP como conteniendo datos personales. IR y privacidad abren tickets. ¿Coordinación más defendible?",
        "wrong": [
          "Dejar que IR y privacidad trabajen independientemente, cada uno en su ticket, con sus propias prioridades y su propio calendario de tratamiento",
          "Cerrar el ticket DLP, el malware tiene prioridad",
          "Borrar el archivo y cerrar ambos tickets"
        ],
        "x": "Un incidente, un comandante: contención de malware y evaluación de brecha son fases de la misma respuesta, no tickets en competencia."
      },
      "af3c17a6-57c4-42f5-a55e-81d8b8dfe996": {
        "a": "Entregarla según el procedimiento break-glass: testigo, registro, tiempo limitado y rotación después",
        "q": "La bóveda PAM está en mantenimiento de emergencia y una base de producción cayó. El DBA de guardia pide la contraseña admin de dominio break-glass. ¿Procedimiento más defendible?",
        "wrong": [
          "Negarse: sin la bóveda no hay vía de acceso aprobada, así que producción sigue caída hasta terminar el mantenimiento PAM en curso",
          "Enviar la contraseña por correo al DBA y al equipo",
          "Dar al DBA admin de dominio permanente"
        ],
        "x": "Break-glass existe justo para esto — pero es excepción controlada: cada uso se atestigua, se registra y se rota después, o se vuelve puerta trasera."
      },
      "b70a2360-f846-42b3-bfda-f4c190e46244": {
        "a": "Identidades por servicio en la bóveda PAM, credenciales de corta duración, retiradas por despliegue y totalmente auditadas",
        "q": "Los desarrolladores comparten una clave SSH «deploy» en un canal de chat para acceso a producción. ¿Reemplazo más defendible?",
        "wrong": [
          "Mover la clave compartida a un gestor de contraseñas de equipo compartido, para que ya no se pegue en el chat pero todos puedan seguir usándola",
          "Rotar la clave compartida cada mes",
          "Conservarla, el canal de chat es privado"
        ],
        "x": "Las credenciales compartidas destruyen responsabilidad y rotación: identidades individuales, en bóveda y de corta duración hacen respondible «quién hizo qué»."
      },
      "ca86bad6-c91e-4181-9ffb-859674c1b8ef": {
        "a": "Retirar el acceso de inmediato y corregir el proceso para que las concesiones temporales venzan, en esta plataforma",
        "q": "La revisión trimestral de accesos muestra que el becario de marketing tiene escritura en la base de clientes de producción, concedida «temporalmente» hace ocho meses. ¿Corrección más defendible?",
        "wrong": [
          "Dejar el acceso, el becario aún lo necesita para su proyecto, y anotar revisarlo en el próximo trimestre de revisión de accesos programado",
          "Advertir al becario que tenga cuidado y dejar el acceso",
          "Borrar por completo la cuenta del becario"
        ],
        "x": "La deriva de privilegios es fallo de proceso: acceso temporal sin vencimiento impuesto es permanente. La revisión lo atrapó — el proceso debe ahora impedirlo."
      },
      "ccd10592-4005-4c7a-b843-ca1594d2bdd1": {
        "a": "Automatizar el ciclo de vida de certificados: propiedad, alerta de vencimiento y renovación automática donde se pueda",
        "q": "Un certificado TLS vencido deja el portal de clientes fuera seis horas. El certificado se seguía en una hoja sin dueño. ¿Corrección más defendible?",
        "wrong": [
          "Comprar los certificados de mayor validez disponibles en el mercado, para empujar el problema lo más lejos posible en el tiempo futuro",
          "Sancionar al dueño de la hoja",
          "Servir el portal por HTTP hasta corregir el proceso"
        ],
        "x": "Los certificados son infraestructura de identidad: vencimiento seguido en hoja es caída programada por adelantado. Automatiza emisión y renovación."
      },
      "e4844acb-e779-4efd-a91e-dbe74d9bb102": {
        "a": "Verificar por un canal independiente, devolviendo la llamada a un número del directorio o confirmando con su gerente",
        "q": "Soporte recibe una llamada: «Hola, soy el director financiero, estoy bloqueado, restablece mi MFA». El identificador muestra su número y la voz suena bien. El técnico es nuevo. ¿Procedimiento más defendible?",
        "wrong": [
          "Restablecer el MFA, porque el identificador coincide con el móvil del director financiero y la voz suena bien al técnico de guardia en la llamada",
          "Pedir a quien llama su contraseña actual como verificación",
          "Rechazar todo restablecimiento MFA por política"
        ],
        "x": "El identificador se falsifica y las voces se clonan: la verificación para restablecimientos privilegiados debe usar un canal que el atacante no controle."
      },
      "f3644839-a509-4531-9ca6-5834dc6646b8": {
        "a": "Comprobar si la política DLP cubre subidas de navegador a apps cloud no aprobadas y si el agente corría",
        "q": "Un empleado sube la lista de clientes a un Google Drive personal desde una laptop gestionada. DLP de endpoint está instalado pero no se disparó. ¿Paso de investigación más defendible?",
        "wrong": [
          "Borrar la laptop de inmediato para detener más subidas, y luego pedir al empleado que explique por qué usó un drive personal propio",
          "Suponer que DLP funcionó y la subida estaba permitida",
          "Bloquear todo google.com para la empresa"
        ],
        "x": "Un control que no se disparó es un hallazgo sobre el control: verifica alcance, salud del agente y cobertura antes de culpar al usuario."
      },
      "f5149cfe-1e22-4ef1-85c7-52cbc05838c7": {
        "a": "Imponer VPN siempre activa con comportamiento kill-switch vía política de endpoint",
        "q": "Los trabajadores remotos desactivan seguido la VPN «porque es lenta», exponiendo su tráfico en Wi-Fi público. ¿Control técnico más defendible?",
        "wrong": [
          "Enviar un correo recordatorio sobre uso de VPN a todos los trabajadores remotos, explicando los riesgos del Wi-Fi público sin protección activa",
          "Aceptar que el trabajo remoto es menos seguro",
          "Prohibir Wi-Fi público en la política de trabajo remoto, en condiciones normales de operación, para este fin"
        ],
        "x": "La seguridad que depende de la diligencia del usuario falla a escala: haz el camino seguro el único camino, luego corrige la queja de rendimiento que impulsó el rodeo."
      },
      "fccdff06-ba71-4dfe-9b20-e22a33bb8542": {
        "a": "Mostrar a cada gerente qué cambió desde la última revisión y qué acceso usó realmente la persona",
        "q": "Los gerentes aprueban revisiones trimestrales de acceso sin leerlas. ¿Mejora más defendible?",
        "wrong": [
          "Dejar las revisiones trimestrales y confiar en auditorías anuales para detectar accesos excesivos acumulados durante todo el año transcurrido",
          "Sancionar a gerentes que aprueban sin leer",
          "Hacer las revisiones cada mes en su lugar"
        ],
        "x": "Aprobar en automático es fallo de experiencia: se aprueba lo que se entiende. Deltas más datos de uso convierten la atestación en decisión real."
      }
    },
    "summary": "EDR, NAC, DLP, operaciones IAM y automatización como escenarios tipo examen. (Dominio 4.0)",
    "title": "Operaciones de seguridad: escenarios de herramientas e identidad"
  },
  "secplus-ir-scenarios": {
    "cards": {
      "0c3d078a-4085-4e91-a1e6-47c410406276": {
        "a": "Capturar primero datos volátiles (memoria, estado de red), luego imagen del disco",
        "q": "Llegas a un servidor en marcha sospechado de alojar un rootkit. Un analista junior sugiere cortar la energía para «congelar todo». ¿Orden de adquisición más defendible?",
        "wrong": [
          "Cortar la energía de inmediato, para que el rootkit no pueda ocultar ni borrar nada antes de la imagen completa del disco duro",
          "Imagen del disco primero, luego capturar memoria, en condiciones ordinarias de operación, de esta manera",
          "Reiniciar en modo seguro e investigar"
        ],
        "x": "Orden de volatilidad: registros, caché, RAM, estado de red, luego disco. Un rootkit vive en memoria; una caja apagada es callejón sin salida."
      },
      "10b036cc-522e-449a-a8c0-308c6e5834e8": {
        "a": "Emitir de inmediato una retención legal y suspender la purga de los registros relevantes, luego traer a legal",
        "q": "Durante una investigación de brecha activa, la purga de retención va a borrar registros proxy de 90 días que pueden mostrar el acceso inicial. Legal aún no participa. ¿Acción más defendible?",
        "wrong": [
          "Dejar correr la purga, tarea automatizada ya aprobada por legal en la política de retención de registros vigente de la empresa entera",
          "Copiar los registros a un USB sin decir a nadie",
          "Esperar a que legal participe antes de cambiar nada"
        ],
        "x": "La expoliación — destruir evidencia relevante — puede ser peor que la brecha: el deber de preservar nace cuando el litigio es razonablemente anticipado, y el reloj ya corre."
      },
      "1f6b1c19-421a-4029-80f6-51d364f59d08": {
        "a": "Iniciar el proceso de notificación con legal ahora, en paralelo a la investigación",
        "q": "Una brecha expuso 50.000 registros de clientes, incluidos SSN. Ingeniería quiere «terminar la investigación primero» antes de avisar a nadie. ¿Guía más defendible?",
        "wrong": [
          "Terminar la investigación primero, para que la notificación contenga hechos completos y exactos que no necesiten corrección posterior alguna",
          "No notificar, para proteger el precio de la acción, en un entorno de producción típico, en este marco",
          "Publicar aviso en redes sociales de inmediato"
        ],
        "x": "Completitud de investigación y deber de notificación corren en paralelo: los reguladores cuentan desde el descubrimiento, y «seguíamos investigando» no es defensa."
      },
      "2e6b8de8-9263-427a-b0df-1efe76b85c03": {
        "a": "Identidad e infraestructura central primero, luego apps críticas del negocio por prioridad",
        "q": "Ransomware cifró 200 servidores. Existen copias limpias. El negocio exige correo primero, el equipo IR dice infraestructura de identidad primero. ¿Orden de restauración más defendible?",
        "wrong": [
          "Correo primero, porque el negocio dijo que es la prioridad y decide el orden de restauración de los servicios afectados por el ataque",
          "Restaurar los 200 servidores al mismo tiempo",
          "Pagar el rescate en vez de restaurar"
        ],
        "x": "Restaura el tejido de confianza antes que la carga: levantar correo sobre identidad aún comprometida lo reinfecta. La prioridad del negocio aplica dentro de secuencia segura."
      },
      "47c6d617-5ac8-4e54-b6f5-715f34c10062": {
        "a": "Poder investigar sin correr: empezar con registro centralizado, retenido y probado",
        "q": "Tras investigación dolorosa obstaculizada por registros faltantes, el CISO pregunta qué habría significado «preparación forense». ¿Definición y primera inversión más defendibles?",
        "wrong": [
          "Contratar más analistas, para que la próxima investigación tenga gente suficiente para reconstruir a mano los registros faltantes del sistema",
          "Comprar la suite forense más cara",
          "Esperar que el próximo incidente sea más simple, en el marco de la operación diaria, en uso ordinario"
        ],
        "x": "La preparación forense es trabajo de fase de preparación: la visibilidad no se compra durante un incidente. Registros centralizados, retenidos y probados son la base."
      },
      "50603ae6-b7df-4fc8-aebb-b092e250736d": {
        "a": "Revocar sesiones y claves, adjuntar política denegar-todo al rol, instantáneas de recursos afectados para forense",
        "q": "Un atacante comprometió una sesión de consola admin cloud y está lanzando recursos. El playbook local dice «aislar el host». ¿Contención cloud nativa más defendible?",
        "wrong": [
          "Aislar una instancia EC2 creada por el atacante, luego esperar a ver si aparecen más recursos en la cuenta cloud afectada por el ataque",
          "Apagar todos los recursos de la cuenta",
          "Borrar la cuenta de inmediato"
        ],
        "x": "La contención cloud apunta a la identidad, no a hosts: matar sesiones y claves más denegar-todo detiene la hemorragia; las instantáneas preservan evidencia antes de terminar."
      },
      "572930f2-ebda-4b92-9f37-4922f1f1f45e": {
        "a": "Se pierde la cronología defendible: escriba dedicado y registro en tiempo real, para el uso diario",
        "q": "Durante incidente rápido, el escriba deja de tomar notas «para ayudar en el trabajo real». ¿Qué se pierde, y corrección más defendible?",
        "wrong": [
          "Nada importante: las notas frenan a los respondedores, y la cronología puede reconstruirse desde registros una vez terminado el incidente",
          "Reconstruir la cronología de memoria después",
          "Grabar el audio de la llamada sin decir a nadie, en el marco de la operación diaria, en este contexto"
        ],
        "x": "La cronología se construye durante el incidente o nunca: es tu registro legal, tu insumo de lecciones y tu evidencia de notificación. Escribir ES el trabajo real."
      },
      "5f71dff3-2732-4c63-8bdc-777a025fbc70": {
        "a": "Sí — un retainer compra SLA de respuesta garantizados, herramientas pre-posicionadas y contactos practicados",
        "q": "Una empresa mediana no tiene equipo IR. El director financiero pregunta si el retainer IR de 50 k$/año vale la pena. ¿Respuesta más defendible?",
        "wrong": [
          "No: TI interno puede manejar incidentes, y el dinero estaría mejor en más herramientas de seguridad y capacitación del personal entero",
          "Comprar ciberseguro en su lugar",
          "Esperar a la primera brecha y luego decidir"
        ],
        "x": "La respuesta a incidentes se compra antes de necesitarla: sin retainer, llamas firmas en frío durante la peor semana del año, a tarifas de emergencia."
      },
      "6111eec0-9bfb-482a-8a7a-1c16f85f81f2": {
        "a": "Los ejercicios de mesa prueban personas y plan bajo presión, exponiendo huecos antes de un incidente real",
        "q": "El CISO propone ejercicio de mesa simulando ransomware en el ERP. Ingeniería gruñe: «conocemos el plan». ¿Argumento más defendible para hacerlo?",
        "wrong": [
          "Saltarlo: el plan está documentado, aprobado por la gerencia y guardado en la intranet donde todos pueden leerlo con calma cuando quieran",
          "Correr un ransomware real contra el ERP en su lugar",
          "Invitar solo al equipo de seguridad"
        ],
        "x": "Nadie «conoce el plan» hasta haberlo discutido: estos ejercicios sacan números faltantes, autoridades confusas y huecos legales antes de la llamada real de las 2 a. m."
      },
      "674e2b9a-41db-4953-9783-3bb3fe8f1076": {
        "a": "Memoria del servidor web primero, luego imagen de disco del servidor de archivos, laptop apagada al final",
        "q": "Tres sistemas: servidor web (paciente cero, en marcha), laptop de admin (apagada por el usuario), servidor de archivos (en producción). ¿En qué orden adquieres evidencia?",
        "wrong": [
          "La laptop primero, ya apagada y fácil de imagen, luego los dos servidores en marcha en cualquier orden de procesamiento que convenga",
          "En orden alfabético",
          "Los tres a la vez, sin prioridad"
        ],
        "x": "Volatilidad más valor investigativo fijan el orden: memoria viva del paciente cero primero, luego sistemas vivos, luego cajas muertas — que esperan."
      },
      "6b4dbeea-761f-4f71-8a77-01e57f7043ba": {
        "a": "Hacer imagen de disco y memoria ahora, luego dar una laptop limpia de préstamo para la presentación",
        "q": "La laptop del director financiero es paciente cero de una brecha sospechada. Forense la quiere intacta para imagen; presentación al consejo en dos horas. ¿Resolución más defendible?",
        "wrong": [
          "Dejar que el director use la laptop para la presentación, y hacer su imagen en cuanto termine la reunión del consejo de administración",
          "Incautar la laptop y cancelar la presentación",
          "Hacer la imagen la próxima semana, cuando convenga"
        ],
        "x": "«Forense contra negocio» es falsa elección cuando la imagen toma una hora: captura primero, restaura la función después. El plan debió preceder al incidente."
      },
      "702182fd-876d-4fec-9e77-f9e051f72dc4": {
        "a": "Activar el proceso de incidente con el proveedor como parte, usar reversión pre-planeada",
        "q": "Tu proveedor EDR empuja una mala actualización que pone pantalla azul en 5.000 endpoints — el proveedor es el incidente. ¿Respuesta más defendible?",
        "wrong": [
          "Desinstalar el agente EDR de cada endpoint para que las máquinas arranquen, y reemplazar el producto después por otro proveedor distinto",
          "Esperar a que el proveedor lo arregle",
          "Demandarlo de inmediato"
        ],
        "x": "Cuando la herramienta es la amenaza, vuelve al proceso: procedimientos de reversión pre-planeados y comunicaciones fuera de banda importan más que la consola inalcanzable."
      },
      "770cb775-ff68-4d38-bfdc-6df33f0d0fc3": {
        "a": "Establecer comando de incidente: un comandante, roles definidos y observadores solo-escucha",
        "q": "Incidente mayor en curso y 40 personas en la llamada, todas hablando. Nada se decide. ¿Estructura más defendible?",
        "wrong": [
          "Dejar que todos contribuyan por igual, para que ningún detalle importante se pierda limitando quién puede hablar en la llamada del incidente",
          "Retirar a todos de la llamada y empezar de nuevo",
          "Esperar a que la discusión se calme naturalmente"
        ],
        "x": "Los incidentes se gestionan, no se reúnen: estructura de comando con escriba convierte caos en decisiones y cronología defendible."
      },
      "8fdab702-f547-47a7-ab72-dfc608049c91": {
        "a": "Qué pasó, causa raíz, qué se corrigió y verificó, qué riesgo residual queda y qué lo detectaría la próxima vez",
        "q": "El consejo pregunta «¿podría pasar otra vez?» tras brecha contenida. ¿Estructura de respuesta más defendible?",
        "wrong": [
          "Tranquilizar al consejo de que cada vulnerabilidad involucrada se corrigió, así que no puede volver a pasar en el futuro en la empresa",
          "Culpar al CISO anterior",
          "Mostrar el panel del firewall"
        ],
        "x": "«Nunca más» es mentira; la respuesta defendible muestra la cadena causal rota, verificada y monitoreada — los consejos respetan riesgo residual dicho claramente."
      },
      "927285fd-1ffb-4545-9e77-758a80349a89": {
        "a": "Declarar el incidente y delimitarlo (paciente cero y ruta de infección) antes de reinstalar nada",
        "q": "A las 8 a. m. soporte reporta «ventanas raras» en tres máquinas de ventas. A las 9 a. m. son once máquinas en dos departamentos. El gerente de TI quiere reinstalar las once de inmediato. ¿Primer movimiento más defendible?",
        "wrong": [
          "Reinstalar las once máquinas ahora, para detener la propagación antes de que más departamentos sean afectados a su vez en la empresa",
          "Esperar una hora a ver si se propaga más",
          "Escribir a toda la empresa para advertir del virus"
        ],
        "x": "Reinstalar destruye evidencia y no detiene el vector: delimita primero — paciente cero y ruta de infección — o reinstalarás las mismas máquinas dos veces."
      },
      "931a6de0-5f72-4472-abb8-50a65afae133": {
        "a": "La custodia nunca se estableció: sin manejo documentado y controlado de la imagen ni de su hash",
        "q": "Un analista hace imagen de un disco sospechoso, guarda la imagen en carpeta compartida «para el equipo» y envía el hash por correo a un colega. Dos semanas después legal pide la cadena de custodia. ¿Qué se rompió?",
        "wrong": [
          "Nada se rompió: el hash prueba que la imagen no cambió, así que dónde se guardó no importa para un tribunal competente en el caso",
          "El analista debió guardar la imagen en un disco más grande, en condiciones normales de operación, en este servicio",
          "El hash debió enviarse por correo cifrado"
        ],
        "x": "La cadena de custodia es registro documentado e ininterrumpido de quién manejó la evidencia y cuándo: carpeta compartida y hash por correo son huecos por donde pasará un abogado defensor."
      },
      "9ad0f256-ab41-4053-a352-78245dbfe50e": {
        "a": "Medir MTTD y MTTR hasta erradicación completa y recuperación verificada",
        "q": "El MTTR baja trimestre a trimestre, pero los analistas cierran tickets en «contención» para parecer rápidos, mientras la erradicación se arrastra. ¿Corrección de métrica más defendible?",
        "wrong": [
          "Nada: el MTTR baja cada trimestre, lo que prueba que el programa mejora y debe reportarse a la gerencia de la empresa entera",
          "Dejar de medir tiempos de respuesta",
          "Medir solo tiempos de cierre de tickets, en condiciones normales de operación, en este entorno"
        ],
        "x": "Las métricas impulsan conducta: definir «resuelto» en contención optimiza parecer rápido. Mide hasta recuperación real y vigila el retorno de la misma causa."
      },
      "a11c6edb-f874-4756-b987-de538b17550c": {
        "a": "Sin contacto sin dirección de la gerencia y legal, incluida verificación de sanciones",
        "q": "Ransomware golpeó de noche. Los atacantes dejaron nota con enlace de chat. El CEO quiere «solo hablar con ellos a ver». ¿Postura más defendible?",
        "wrong": [
          "Dejar que el CEO abra el chat para conocer la demanda, mientras nada se acuerde ni pague sin aprobación del consejo de administración",
          "Pagar de inmediato para ahorrar tiempo",
          "Borrar la nota para que el personal no entre en pánico, en el marco de la operación diaria, por lo general"
        ],
        "x": "Negociar es decisión de negocio y legal con riesgos de sanciones y fiabilidad, no recado de curiosidad: el CEO por su cuenta puede crear responsabilidad."
      },
      "a3435b24-c0bd-4a07-89da-510ee80820cc": {
        "a": "Cazar ahora indicadores de exfiltración y priorizar contención de rutas de datos junto a hosts",
        "q": "En pleno incidente, inteligencia reporta que el grupo ransomware suele exfiltrar antes de cifrar, con 72 h de permanencia. Vas en 24 h. ¿Uso más defendible de esa inteligencia?",
        "wrong": [
          "Archivar el reporte para la revisión post-incidente, para no perturbar el plan de contención actual en pleno incidente en curso ahora",
          "Suponer que aún no hubo exfiltración",
          "Compartir la inteligencia públicamente"
        ],
        "x": "La inteligencia solo sirve si cambia la acción: conocer el playbook del grupo reordena tu caza hacia evidencia de exfiltración mientras la ventana sigue abierta."
      },
      "a7f2c96f-7a61-417e-bd0b-64846b3cb63a": {
        "a": "Falló el control del ejercicio: la actividad de equipo rojo debe etiquetarse, limitarse en tiempo y conocerla un agente de confianza",
        "q": "Un ejercicio de equipo rojo y una intrusión real se solapan: el SOC no distingue alertas del ejercicio. ¿Qué falló, y corrección más defendible?",
        "wrong": [
          "Cancelar todos los futuros ejercicios de equipo rojo, porque siempre harán las intrusiones reales más difíciles de detectar para el SOC",
          "Dejar que el SOC descifre qué alertas son cuáles",
          "Nunca avisar a nadie de ejercicios por adelantado"
        ],
        "x": "Ejercicios sin control envenenan la detección real: modelo de agente de confianza más señales claras de inicio/fin mantienen fiables las alertas reales del SOC."
      },
      "b417fe83-a25c-4c0a-acbf-2878ba27a78b": {
        "a": "Una retención legal debe suspender el borrado automático; la salida debe revisar retenciones primero",
        "q": "Legal necesita correos del buzón SaaS de un exempleado para litigio. TI ya borró la cuenta según política de 30 días. ¿Lección más defendible?",
        "wrong": [
          "Pedir al proveedor SaaS restaurar discretamente el buzón desde sus propias copias, sin involucrar al equipo legal interno de la empresa",
          "Recrear la cuenta y esperar que vuelva el correo",
          "Nada, se siguió la política de 30 días"
        ],
        "x": "El borrado automático es expoliación cuando existe retención o es previsible: el flujo de salida necesita revisión legal antes del botón borrar."
      },
      "cfc3c9a1-fb6e-471b-b54b-dfb29640db1b": {
        "a": "Herramienta validada, proceso documentado, hashes verificados al adquirir, cada paso en la cadena de custodia",
        "q": "El abogado defensor impugna tus hallazgos forenses: «¿Cómo sabes que tu herramienta de imagen funciona bien?» ¿Respuesta más defendible?",
        "wrong": [
          "El examinador está certificado y usa esta herramienta desde hace años en muchos casos sin ningún problema de fiabilidad constatado",
          "Es la herramienta más popular de la industria",
          "El hash es opcional para imágenes de disco"
        ],
        "x": "La admisibilidad descansa en herramientas validadas más proceso documentado: imágenes verificadas por hash y custodia ininterrumpida responden antes de la pregunta."
      },
      "d0e63a26-dda8-4740-a7af-8b7e99e8a261": {
        "a": "El seguimiento de remediación post-incidente: sin dueños, fechas y verificación, las recomendaciones son deseos, no correcciones",
        "q": "La revisión post-incidente muestra brecha por VPN sin parche — mismo vector que hace ocho meses. La revisión anterior recomendó parchearlo. ¿Qué falló?",
        "wrong": [
          "El proveedor VPN falló: debió empujar el parche automáticamente a cada cliente en cuanto lo publicó oficialmente en el mercado global",
          "Los atacantes eran demasiado sofisticados para detenerlos",
          "Ocho meses es demasiado para recordar una recomendación"
        ],
        "x": "Lecciones aprendidas es una fase, no una reunión: cada recomendación necesita dueño, plazo y verificación, o el mismo vector gana dos veces."
      },
      "eca44e61-fc61-4e27-bf33-dc439f5b7a64": {
        "a": "Reconocer pronto la investigación con una declaración de espera fáctica",
        "q": "Un periodista tuitea que tu empresa fue brechada, con capturas. Comunicación quiere negarlo hasta «saber todo». ¿Guía más defendible?",
        "wrong": [
          "Negar hasta que la investigación confirme exactamente qué pasó y qué clientes fueron afectados por la brecha de datos en cuestión",
          "Ignorar al periodista",
          "Confirmar cada detalle en redes sociales, en la mayoría de los despliegues reales, en la práctica"
        ],
        "x": "Negar una afirmación no verificada crea la segunda crisis cuando resulta cierta: una declaración de espera fáctica compra tiempo sin crear responsabilidad."
      },
      "eed87d96-27a9-4527-adda-7939b6f739d1": {
        "a": "Reenfocar en sistemas: ¿por qué un clic pudo llevar a comprometer el dominio?",
        "q": "La revisión post-incidente se vuelve señalar al admin junior que hizo clic en el phishing. La participación colapsa. ¿Facilitación más defendible?",
        "wrong": [
          "Sancionar públicamente al admin junior, para que todos entiendan el costo de hacer clic en correos de phishing en el trabajo diario",
          "Cancelar la revisión para evitar conflicto, en condiciones ordinarias de operación, en este contexto",
          "Culpar al proveedor de seguridad de correo"
        ],
        "x": "Revisiones sin culpa corrigen sistemas, la culpa no corrige nada: la pregunta nunca es «quién hizo clic» sino «por qué la arquitectura dejó que un clic importara»."
      }
    },
    "summary": "El ciclo de vida completo de la respuesta a incidentes, de la preparación a las lecciones aprendidas, en escenarios tipo examen. (Dominio 4.0)",
    "title": "Operaciones de seguridad: escenarios de respuesta a incidentes"
  },
  "secplus-threat-scenarios": {
    "cards": {
      "015ea1fb-cab5-4857-9a7f-e7c705063b87": {
        "a": "Malvertising: la red publicitaria sirve creatividades maliciosas vía tu página legítima",
        "q": "Clientes de una empresa SaaS reportan avisos de malware desde su propia página de descargas. La página carga anuncios de una red tercera. ¿Conclusión más defendible?",
        "wrong": [
          "Tu equipo web fue comprometido y alguien plantó los anuncios maliciosos directamente en la página oficial de descargas de la empresa",
          "Los clientes se equivocan sobre los avisos",
          "Retirar todas las descargas permanentemente"
        ],
        "x": "Tu página es el portador, la red publicitaria el vector. Retira la red primero, determina exposición después — los clientes confían en tu dominio, prestado por los atacantes."
      },
      "0e8308dd-b91f-4884-95d1-15dde00bacf6": {
        "a": "Solicitud de retiro al registrador, restablecimientos forzados de clientes afectados, aviso nombrando el dominio exacto y monitoreo de variantes",
        "q": "Atacantes registran yourbank-secure-login.com (eres «yourbank») y cosechan credenciales de clientes una semana antes de ser notados. ¿Respuesta en capas más defendible?",
        "wrong": [
          "Comprar el dominio parecido a los atacantes para que ya no pueda usarse, y redirigirlo al sitio real del banco afectado por el fraude, e informando a las partes interesadas en la próxima reunión de seguimiento",
          "Demandar al registrador",
          "Decir a los clientes que tengan cuidado en línea"
        ],
        "x": "El typosquatting se combate en cuatro frentes: matar el dominio, contener el robo de credenciales, avisar con detalles y vigilar parecidos. Uno solo deja viva la campaña."
      },
      "1802b6f5-23d5-406c-9729-28da7d7439ce": {
        "a": "Los códigos MFA nunca se comparten con nadie por ninguna razón",
        "q": "Un socio de bufete recibe llamada: «Soporte TI, necesitamos tu código MFA para arreglar la caída de correo». No hay caída. ¿Política más defendible?",
        "wrong": [
          "Compartir el código solo si quien llama da el número de empleado del socio y el número de ticket de soporte correspondiente al caso",
          "Pedir a quien llama enviar la solicitud por correo, en la mayoría de los casos",
          "Desactivar MFA para socios"
        ],
        "x": "El vishing fabrica urgencia para robar lo único que derrota el phishing. La regla debe ser absoluta: los códigos nunca se dicen en voz alta y «soporte» nunca llama pidiéndolos."
      },
      "1bff5c11-7920-4bed-aa17-afe43a957ac8": {
        "a": "Revocar concesiones de la app, limitar todo OAuth tercero al mínimo necesario, revisión de seguridad antes de conceder y auditar qué tocó la app",
        "q": "Una startup SaaS da a una app de analítica tercera amplios alcances OAuth «para probarla». Meses después, el proveedor de la app es brechado y aparecen sesiones de atacante en clientes. ¿Corrección más defendible?",
        "wrong": [
          "Volver a conceder la app con los mismos alcances tras confirmar el proveedor que la brecha está corregida y terminada por completo, siguiendo el proceso habitual del equipo sin otra verificación previa alguna",
          "Prohibir integraciones OAuth por completo",
          "Tratarlo como problema del proveedor"
        ],
        "x": "Concesiones OAuth son acceso: alcances amplios dados a la ligera se vuelven llaves del atacante. Trata apps terceras como acceso de proveedor — privilegio mínimo, revisado, revocable."
      },
      "1c163c60-96ef-42a6-b295-886304b1a3bf": {
        "a": "Pagar te marca como dispuesto a pagar, y algunas cargas son destructivas de todos modos",
        "q": "Una empresa paga rescate, luego la misma banda la golpea seis semanas después — esta vez wipers, sin nota, sin descifrador. ¿Lección más defendible?",
        "wrong": [
          "Negarse a pagar la próxima vez, porque una negativa garantiza que la banda pasará a otras víctimas más fáciles de extorsionar luego",
          "Pagar doble para obtener descifrador",
          "El seguro cubre todo"
        ],
        "x": "Pagar rescate no es transacción con proveedor — financia el próximo ataque y enseña a la banda que pagarás. Los wipers prueban que «descifrar» nunca estuvo garantizado."
      },
      "26610e53-4a4a-4b47-86f1-e2350588a259": {
        "a": "Keylogger físico: todas las credenciales tecleadas ahí están comprometidas, reemplazar hardware, revisar video y endurecimiento de quioscos",
        "q": "Un quiosco de tus tiendas tiene un pequeño dispositivo de hardware entre teclado y PC. ¿Conclusión y respuesta más defendibles?",
        "wrong": [
          "Probablemente es un hub USB añadido por la tienda para conectar un escáner de códigos de barras; dejarlo en su lugar tal cual, y luego documentar la decisión en el ticket de seguimiento del equipo afectado",
          "Borrar el quiosco y seguir",
          "Reportar al gerente de tienda a la policía"
        ],
        "x": "Hardware entre teclado y PC es keylogger hasta probar lo contrario — cada contraseña tecleada está quemada. Corrección: restablecimientos más quioscos con evidencia de manipulación."
      },
      "285e87f2-9aba-4b5f-8d4a-dee2352df243": {
        "a": "Tratarlo como incidente real hasta que el líder del equipo rojo confirme en persona o con la frase de parada acordada",
        "q": "Tu SOC recibe alerta a las 2 a. m. La IP «atacante» es el rango documentado de tu equipo rojo, pero el encargo debía terminar el viernes — es domingo. ¿Acción más defendible?",
        "wrong": [
          "Ignorarlo, porque la IP está en el rango documentado del equipo rojo y casi seguro son ellos terminando tarde su encargo contratado",
          "Apagar toda la red",
          "Terminar el contrato del equipo rojo"
        ],
        "x": "Equipos rojos que exceden su ventana se vuelven indistinguibles de atacantes. El modelo de agente de confianza exige confirmación fuera de banda; suponer «es solo el equipo rojo» oculta brechas reales."
      },
      "2b1e3bb3-66a1-4766-a9d3-d108f0627a16": {
        "a": "Retirar VPN permanente del proveedor: acceso temporal, privilegio mínimo, MFA, por caso de soporte",
        "q": "El proveedor de facturación de un hospital es brechado. Tenía acceso VPN a la red hospitalaria «para soporte». Forense halla pivote de la red del proveedor a la tuya. ¿Corrección estructural más defendible?",
        "wrong": [
          "Dar al proveedor una contraseña VPN más fuerte y exigir cambiarla cada 90 días sin excepción para todo su personal de soporte",
          "Prohibir todo acceso remoto a proveedores",
          "Monitorear la red del proveedor en su nombre"
        ],
        "x": "Acceso de tercero confiable es invitación permanente: la corrección elimina túneles siempre activos por acceso temporal de privilegio mínimo con MFA."
      },
      "3f3092fb-b154-4f9d-b1df-c5abd23bd7b3": {
        "a": "Credential stuffing con listas de contraseñas brechadas: añadir MFA y limitación por anomalía",
        "q": "Un minorista ve 40.000 intentos de inicio en una hora: miles de usuarios, 2-3 contraseñas cada uno, desde IP residenciales mundiales. ¿Caracterización y respuesta más defendibles?",
        "wrong": [
          "Un ataque DDoS: llamar al ISP para filtrar el tráfico río arriba antes de que alcance los servidores de inicio del minorista afectado",
          "Tráfico normal de fiestas",
          "Bloquear todo tráfico de rangos IP residenciales"
        ],
        "x": "Lento y bajo sobre muchos usuarios es stuffing, no fuerza bruta — los bloqueos no se dispararán y las contraseñas son reales de otras brechas. MFA y limitación por anomalía responden."
      },
      "479ec123-40b1-4930-bb01-1b6a4708be0a": {
        "a": "Parchear la VPN de emergencia ahora y cazar puntos de apoyo existentes",
        "q": "Tu fuente de inteligencia dice que un afiliado ransomware compra acceso a «cualquier empresa con VPN de borde sin parche». Tu VPN de borde va dos versiones atrás. ¿Acción más defendible hoy?",
        "wrong": [
          "Esperar la próxima versión programada del proveedor y parchear entonces, porque la VPN solo va dos versiones atrás de la última",
          "Comprar más fuentes de inteligencia",
          "Tratar la VPN como bastante interna para esperar, en condiciones normales"
        ],
        "x": "Cuando la inteligencia nombra tu configuración exacta como blanco, parchear se vuelve cambio de emergencia, no trabajo del próximo trimestre. Y parchea el hueco antes de suponer que nadie pasó."
      },
      "5102a9aa-a286-4c89-9d3c-8ab5edb02844": {
        "a": "Tratarlo como elicitación dirigida: reportarlo, avisar al personal habilitado y revisar si se envió datos",
        "q": "Un ingeniero habilitado de contratista gubernamental es reclutado en red profesional con oferta falsa, luego invitado a «revisar» documentos que son depósitos de exfiltración. ¿Respuesta de programa más defendible?",
        "wrong": [
          "Ignorarlo: es solo oferta de reclutador, y el ingeniero no ha reportado enviar nada a nadie en ningún momento hasta ahora mismo",
          "Despedir al ingeniero de inmediato",
          "Prohibir redes profesionales"
        ],
        "x": "Reclutamiento por contacto confiable es vector clásico de elicitación contra personal habilitado. Respuesta: conciencia más reporte — y revisar en silencio si el anzuelo ya prendió."
      },
      "5938e51f-662c-4d45-8c89-e87c8526359c": {
        "a": "Dos actores distintos: espionaje paciente en tu red y banda de ransomware oportunista en el proveedor",
        "q": "Tu empresa manufacturera halla una brecha: 11 meses de permanencia, planos CAD robados lentamente, sin nota de rescate, herramientas personalizadas. Una banda de ransomware golpea a tu proveedor la misma semana — ruidosa, rápida, doble extorsión. ¿Lectura de atribución más defendible?",
        "wrong": [
          "Un solo actor atacó ambas empresas: el calendario es demasiado cercano para coincidencia, así que los incidentes deben fusionarse en uno",
          "La banda de ransomware es falsa bandera del APT",
          "Ambos son trabajos internos"
        ],
        "x": "Permanencia, herramientas y objetivos separan APT de bandas de ransomware: robo lento de propiedad intelectual sin nota es espionaje; extorsión ruidosa y rápida es e-crime. Nunca fusiones incidentes solo por calendario."
      },
      "59a700c9-071d-494a-a032-f8278c378bde": {
        "a": "Desfiguración hacktivista: restaurar desde estado conocido bueno, revisar endurecimiento web, tratarlo como ataque publicitario y no brecha de datos",
        "q": "El sitio de una universidad es desfigurado con consignas políticas la noche antes de una charla controversial. Sin datos robados, sin rescate. ¿Caracterización y respuesta más defendibles?",
        "wrong": [
          "Ransomware que falló al desplegarse, así que el incidente debe tratarse como brecha completa de datos con notificación formal inmediata, siguiendo el proceso habitual del equipo sin otra verificación previa alguna",
          "Una broma interna para ignorar",
          "Un Estado-nación preparando guerra"
        ],
        "x": "Los hacktivistas quieren audiencia, no activos: la desfiguración es ruidosa por diseño. Restaura, endurece y no sobrerreacciones con respuesta completa de brecha por un grafiti."
      },
      "61c7345c-9232-4150-9731-86d96b114b38": {
        "a": "Abuso interno: acceso legítimo actuando por agravio",
        "q": "Credenciales de un ingeniero usadas a las 3 a. m. desde IP extranjera, sin malware ni correo de phishing; jura nunca viajar. RR. HH. nota que fue pasado por alto para un ascenso el trimestre pasado. ¿Hipótesis a probar primero, más defendible?",
        "wrong": [
          "Un APT estatal con herramientas zero-day que no dejan malware tras de sí en la estación de trabajo del ingeniero afectado por el caso",
          "Fuerza bruta de una botnet",
          "Un correo de phishing que el ingeniero oculta, en uso normal"
        ],
        "x": "Las amenazas internas dejan registros de acceso en vez de malware: credenciales autorizadas, horas raras, datos sin proyecto. Prueba el vector humano antes que el técnico."
      },
      "69373102-128d-4849-95fb-7c92decf528b": {
        "a": "Aislar equipos y software del proveedor, verificar su compromiso fuera de banda y cazar la huella de la actualización",
        "q": "Tres hospitales golpeados el mismo día por ransomware idéntico. Único factor común: mismo proveedor de resonancia, que empujó una «actualización de firmware» ayer. ¿Primer movimiento más defendible?",
        "wrong": [
          "Reinstalar las resonancias desde los últimos medios del proveedor y restaurar los sistemas hospitalarios desde las copias disponibles, y luego documentar la decisión en el ticket de seguimiento del equipo afectado",
          "Pagar el rescate de inmediato",
          "Suponer clic de phishing del personal"
        ],
        "x": "Un tercero compartido golpeando varios clientes es compromiso de cadena de suministro: la actualización firmada es el vector. Contén el acceso del proveedor primero, confirma directo — no por correo, quizá comprometido también."
      },
      "756b85f9-3ce7-41b8-abaf-b175f65652b5": {
        "a": "La infraestructura de actualización misma está comprometida y la clave de firma está quemada",
        "q": "Un distribuidor nota que su servidor de actualizaciones empuja una actualización firmada que nadie escribió. La clave de firma estaba en ese mismo servidor. ¿Conclusión más defendible?",
        "wrong": [
          "Empujar una nueva actualización firmada para reemplazar la mala, porque la firma aún prueba que la actualización viene de ti mismo",
          "La clave está bien porque la actualización está firmada, en la mayoría de los despliegues reales, en esta arquitectura",
          "Culpar a quien entró último al servidor"
        ],
        "x": "Clave de firma en servidor de construcción es punto único de falla: caído el servidor, cada artefacto «firmado» es sospechoso. Revoca la clave y reconstruye el pipeline desde fuentes limpias."
      },
      "8410102b-6152-443b-921e-16dcadf3d828": {
        "a": "Probable C2 abusando de servicio cloud confiable: investigar el proceso y aislar las laptops",
        "q": "Laptops de tus desarrolladores emiten balizas a un dominio de almacenamiento cloud cada 90 segundos con cargas cifradas diminutas. El dominio es servicio legítimo de archivos. ¿Conclusión más defendible?",
        "wrong": [
          "Es el agente de copia sincronizando archivos pequeños; añadir el dominio a la lista blanca del firewall de la empresa entera hoy",
          "Bloquear todo el proveedor cloud",
          "Reinstalar cada laptop hoy"
        ],
        "x": "Los atacantes se ocultan en infraestructura confiable: balizar a servicio legítimo sigue siendo balizar. La reputación del servicio no absuelve la conducta."
      },
      "8c9ed471-00b6-4017-b7d5-e0bea13289c8": {
        "a": "Verificación fuera de banda de datos de pago cambiados, por teléfono a un número conocido",
        "q": "Finanzas recibe factura de proveedor de años, datos bancarios cambiados. El hilo de correo es genuino — el atacante secuestró el buzón del proveedor a mitad de hilo e insertó nuevas instrucciones de transferencia. ¿Control más defendible que lo habría detenido?",
        "wrong": [
          "Filtrado antispam reforzado con protección anti-suplantación en el buzón de finanzas, ajustado para fraude de facturas y transferencias",
          "Responder en el mismo hilo para confirmar los datos nuevos, en condiciones normales de operación, en principio",
          "Exigir firma del director financiero en cada pago"
        ],
        "x": "El compromiso de correo empresarial derrota la verificación por correo porque el canal mismo está poseído. Datos cambiados siempre exigen segundo canal independiente."
      },
      "8e0bff89-c9e6-49b4-866d-4fb029251fd3": {
        "a": "Nunca fusionar redes antes de líneas base de seguridad: aislar, evaluar, remediar, luego conectar",
        "q": "Durante una fusión, la red de la empresa adquirida — topología plana, sin EDR — se conecta a la tuya «temporalmente». Seis semanas después, malware se propaga de su segmento al tuyo. ¿Lección más defendible?",
        "wrong": [
          "Conectar las redes primero y añadir EDR y segmentación después, porque el calendario de fusión no puede deslizarse ni una semana",
          "Las fusiones no pueden asegurarse",
          "Culpar al equipo TI de la empresa adquirida"
        ],
        "x": "Fusiones y adquisiciones son vector mayor porque conexiones «temporales» se vuelven permanentes sin tus controles. Orden de integración: aislar, evaluar, remediar, luego conectar."
      },
      "9e8d9e20-3ba3-4513-9dcf-b356edd78eea": {
        "a": "Tratarlo como smishing contra la flota: avisar a todos los conductores, revisar teléfonos MDM y bloquear el enlace",
        "q": "Conductores de una logística reciben SMS: «Tu ruta cambió, toca para ver» con enlace. Varios tocan en teléfonos personales que también tienen el perfil MDM de la empresa. ¿Respuesta más defendible?",
        "wrong": [
          "Ignorarlo, porque los teléfonos personales están fuera de responsabilidad de TI incluso con el perfil de empresa instalado por sistemas",
          "Decir a los conductores que compren teléfonos nuevos",
          "Bloquear SMS en todos los teléfonos"
        ],
        "x": "El smishing apunta a la persona, y dispositivos personales más trabajo borran el radio de impacto. Respuesta: aviso a toda la flota más verificación MDM — son endpoints gestionados."
      },
      "a5379962-73c3-46a3-a0ae-85a10945a17b": {
        "a": "Técnicas living-off-the-land evaden antivirus por firmas; la detección debe ser conductual",
        "q": "Tras una brecha, forense halla que los atacantes usaron solo herramientas Windows integradas — PowerShell, WMI, PsExec — sin dejar binario de malware. ¿Qué dice eso de la detección?",
        "wrong": [
          "El antivirus es inútil y debe retirarse de cada endpoint para reducir carga en las máquinas de los usuarios finales afectados",
          "Los atacantes deben ser internos",
          "Bloquear PowerShell en todas partes"
        ],
        "x": "Ataques sin binario derrotan por completo defensas por archivos. Si tu detección empieza en «archivo malicioso», los LOLBins pasan directo."
      },
      "b133d1f4-deb6-4c36-b7c6-95eb6ffadf26": {
        "a": "Tratar el foro como watering hole: bloquearlo, barrer cada máquina visitante y avisar al foro",
        "q": "Doce ingenieros de un estudio de juegos reciben malware la misma semana. Cada máquina infectada visitó el mismo foro indie de desarrollo el mes pasado. ¿Respuesta más defendible?",
        "wrong": [
          "Reinstalar solo las doce máquinas infectadas y cerrar el incidente, porque las infecciones ya son conocidas y están delimitadas con precisión",
          "Prohibir todos los foros en la empresa",
          "Sancionar a los ingenieros por navegar"
        ],
        "x": "Un sitio benigno compartido infectando visitantes de una industria es watering hole. El sitio es el vector: bloqueo, barrido de todos los visitantes y aviso — las víctimas eligieron el sitio, los atacantes a las víctimas."
      },
      "beb78b35-0d6c-490f-b127-e3b40ae5f07a": {
        "a": "Acceso y ransomware suelen ser negocios separados: corta el acceso inicial para matar de hambre a ambos, en esta aplicación",
        "q": "Aparece anuncio de corredor de acceso inicial en un foro: «Manufacturera Fortune 500, admin de dominio, 15 k$». Tres semanas después, ransomware en esa manufacturera. ¿Enseñanza más defendible?",
        "wrong": [
          "El corredor de acceso es el autor del ransomware, así que retirar el anuncio del foro detiene el ataque antes de que ocurra de verdad",
          "Los anuncios de foro son rumores",
          "Las manufactureras no pueden defenderse"
        ],
        "x": "El ecosistema ransomware es especializado: corredores venden acceso, afiliados cifran. Matar el acceso inicial (phishing, servicios expuestos, cuentas válidas) mata de hambre toda la cadena."
      },
      "cf89d62f-f9fd-4ca8-a5c2-1940847baf6e": {
        "a": "Aislar la PC, escanear y bloquear los ID de dispositivos USB en toda la flota, recordar que medios hallados van a TI desconectados",
        "q": "Un atacante deja USB infectados etiquetados «Bonos Q3» en tu estacionamiento. Uno aparece conectado en una PC de recepción. ¿Respuesta inmediata más defendible?",
        "wrong": [
          "Prohibir USB en toda la empresa y cerrar el incidente, porque el dispositivo ya fue retirado de la estación de recepción afectada, según el procedimiento estándar aplicado en este tipo de situación común",
          "Sancionar a la recepcionista",
          "Conectar los otros USB para revisarlos"
        ],
        "x": "El cebo juega con la curiosidad: contención del dispositivo conectado, higiene USB en toda la flota y cultura donde los USB hallados se reportan, no se conectan."
      },
      "ed5c8a51-282c-40a0-adf9-d8c75f6460a0": {
        "a": "Explotación externa de servicio remoto expuesto: RDP con contraseña débil",
        "q": "El panel admin de una fintech es brechado. Evidencia: sin correo de phishing, pero portal admin expuesto a Internet con RDP abierto y contraseña débil, primer inicio desde proxy residencial. ¿Conclusión de acceso inicial más defendible?",
        "wrong": [
          "Una campaña de phishing sofisticada aún no encontrada, así que la forense de correo debe continuar con prioridad absoluta antes que todo",
          "Un interno que sabía la contraseña",
          "Un zero-day en el firewall"
        ],
        "x": "Los atacantes toman el camino más fácil: RDP expuesto con credenciales débiles no necesita phishing. La corrección es retirar la exposición y MFA, no más capacitación de correo."
      }
    },
    "summary": "Pistas de atribución, decisiones de acceso inicial y respuesta a vectores en escenarios tipo examen. (Dominio 2.0)",
    "title": "Amenazas y vectores de ataque: escenarios"
  },
  "secplus-malware-scenarios": {
    "cards": {
      "089a408e-ded4-41e4-886d-33a9205f4f1d": {
        "a": "Troyano ladrón de credenciales: tratarlo como compromiso de credenciales",
        "q": "«Optimizador de sistema gratis» descargado por un empleado llama a casa con cookies y contraseñas guardadas. ¿Clasificación y respuesta más defendibles?",
        "wrong": [
          "Software potencialmente no deseado; desinstalarlo y recordar al empleado preguntar antes de instalar herramientas de trabajo nuevas",
          "Freeware que puede conservarse",
          "Nada; las herramientas gratis son seguras, en condiciones normales de operación, en este esquema"
        ],
        "x": "Los troyanos llegan como software querido y luego traicionan al usuario: la respuesta sigue un compromiso de credenciales, no solo desinstalación."
      },
      "1091ac87-6abb-4ca0-b2b8-b414fab48424": {
        "a": "Verificar que el descifrador coincide con tu cepa y probarlo en copias aisladas",
        "q": "Descifrador para la cepa exacta publicado por investigadores (No More Ransom). ¿Primer paso más defendible antes de restaurar?",
        "wrong": [
          "Pagar el rescate de todos modos, más rápido que probar herramienta gratis en cada servidor de la empresa afectado por el ataque",
          "Suponer que descifradores públicos son trampas, en un entorno de producción típico, en el caso presente",
          "Borrar todo y reconstruir"
        ],
        "x": "Descifradores públicos existen para muchas cepas: revisa antes de pagar o reconstruir. Prueba en copias primero, el descifrador equivocado puede dañar archivos."
      },
      "1edf598c-6e85-4aad-92c1-6d44292b6c7f": {
        "a": "Desactivar autorun en toda la flota, escanear y limpiar cada USB compartido, re-limpiar estaciones muerto el vector",
        "q": "Estaciones limpias se reinfectan en horas. Factor común: USB compartido del equipo, carga autorun oculta. ¿Corrección más defendible?",
        "wrong": [
          "Limpiar las estaciones otra vez con escaneo más profundo y monitorearlas otra semana antes de cerrar el incidente en curso ahora",
          "Tirar todos los USB",
          "Confiar en el USB tras un escaneo limpio"
        ],
        "x": "Reinfección significa vector aún vivo: limpiar hosts mientras el USB lleva la carga es trapear con la llave abierta. Mata el vector, luego limpia."
      },
      "342dc0c9-a985-4659-8649-0f5e3214c26b": {
        "a": "Tratar cada credencial tecleada en ese terminal como comprometida y restablecerlas todas",
        "q": "Un terminal compartido de almacén muestra proceso nuevo registrando tecleos. Cincuenta trabajadores lo comparten; alcanza el sistema de inventario. ¿Alcance de respuesta más defendible?",
        "wrong": [
          "Borrar y reconstruir el terminal, luego restablecer solo la contraseña admin usada ahí la semana pasada por el equipo de almacén",
          "Restablecer solo la cuenta de servicio del inventario, en una configuración de producción clásica, en este caso",
          "Dejar de usar terminales compartidos en almacén"
        ],
        "x": "Un keylogger en terminal compartido quema cada credencial tecleada ahí. El radio de impacto son todas las cuentas, no solo la máquina."
      },
      "3d519050-2b34-4035-a020-b09a60a887c9": {
        "a": "Probable wiper, no ransomware: no hay vía de recuperación",
        "q": "La nota de rescate exige pago sin forma de identificar tus archivos, sin chat, sin prueba de descifrado — solo dirección de billetera. ¿Lectura más defendible?",
        "wrong": [
          "Pagar la dirección de billetera y esperar que los atacantes contacten con la clave de descifrado de tus archivos cifrados luego",
          "Suponer ransomware con mal servicio al cliente, en esta aplicación",
          "Negociar por mensajes blockchain"
        ],
        "x": "Operaciones reales de ransomware tienen servicio al cliente; billetera sin ID ni comunicaciones es destrucción disfrazada. Pagar compra literalmente nada."
      },
      "46b9c76c-0446-4afa-8d7d-66ea773339f4": {
        "a": "No involucrarse directo: gerencia, legal y negociadores profesionales deciden, con verificación de sanciones",
        "q": "El director financiero quiere negociar directo con la banda ransomware «para ahorrar honorarios de consultor». ¿Guía más defendible?",
        "wrong": [
          "Dejar al director negociar directo para ahorrar, mientras legal revise cualquier acuerdo antes del pago del rescate exigido por la banda",
          "Tratarlo como regateo ordinario",
          "Pagar de inmediato para terminar"
        ],
        "x": "Negociar rescate es campo minado legal y táctico: riesgo de sanciones, manejo de evidencia y negociadores profesionales existen por una razón. Aficionados pagan más y arriesgan más."
      },
      "46f8bf9e-20bd-4bd2-9cfb-e892d9d020bd": {
        "a": "Tratar el dispositivo como comprometido: revocar sesiones, borrar datos corporativos e imponer MDM",
        "q": "El teléfono personal de un ejecutivo — usado para correo laboral — fue infectado por app «productividad» sideloaded que lee mensajes y ubicación. ¿Respuesta más defendible?",
        "wrong": [
          "Pedir al ejecutivo borrar la app y cambiar su contraseña de correo, luego cerrar el ticket de soporte correspondiente al caso abierto",
          "Borrar todo el teléfono personal, fotos incluidas",
          "No hacer nada, los teléfonos personales no son problema de TI, en condiciones normales de operación, en uso normal"
        ],
        "x": "BYOD hace del dispositivo personal superficie de ataque corporativa. Apps sideloaded con permisos amplios obtienen todo; respuesta: revocación más MDM impuesto."
      },
      "77350077-c7ff-4a52-bf73-d88e0d6b171f": {
        "a": "Bloquear macros desde Internet por política de grupo y detonar adjuntos en sandbox",
        "q": "Adjunto «invoice.docm», al abrirse, lanza PowerShell que descarga carga útil. ¿Corrección empresarial más defendible?",
        "wrong": [
          "Capacitar usuarios a nunca abrir facturas de remitentes desconocidos, y simular phishing cada trimestre completo del año laboral",
          "Desinstalar Microsoft Office",
          "Permitir macros solo de remitentes conocidos"
        ],
        "x": "El malware de macros necesita macros activadas: corrección empresarial por política (bloquear macros de Internet) más detonación, no solo capacitación."
      },
      "8e5f0b4e-4883-40a9-9221-81a74dbc3bd8": {
        "a": "Bomba lógica plantada antes del despido: restaurar, auditar persistencia al salir, revocar acceso el mismo día",
        "q": "Un admin resentido es despedido el viernes. El lunes, la base de nómina está borrada. Registros muestran tarea programada creada hace tres meses por su cuenta. ¿Conclusión y corrección más defendibles?",
        "wrong": [
          "Falla de hardware o almacenamiento coincidiendo con el despido, porque la tarea databa de varios meses antes de los hechos ocurridos",
          "Un atacante aleatorio que halló su contraseña",
          "No pudo prevenirse"
        ],
        "x": "Las bombas lógicas son sabotaje interno diferido: corrección técnica (restaurar, auditar persistencia al salir) y de procedimiento (revocación el mismo día)."
      },
      "a22de697-4d50-457a-8c08-35d9adf50723": {
        "a": "Spyware con exfiltración visual: tratar todo lo visible en pantalla como comprometido",
        "q": "App de protector de pantalla en laptop del CEO graba la pantalla cada 30 segundos y sube a sitio gratuito. ¿Clasificación más defendible?",
        "wrong": [
          "Protector de pantalla inofensivo con actualización automática que sube estadísticas de uso al proveedor de la app instalada en la laptop",
          "Aceptable, porque el CEO lo instaló",
          "No es robo de datos, porque no salieron archivos, para la mayoría de las cargas de trabajo, en este sistema"
        ],
        "x": "Captura de pantalla salta cada control que vigila archivos y tecleos: lo visible es lo robado. Respuesta de compromiso visual completo."
      },
      "b4426780-0955-4d60-a817-67aa615dc4aa": {
        "a": "Troyano de acceso remoto con operador humano: aislar, capturar memoria, rotar credenciales",
        "q": "Una estación de finanzas emite balizas a IP externa cada 120 segundos y alguien claramente nota el tecleo: ventanas abiertas en ausencia del usuario, archivos en orden raro. ¿Conclusión más defendible?",
        "wrong": [
          "Una tarea programada de copia o sincronización que abre archivos en orden fijo y contacta su servidor regularmente cada cierto tiempo",
          "Adware que refresca anuncios con temporizador",
          "La sesión de escritorio remoto del usuario desde casa, en el marco de la operación diaria, en este escenario"
        ],
        "x": "Conducta interactiva — ventanas que se mueven, archivos explorados — significa RAT con operador vivo, no malware automatizado. Aislamiento más forense de memoria, credenciales quemadas."
      },
      "b56475d3-3a9f-4df0-b712-388a3e03b6c2": {
        "a": "Aislar cámaras en VLAN IoT dedicada sin Internet ni LAN más allá del NVR, planear reemplazo, en la configuración habitual",
        "q": "Docenas de cámaras IP de oficina empiezan a escanear la red interna. Firmware antiguo que el proveedor ya no parchea. ¿Respuesta más defendible?",
        "wrong": [
          "Pedir al proveedor actualización de firmware y mantener cámaras en la red corporativa hasta que llegue eventualmente algún día futuro",
          "Ignorarlo; las cámaras no pueden hackearse",
          "Dar Internet a las cámaras para que llamen a casa"
        ],
        "x": "IoT sin parche se vuelve infraestructura de atacante: sin poder corregir firmware, contienes dispositivos. La segmentación es el control compensatorio."
      },
      "b7ec1cb5-24be-460b-a1d2-bd7917b8a2fc": {
        "a": "Adware con conducta spyware: retirarlo en todas partes y tratar datos de navegación como expuestos",
        "q": "PC de marketing lentas y llenas de ventanas, sin datos saliendo de la red. Forense halla adware incluido con herramienta PDF «gratis» — que también registra navegación. ¿Lectura más defendible?",
        "wrong": [
          "Adware inofensivo que solo frena las PC; desinstalar la herramienta PDF cuando haya tiempo disponible para hacerlo con calma",
          "Reinstalar una PC como ejemplo",
          "Bloquear Internet a marketing"
        ],
        "x": "«Solo adware» igual exfiltra: el bundling convierte molestia en recolección de datos. La respuesta sigue el riesgo de datos, no el nivel de molestia."
      },
      "b9f0f3c3-507a-477c-8f78-bae7b77e7aed": {
        "a": "Retirar la extensión en toda la flota por política de navegador, revocar todas las sesiones activas, lista blanca de extensiones después",
        "q": "Extensión de navegador instalada por 200 empleados exporta en silencio cookies de sesión a servidor externo. ¿Respuesta más defendible?",
        "wrong": [
          "Desinstalarla de tu máquina y enviar aviso al personal para retirarla de las suyas lo antes posible durante esta semana laboral, siguiendo el proceso habitual del equipo sin otra verificación previa alguna",
          "Ignorarlo; las extensiones no pueden leer cookies",
          "Cambiar la contraseña Wi-Fi de la oficina"
        ],
        "x": "Cookies de sesión son autenticación: su robo salta contraseñas y MFA. Mata la extensión, mata las sesiones, recupera el catálogo de extensiones."
      },
      "bcc51c77-8f67-453c-9ca6-3c0e3baf4d3d": {
        "a": "No pagar: restaurar desde copias, involucrar legal y autoridades, preparar notificación de brecha",
        "q": "Ransomware golpea, nota: «también tenemos 2 TB de tus datos». Existen copias fuera de línea limpias. ¿Respuesta a la demanda más defendible?",
        "wrong": [
          "Pagar rápido para impedir publicar los 2 TB, luego restaurar desde copias para ahorrar tiempo de descifrado completo de archivos",
          "Publicar los datos tú mismo primero",
          "Borrar las copias por seguridad"
        ],
        "x": "La doble extorsión derrota la defensa «tenemos copias»: los datos ya fueron robados. Pagar no los desroba; notificación y proceso legal hacen el trabajo real."
      },
      "c8810f4d-1b79-41af-a719-b1cd9345ea98": {
        "a": "Detección conductual y heurística vía EDR, más detección de anomalías",
        "q": "Nueva cepa de malware cambia su código en cada infección. Las firmas atrapan 10 % de muestras. ¿Estrategia de detección más defendible?",
        "wrong": [
          "Escribir más firmas más rápido, y compartirlas con la comunidad de inteligencia de amenazas de todo el sector industrial afectado",
          "Abandonar detección y confiar en copias",
          "Bloquear cada ejecutable en cada endpoint, en condiciones normales de operación, en este diseño"
        ],
        "x": "El polimorfismo existe para vencer firmas: la defensa pasa a conducta — árboles de procesos, patrones de red y anomalías indiferentes a los bytes."
      },
      "cbe5fc36-2335-48dd-9d8a-410502a76767": {
        "a": "Inspeccionar subidas por contenido y conducta, sanitizar archivos que cruzan fronteras de confianza",
        "q": "Imágenes en wiki interno contienen datos ocultos exfiltrados por esteganografía. DLP solo ve «subidas de imágenes». ¿Mejora de detección más defendible?",
        "wrong": [
          "Prohibir subidas de imágenes al wiki y confiar en enlaces a biblioteca de imágenes aprobada por el equipo de seguridad interno",
          "Ignorarlo; la esteganografía es un mito",
          "Apagar DLP, porque perdió las subidas"
        ],
        "x": "La esteganografía derrota DLP por tipo: defensa conductual — quién sube cuánto a dónde — más sanitizar archivos que cruzan fronteras de confianza."
      },
      "d57652d6-ef67-4441-be0b-d9da8b66e3ca": {
        "a": "Rootkit a nivel kernel: arrancar desde medio conocido bueno o reinstalar desde oro",
        "q": "Un servidor infectado reaparece tras cada limpieza: procesos ocultos del Administrador de tareas, antivirus desactivado al arrancar, escaneo «limpio» sin hallazgos. ¿Conclusión más defendible?",
        "wrong": [
          "Correr un escaneo antivirus fuera de línea más profundo desde las propias herramientas del servidor infectado y poner en cuarentena hallazgos",
          "Declarar el servidor limpio tras el último escaneo, en un entorno de producción típico, en este despliegue",
          "Reiniciarlo y monitorear"
        ],
        "x": "Los rootkits subvierten el propio sistema operativo: cada herramienta en el sistema infectado puede mentirte. La confianza debe venir de fuera del entorno comprometido."
      },
      "daa6b717-d59c-4eec-809e-5afeecd516b8": {
        "a": "Malware POS raspador de memoria: aislar terminales, involucrar marcas de tarjetas y forense, reconstruir desde imágenes conocidas buenas",
        "q": "Terminales de punto de venta de tres tiendas envían datos de tarjetas a servidor desconocido. El malware raspa RAM, escaneos de disco no hallan nada. ¿Respuesta más defendible?",
        "wrong": [
          "Tratarlo como fallo de red y reiniciar terminales, porque los escaneos de disco no hallaron malware en ellos durante la revisión, y luego documentar la decisión en el ticket de seguimiento del equipo afectado",
          "Borrar un terminal como prueba",
          "Seguir vendiendo y monitorear el tráfico"
        ],
        "x": "Raspadores RAM viven para el momento del paso de tarjeta: forense de disco halla poco, respuesta por aislamiento, notificación a marcas y reconstrucción — más P2PE para reducir alcance futuro."
      },
      "e44c8317-9c03-407a-83d9-c9a1605f11af": {
        "a": "Los adversarios cronometran equipos esqueleto: preautorizar contención y probar escalación fuera de horario",
        "q": "Ransomware detona viernes 6 p. m. en fin de semana festivo. Analista de guardia solo, firma IR bajo contrato responde lento. ¿Lección de preparación más defendible?",
        "wrong": [
          "Fines de semana festivos son bastante raros para que personal de horario laboral y el contrato cubran el riesgo real existente siempre",
          "Un analista basta para cualquier fin de semana",
          "Los planes solo deben cubrir horario laboral"
        ],
        "x": "El momento es táctica: supone ataques cuando estás más delgado. Preautorización de contención y comunicaciones de respaldo probadas hacen funcionar el plan viernes 6 p. m."
      },
      "e4b3117a-6094-43f3-9ab8-328e03e20e40": {
        "a": "Malware sin archivo en memoria: capturar memoria y apoyarse en detección conductual",
        "q": "Un endpoint muestra conducta maliciosa — conexiones salientes, hilos inyectados — pero cada escaneo antivirus sale limpio y no hay archivo malicioso en disco. ¿Conclusión más defendible?",
        "wrong": [
          "Un falso positivo del EDR, porque una infección real dejaría un archivo que al menos un motor antivirus marcaría tarde o temprano",
          "Reinstalar Windows por seguridad y cerrar el caso, en condiciones ordinarias de operación, en este escenario",
          "Reemplazar el antivirus por otro proveedor"
        ],
        "x": "El malware sin archivo vive en RAM y procesos legítimos: sin archivo, sin firma. Adquisición de memoria más detección conductual es la única vía."
      },
      "e8a02c72-65be-41c7-bd82-4e0526b4f52e": {
        "a": "Cryptojacking: los atacantes minan en tu cómputo",
        "q": "VM cloud muestran 100 % CPU a las 3 a. m. sin cambio de carga, factura se dispara. Sin exfiltración hallada. ¿Conclusión más defendible?",
        "wrong": [
          "El proveedor cloud sobrecobra un problema de vecino ruidoso en el host compartido entre varios clientes de la misma plataforma cloud",
          "Las VM son demasiado pequeñas y necesitan redimensionarse",
          "Minar es legal, así que puede ignorarse, en los hechos"
        ],
        "x": "Cómputo robado es monetización silenciosa: sin robo de datos, solo tu factura. Respuesta: expulsión más hallar la entrada, alertas de facturación como detección."
      },
      "f8acad32-f9aa-44a0-8cd4-251df0ad05a5": {
        "a": "Persistencia a nivel firmware: reflashear desde medio del proveedor o reemplazar hardware",
        "q": "Escaneo de firmware UEFI marca módulo desconocido. La máquina fue «limpiada» dos veces reinstalando el sistema, la persistencia vuelve. ¿Conclusión más defendible?",
        "wrong": [
          "Reinstalar el sistema una tercera vez, esta vez con cifrado de disco completo activado antes del primer arranque del sistema operativo",
          "El firmware no puede infectarse",
          "Restaurar el sistema desde copia del mes pasado"
        ],
        "x": "Persistencia bajo el sistema sobrevive cada reinstalación: corrección por reflasheo de firmware desde medio confiable o reemplazo de hardware, más revisión de cadena de suministro."
      },
      "fc049267-fdbc-49ec-8c98-10b41d11f263": {
        "a": "Las copias deben estar realmente aisladas: fuera de línea o inmutables, credenciales separadas",
        "q": "Ransomware golpea, pero copias «fuera de línea» también están cifradas — servidor de copias unido al dominio y alcanzable. ¿Lección más defendible?",
        "wrong": [
          "Las copias no protegen contra ransomware, el dinero estaría mejor en prevención y ciberseguro para toda la empresa afectada siempre",
          "Pagar el rescate la próxima vez",
          "Ocultar el servidor de copias en la misma red"
        ],
        "x": "El ransomware caza copias primero. «Fuera de línea» aún alcanzable por red no está fuera de línea. Inmutabilidad y credenciales separadas son los controles reales."
      },
      "fe5c8e76-d747-4d49-aeb0-5b13546d6e8f": {
        "a": "Segmentar la red para detener propagación lateral (bloquear SMB entre hosts), luego limpiar",
        "q": "Un gusano se propaga por tus compartidos SMB: paciente cero, una laptop; ahora 40 máquinas infectadas, cada una infectando otras sin acción de usuario. ¿Respuesta inmediata más defendible?",
        "wrong": [
          "Limpiar las 40 máquinas infectadas por turno con la herramienta EDR, empezando por el paciente cero, mientras la red sigue activa",
          "Escribir a todos que dejen de abrir adjuntos",
          "Apagar el router de Internet"
        ],
        "x": "Los gusanos se autopropagan por la red: limpiar hosts uno a uno en red plana solo los reinfecta. Detén la propagación en la capa de red primero."
      }
    },
    "summary": "Identificar malware por su comportamiento y elegir la respuesta en escenarios tipo examen. (Dominio 2.0)",
    "title": "Escenarios de malware e intrusión"
  },
  "secplus-social-web-scenarios": {
    "cards": {
      "03714618-667c-4e2e-8f13-e9fade088f99": {
        "a": "Hacer el flujo ambiguo (mismo mensaje en ambos casos) y limitarlo",
        "q": "Atacantes usan tu flujo «olvidé mi usuario» para cosechar qué correos tienen cuentas, luego apuntan a esos usuarios con phishing. ¿Corrección más defendible?",
        "wrong": [
          "Conservar mensajes serviciales, los usuarios los hallan útiles, y añadir CAPTCHA tras tres intentos en el flujo de recuperación",
          "Ignorarlo; la enumeración es inofensiva, en un entorno de producción típico, por este medio",
          "Retirar el flujo de usuario olvidado"
        ],
        "x": "Mensajes de error serviciales son reconocimiento: el patrón seguro no confirma nada mientras sirve a usuarios legítimos por correo."
      },
      "05b3d76b-db98-4fdc-9b60-aa48cc7132df": {
        "a": "Página de phishing cosechadora de credenciales: cerrarla, reportarla y, si se ingresó algo, restablecer credenciales y vigilar fraude",
        "q": "El gestor de contraseñas de una página de inicio se niega a autocompletar, la URL es yourb4nk.com y la página pide tu número completo de tarjeta «para verificación». ¿Conclusión más defendible?",
        "wrong": [
          "El gestor está desactualizado; actualizarlo e ingresar los datos manualmente en el formulario de la página de inicio mostrada, y luego documentar la decisión en el ticket de seguimiento del equipo afectado",
          "Ingresar los datos, el sitio se ve bien",
          "Suponer que es el sitio nuevo del banco"
        ],
        "x": "Los gestores de contraseñas son detectores de phishing: negativa a autocompletar más dominio parecido más sobrecolección de datos es la firma completa."
      },
      "092a56eb-6de4-4984-aa6b-14f2b8dd2959": {
        "a": "Tratarlo como spear phishing: no hacer clic, verificar por el portal real y reportarlo",
        "q": "Tu directora financiera recibe correo idéntico a notificación del portal del consejo, con su nombre, fecha real de reunión y enlace «ver documentos» a dominio parecido. ¿Respuesta más defendible?",
        "wrong": [
          "Hacer clic en el enlace, porque la fecha real de reunión y su nombre muestran que vino del proveedor del portal del consejo",
          "Reenviarlo a todo el consejo como aviso",
          "Responder preguntando si es legítimo"
        ],
        "x": "El spear phishing arma el contexto real: cuanto más exactos los detalles, más sospechoso el enlace. La verificación debe usar canal que el atacante no controle."
      },
      "161a785a-e98e-4013-894b-fab097b5434c": {
        "a": "Hacer el canje atómico del lado servidor (restricción de base de datos o transacción)",
        "q": "Un código de cupón puede aplicarse dos veces con doble clic rápido en «canjear», dando doble crédito. ¿Corrección más defendible?",
        "wrong": [
          "Desactivar doble clic en el botón canjear en JavaScript y mostrar indicador de carga mientras se procesa la solicitud enviada",
          "Ignorarlo; los cupones valen poco",
          "Bloquear usuarios que hacen clic rápido"
        ],
        "x": "Condiciones de carrera explotan la brecha entre verificar y usar: solo operaciones atómicas del lado servidor la cierran. Correcciones del cliente son decoración."
      },
      "3631d618-f6a1-42bf-863a-406074c32539": {
        "a": "Validar contenido del lado servidor, guardar subidas fuera de raíz web y nunca ejecutar el directorio de subidas",
        "q": "Subida de archivo acepta «.jpg» sin revisar contenido; atacantes suben webshells renombrados a .jpg. ¿Corrección más defendible?",
        "wrong": [
          "Bloquear subidas .jpg y aceptar solo archivos .png, revisados por el navegador del usuario antes de subirlos al servidor web",
          "Renombrar subidas aleatoriamente",
          "Confiar en la extensión del archivo"
        ],
        "x": "Revisiones de extensión son teatro: corrección con validación de contenido más ubicación de subida no ejecutable y no accesible por web."
      },
      "36b58c85-6557-4a15-aeff-c8f3476cf284": {
        "a": "Credential stuffing con pares brechados, bajo umbrales de bloqueo: imponer MFA y limitación conductual",
        "q": "Atacantes prueban miles de pares usuario/contraseña de una filtración contra tu VPN: 3 intentos por usuario, IP rotando. Los bloqueos nunca se disparan. ¿Respuesta más defendible?",
        "wrong": [
          "Password spraying: bajar el umbral de bloqueo a un intento fallido para cada cuenta VPN de toda la empresa desde ahora mismo",
          "Esperar; los bloqueos eventualmente lo atraparán",
          "Tratar registros VPN como ruido"
        ],
        "x": "Pares brechados probados pocas veces es credential stuffing (spraying prueba pocas contraseñas comunes contra muchas cuentas). Ambos quedan bajo umbrales por diseño; todo éxito en la ventana es compromiso."
      },
      "3834a12a-294a-4cd0-9a33-6786e7ba6635": {
        "a": "Consultas parametrizadas en todas partes: separar código de datos en el driver de base de datos",
        "q": "App legacy concatena entrada de usuario en SQL: admin' OR '1'='1' -- inicia como admin. ¿Corrección permanente más defendible?",
        "wrong": [
          "Escapar comillas en entrada de usuario con filtro de lista negra y poner un WAF frente a la página de inicio de la app legacy",
          "Aceptar el riesgo porque la app es legacy",
          "Prohibir la palabra OR en entradas"
        ],
        "x": "Inyección es falla de frontera código/datos: parámetros imponen la frontera estructuralmente, listas negras y escape son saltables."
      },
      "41d3217f-26b0-4987-8b90-70962c5f3d4d": {
        "a": "Verificar identidad con factor que el atacante no puede tener, como devolución de llamada al número en archivo",
        "q": "Un atacante llama a soporte con nombre, ID y nombre del gerente de un empleado — todo de LinkedIn — y pide restablecer contraseña «porque mi teléfono murió». ¿Procedimiento más defendible?",
        "wrong": [
          "Restablecerla, porque quien llama sabía el ID del empleado y el nombre del gerente, que solo el personal conocería normalmente",
          "Pedir el apellido de soltera de su madre",
          "Restablecerla y avisar al gerente después"
        ],
        "x": "El pretexto ensambla hechos públicos en historia convincente. La verificación de soporte debe apoyarse en secretos o confirmación fuera de banda, nunca hechos googleables."
      },
      "4ea35d51-4ad5-4f34-881b-70fc98153385": {
        "a": "Revocar y rotar la clave de inmediato, auditar todo uso en esa ventana por fraude y añadir escaneo de secretos en CI",
        "q": "Clave API de tu procesador de pagos hallada en repo público de GitHub, commit hace 8 meses. ¿Respuesta más defendible?",
        "wrong": [
          "Borrar el repositorio, lo que retira la clave de GitHub y termina la exposición de la clave API del procesador de pagos afectado",
          "Ignorarlo, porque la clave es vieja",
          "Hacer privado el repositorio"
        ],
        "x": "Clave pública es clave comprometida: la ventana de exposición exige rotación más auditoría de uso, y la prevención impide que secretos lleguen al repo mediante escaneo."
      },
      "5261037b-d5b2-410f-aee2-4bd638e5cc70": {
        "a": "No conectarlo: entregarlo a TI para inspección en aislamiento",
        "q": "USB etiquetado «Revisión salarial 2026» hallado en el vestíbulo. Un becario quiere conectarlo para «ver de quién es». ¿Respuesta más defendible?",
        "wrong": [
          "Conectarlo a laptop de repuesto fuera de red, para ver de quién es y devolverlo a su dueño legítimo después de revisarlo",
          "Devolverlo a RR. HH. sin abrir",
          "Abrirlo en una Mac, que no se afecta, en un entorno de producción típico, para este fin"
        ],
        "x": "El cebo convierte curiosidad en acceso inicial. Regla absoluta: medios hallados nunca tocan máquina de producción; TI los inspecciona en aislamiento."
      },
      "56f72092-cb2c-48d3-8053-d4ba08924b11": {
        "a": "Regenerar el ID de sesión al iniciar sesión",
        "q": "Enlace de restablecimiento permite a cualquiera fijar valor de cookie de sesión antes de iniciar, conservando esa sesión tras iniciar. ¿Corrección más defendible?",
        "wrong": [
          "Acortar el tiempo de sesión a cinco minutos para que toda sesión plantada expire rápido antes de poder usarse en el sistema",
          "Hacer sesiones más largas (en un uso corriente)",
          "Pedir a usuarios borrar sus cookies, en esta configuración"
        ],
        "x": "Fijación de sesión planta la sesión antes de autenticar para que el atacante ya la tenga: corrección emitiendo ID de sesión fresco al iniciar."
      },
      "575d025e-d309-4f24-bd33-8788e9c9f16f": {
        "a": "XXE: el parser resuelve entidades externas, desactivarlas y tratar subidas como hostiles",
        "q": "Subida de factura XML dispara conexiones salientes a endpoints internos de metadatos. ¿Conclusión y corrección más defendibles?",
        "wrong": [
          "Poner la IP de metadatos en lista blanca para que el parser la alcance seguro, y registrar cada solicitud que haga el parser",
          "XML es seguro; investigar la red en su lugar",
          "Retirar la función de subida"
        ],
        "x": "Parsers XML con entidades externas se vuelven motores SSRF: en cloud, ese camino lleva a credenciales de instancia. Desactiva XXE y trata subidas como hostiles."
      },
      "6d743ef1-b0fc-41ed-938c-21c2e69ce6a0": {
        "a": "Fijar X-Frame-Options/DENY o frame-ancestors y exigir tokens anti-CSRF en acciones que cambian estado",
        "q": "Panel admin puede ser iframed por cualquier sitio, y página tramposa engaña admins a hacer clic en botones ocultos «borrar usuario». ¿Corrección más defendible?",
        "wrong": [
          "Capacitar admins a revisar elementos ocultos antes de hacer clic en cualquier cosa del panel de administración de la aplicación",
          "Dejarlo; encuadrar es una función",
          "Mover el panel admin a URL oculta"
        ],
        "x": "Clickjacking abusa del navegador autenticado del usuario: niega encuadre y exige tokens por acción para que solicitudes forjadas fallen incluso encuadradas."
      },
      "72b9ea05-3bb7-4a1e-bffb-0bc1f5a815fc": {
        "a": "Prohibir herramientas de acceso remoto no autorizadas en todo dispositivo que toque la red, auditar qué expuso e imponer cumplimiento de endpoint antes de acceso VPN",
        "q": "Laptop de contratista, usada en tu VPN, corre herramienta de acceso remoto que instaló «por conveniencia». ¿Respuesta de política más defendible?",
        "wrong": [
          "Permitir herramientas que contratistas hallen convenientes, mientras se instalen desde el sitio oficial del proveedor de la herramienta, según el procedimiento estándar aplicado en este tipo de situación común",
          "Confiar en contratistas para gestionar sus dispositivos",
          "Confiar en que la VPN hace seguro el dispositivo"
        ],
        "x": "Herramientas de acceso remoto en la sombra son puertas traseras no gestionadas: corrección con política más aplicación técnica — endpoints no conformes no obtienen VPN."
      },
      "79076253-1c5b-4c31-8d59-234869fa4015": {
        "a": "Codificar la reflexión en la salida y añadir Content-Security-Policy",
        "q": "Tu caja de búsqueda refleja la consulta en la página sin codificar, y enlace tramposo hace saltar alerta en navegadores de víctimas. ¿Corrección más defendible?",
        "wrong": [
          "Añadir CAPTCHA a la caja de búsqueda para que ataques automatizados no puedan enviar consultas tramposas al sitio web público",
          "Dejarlo; solo muestra una alerta, para la mayoría de las cargas de trabajo, sobre esta base",
          "Retirar la caja de búsqueda"
        ],
        "x": "XSS reflejado necesita clic de víctima, pero los clics ocurren: codifica salida en el sumidero y superpone CSP como defensa en profundidad."
      },
      "801bb10f-663b-4eee-ab50-10b7be5aa2f4": {
        "a": "Imponer autorización del lado servidor en cada acceso a objeto",
        "q": "Cambiar /invoice?id=1042 a id=1043 muestra factura de otro cliente. ¿Corrección más defendible?",
        "wrong": [
          "Cambiar a ID de factura aleatorios largos para que nadie adivine el número de otro cliente del sistema de facturación usado",
          "Ocultar los ID de la URL",
          "Dejarlo; los clientes no adivinarán ID, en el marco de la operación diaria, en principio"
        ],
        "x": "IDOR es autorización faltante, no autenticación: el usuario está conectado, solo mira datos ajenos. Cada recuperación de objeto debe verificar propiedad."
      },
      "88bfd7b6-4924-4b02-a909-d127a8759407": {
        "a": "Colgar y llamar al banco al número publicado",
        "q": "El CEO recibe llamada del «departamento de fraude del banco» sobre «transferencias sospechosas», presionado a aprobar una «reversión» de inmediato. ¿Política más defendible?",
        "wrong": [
          "Aprobarlo, porque quien llama conoce los datos de la cuenta y el equipo de fraude del banco suele tener razón en estas alertas",
          "Pedir primero el ID de empleado de quien llama",
          "Devolver llamada al número que dio quien llama"
        ],
        "x": "Whaling más vishing fabrican autoridad y urgencia. La defensa siempre es la misma: terminar el contacto y restablecerlo por canal confiable."
      },
      "a2a1878f-e95c-42fc-b860-87c382ea8d9a": {
        "a": "Limitar solicitudes de restablecimiento, avisar a usuarios del patrón y capacitar a soporte que inundación seguida de llamadas «serviciales» es ataque coordinado",
        "q": "Atacantes ordenan restablecimientos de contraseña para cientos de usuarios a la vez, inundando buzones y soporte — luego llaman fingiendo ser TI «ayudando con los correos de restablecimiento». ¿Respuesta más defendible?",
        "wrong": [
          "Tratar inundaciones como normales y restablecer la contraseña de cualquiera que llame a soporte técnico de la empresa afectada hoy, e informando a las partes interesadas en la próxima reunión de seguimiento",
          "Ayudar a cada llamante que mencione los correos de restablecimiento",
          "Desactivar restablecimientos de contraseña"
        ],
        "x": "La inundación es la preparación: usuarios desbordados más llamante «servicial» igual a entrega de credenciales. Limitación más conciencia del patrón rompe la jugada."
      },
      "a77f61af-2f20-4ce8-a6ac-9a827cafc43b": {
        "a": "Exigir POST con tokens anti-CSRF en todas las acciones que cambian estado",
        "q": "Acción que cambia estado (cambiar correo) ocurre vía GET sin token. Enlace malicioso la dispara para usuarios conectados. ¿Corrección más defendible?",
        "wrong": [
          "Conservar GET para cambios pequeños pero registrar cada solicitud para poder revertir cambios si es necesario después del hecho",
          "Confiar en que usuarios no hagan clic en enlaces desconocidos, en condiciones normales de operación",
          "Cerrar sesión de usuarios más rápido"
        ],
        "x": "CSRF cabalga el navegador autenticado de la víctima: corrección con tokens en cada mutación más disciplina de método HTTP que hace GET seguro."
      },
      "aa67b18d-ae0a-4713-88a2-51ccf6233c25": {
        "a": "Nunca escanear códigos QR no solicitados para pagos: pagar por el sitio oficial",
        "q": "Multas de estacionamiento aparecen en parabrisas con código QR para «pagar la multa». El QR lleva a página de pago que también instala perfil malicioso. ¿Guía más defendible?",
        "wrong": [
          "Escanearlo pero verificar que la página usa HTTPS y muestra candado antes de pagar la multa indicada en el parabrisas del auto",
          "Tratar códigos QR impresos como seguros",
          "Pagar en efectivo a la persona cercana"
        ],
        "x": "El quishing oculta la URL maliciosa tras píxeles: no puedes pasar el cursor sobre un QR. Demandas de pago QR no solicitadas se verifican por canales oficiales, nunca escaneando."
      },
      "ad57182c-9344-419e-a31f-c2b608b4a450": {
        "a": "Devolver «credenciales inválidas» genérico en ambos casos y añadir limitación de velocidad más detección de anomalías en el endpoint de inicio, en este despliegue",
        "q": "Tu formulario de inicio devuelve distinto «usuario no encontrado» y «contraseña incorrecta», y atacantes enumeran cuentas válidas. ¿Corrección más defendible?",
        "wrong": [
          "Conservar mensajes detallados por usabilidad, y bloquear cuentas tras cinco intentos fallidos de inicio de sesión en el servicio, siguiendo el proceso habitual del equipo sin otra verificación previa alguna",
          "Ignorarlo; la enumeración no es riesgo real",
          "Ocultar la URL de la página de inicio"
        ],
        "x": "Mensajes de error distintos son oráculo de enumeración de cuentas. Errores genéricos más limitación cierran la fuga de información sin dañar usuarios reales."
      },
      "d629cb56-dfeb-4eb9-9333-2124d67e4bf0": {
        "a": "Avisar a la empresa, bloquear dominios y recordar que transportistas nunca piden credenciales por texto",
        "q": "Empleados reciben textos sobre «paquete no entregado» con enlace de rastreo. El enlace lleva a página cosechadora imitando al transportista. ¿Respuesta más defendible?",
        "wrong": [
          "Tocar el enlace para ver qué paquete es, sin ingresar ninguna contraseña en la página que se abrirá luego en el navegador",
          "Ignorarlo como spam ordinario",
          "Responder STOP para cancelar"
        ],
        "x": "El smishing explota eventos rutinarios. Respuesta organizacional: aviso difundido más bloqueo de dominios; regla individual: textos de entrega nunca necesitan tu contraseña."
      },
      "e559b941-3eaf-4539-9c2d-51c7e5c60f92": {
        "a": "Verificar nombre de red con organizadores, VPN siempre, tratar todo portal cautivo que pida credenciales corporativas como hostil hasta verificar",
        "q": "Asistentes a tu conferencia industrial hallan la página de inicio Wi-Fi del evento reemplazada por falsa convincente que cosecha credenciales. ¿Guía más defendible para el personal?",
        "wrong": [
          "Usar el Wi-Fi del evento normal, los organizadores revisan sus redes, e ingresar credenciales solo en páginas HTTPS con candado, según el procedimiento estándar aplicado en este tipo de situación común",
          "Usar solo datos celulares y nunca conectarse a Wi-Fi",
          "Iniciar sesión como todos"
        ],
        "x": "Evil-twin y phishing de portal prosperan en eventos: corrección con VPN por defecto más regla permanente de que credenciales corporativas nunca van a portales no verificados."
      },
      "e681753f-e72d-4817-b6ef-72ceee9ee6aa": {
        "a": "Dejar de confiar en estado del cliente: sesiones del lado servidor con cookie de ID de sesión aleatorio",
        "q": "Tu app serializa estado de sesión en cookie firmada pero no cifrada, y atacantes manipulan roles. ¿Corrección más defendible?",
        "wrong": [
          "Cifrar la cookie además de firmarla, para que atacantes ya no puedan leer ni cambiar los valores de rol almacenados dentro",
          "Firmar la cookie con clave más larga",
          "No hacer nada; cookies firmadas no se manipulan"
        ],
        "x": "Estado de cliente firmado aún permite reproducir y sondear: corrección con sesiones del lado servidor donde la cookie es solo identificador aleatorio."
      },
      "ff596a54-6574-448d-9b2f-6e6193710e65": {
        "a": "XSS almacenado con impacto de secuestro de sesión: codificar salida, endurecer cookies y limpiar cargas almacenadas",
        "q": "Campo de ticket de soporte refleja entrada de cliente en navegadores de agentes sin escapar, y ticket de atacante corre script en sesión de admin. ¿Clasificación y corrección más defendibles?",
        "wrong": [
          "Error de visualización del visor de tickets que solo afecta formato; corregirlo en la próxima versión del producto de software",
          "Decir a agentes no abrir tickets nuevos",
          "Self-XSS que solo afecta al atacante"
        ],
        "x": "XSS almacenado convierte tu app en entrega del atacante: cada visitante es víctima. Codificación de salida más cookies endurecidas contiene; luego limpia cargas almacenadas."
      }
    },
    "summary": "Variantes de phishing, ataques a credenciales y explotación web en escenarios tipo examen. (Dominio 2.0)",
    "title": "Escenarios de ingeniería social y ataques a aplicaciones"
  },
  "secplus-vuln-scenarios": {
    "cards": {
      "12783f9c-4e24-40d1-87af-a05a4b31051d": {
        "a": "Actualizar la cadena de dependencias de inmediato y añadir SCA a CI para que bibliotecas vulnerables no fusionen",
        "q": "Escaneo de composición de software halla CVE crítico en biblioteca de registro enterrada tres dependencias en tu app insignia. ¿Respuesta más defendible?",
        "wrong": [
          "Tratarlo como problema del mantenedor de la biblioteca, porque está tres dependencias adentro y no es tu código propio",
          "Esperar el próximo ciclo de versión",
          "Retirar todo registro de la app"
        ],
        "x": "Tu app hereda vulnerabilidades de sus dependencias: corrección con actualización ahora más escaneo de composición automatizado en el pipeline."
      },
      "2edc29f4-fc1e-4cfb-bb05-fdd68886230d": {
        "a": "Escanear en ventanas de mantenimiento con intensidad limitada, más escaneo por agente para hosts frágiles",
        "q": "Escaneos de vulnerabilidades siguen tumbando el sistema legacy de pedidos en horario laboral. ¿Postura de escaneo más defendible?",
        "wrong": [
          "Eximir el sistema legacy de pedidos del escaneo y registrarlo como riesgo aceptado por la empresa de forma permanente siempre",
          "Escanearlo más agresivamente",
          "Dejar de escanearlo por completo"
        ],
        "x": "Escaneo disruptivo se salta, y activos saltados quedan vulnerables: corrección con métodos más suaves y mejores ventanas, no exenciones."
      },
      "3217bb72-347e-4fae-9014-0c2ac1ba35c2": {
        "a": "Cambiar todos los defectos por gestión centralizada, escanear restantes y añadir revisiones de credenciales por defecto al aprovisionamiento, en condiciones normales",
        "q": "Prueba de penetración halla credenciales por defecto en 200 impresoras y cámaras. ¿Corrección de programa más defendible?",
        "wrong": [
          "Cambiar credenciales de los dispositivos usados por los probadores, y pedirles re-probar solo esos dispositivos precisamente ahora, e informando a las partes interesadas en la próxima reunión de seguimiento",
          "Ignorarlo; impresoras y cámaras son bajo riesgo",
          "Dejar de permitir probar dispositivos IoT"
        ],
        "x": "Un hallazgo de credenciales por defecto nunca es único: corrección en toda la flota más control de aprovisionamiento para que no recurra."
      },
      "4eec2b48-d6a5-4872-a7c2-2e057dafd36d": {
        "a": "Desactivar protocolos y cifrados débiles, probar compatibilidad de clientes por etapas y monitorear ruptura",
        "q": "Servidor negocia 3DES y TLS 1.0 con clientes. ¿Corrección más defendible?",
        "wrong": [
          "Mover el servidor a TLS 1.1 con cifrados fuertes, lo que retira la exposición 3DES y TLS 1.0 de los clientes conectados",
          "Dejarlo; cifrados débiles están bien internamente",
          "Suponer que clientes se adaptarán en silencio"
        ],
        "x": "Negociación de protocolo deja a atacantes elegir la opción más débil: corrección retirando opciones débiles del lado servidor, despliegue por etapas para clientes legacy."
      },
      "549b4662-6d10-463d-b5d0-ea597b7e4eb7": {
        "a": "El programa optimiza victorias fáciles: seguir envejecimiento y métricas ponderadas por exposición",
        "q": "Tiempo medio de remediación de críticos subió de 9 a 41 días en dos trimestres, mientras conteos de tickets cerrados se ven geniales. ¿Lectura más defendible?",
        "wrong": [
          "El programa mejora, porque el conteo de tickets cerrados es la mejor medida del trabajo de remediación de los equipos involucrados",
          "Las métricas no importan",
          "El equipo de remediación es demasiado lento y necesita reemplazo, en el marco de la operación diaria, para esta aplicación"
        ],
        "x": "Cuando MTTR sube mientras cierres se ven bien, el equipo cierra hallazgos fáciles. La gerencia necesita envejecimiento y métricas ponderadas por exposición, no conteos."
      },
      "5eee3dd8-d837-4d89-9695-82ec9faa3f54": {
        "a": "Rotar credenciales de inmediato, acotar las nuevas a privilegio mínimo, auditar uso y mover secretos a bóveda con escaneo CI anti-recurrencia",
        "q": "Escaneo halla credenciales de base de datos codificadas en app móvil enviada a 50.000 usuarios. ¿Respuesta más defendible?",
        "wrong": [
          "Rotar credenciales con la próxima versión de la app, para que usuarios reciban corrección y credenciales nuevas juntas en una actualización, siguiendo el proceso habitual del equipo sin otra verificación previa alguna",
          "Aceptar que es tarde una vez enviada la app",
          "Suponer que nadie descompilará la app"
        ],
        "x": "Secretos enviados son secretos públicos: rotación primero, pero la ventana exige auditoría de uso, y la prevención impide que secretos se compilen en la app."
      },
      "6db07baa-bbe1-42fd-9786-41798357e3c0": {
        "a": "Aceptación formal de riesgo con vencimiento de 30 días y monitoreo compensatorio",
        "q": "Hallazgo crítico afecta sistema a dar de baja en 30 días; corrección cuesta 80 k$ y caída de fin de semana. ¿Decisión más defendible?",
        "wrong": [
          "Gastar los 80 k$ y tomar la caída de fin de semana, porque un hallazgo crítico siempre debe corregirse sin ninguna excepción",
          "Ignorarlo en silencio hasta dar de baja",
          "Tratar dar de baja como exención automática, en un entorno de producción típico, en esta aplicación"
        ],
        "x": "Aceptación de riesgo es decisión con papeles y vencimiento, no encogerse de hombros. Dar de baja a tiempo es la remediación; la aceptación cubre la brecha."
      },
      "75de101a-9c26-4894-bf07-aeb9ed8afb0f": {
        "a": "Comparación en tiempo constante y manejo uniforme de respuesta para usuarios válidos e inválidos",
        "q": "Tu API de inicio responde 2 ms más rápido para usuarios válidos que inválidos, y atacantes lo cronometran. ¿Corrección más defendible?",
        "wrong": [
          "Añadir retraso aleatorio hasta 50 ms a cada respuesta para que la diferencia de 2 ms se pierda en el ruido de la red",
          "Ignorarlo; 2 ms no puede medirse por Internet",
          "Tratarlo como canal lateral teórico"
        ],
        "x": "Diferencias de tiempo son información: corrección haciendo ambos caminos de código igual de costosos, más errores genéricos y limitación habituales."
      },
      "78e293ac-6911-4b33-aff9-695696437cb6": {
        "a": "Parchear la plataforma de copias primero, luego probar integridad de copias restaurando",
        "q": "Vulnerabilidad hallada en el propio software de copias, con acceso admin a cada trabajo de copia. ¿Respuesta más defendible?",
        "wrong": [
          "Tratarlo como baja prioridad, porque las copias están separadas de producción y no están expuestas a Internet desde fuera",
          "Dejarlo al proveedor de copias",
          "Air-gap del software de copias"
        ],
        "x": "Infraestructura de copias es la joya de la corona: falla ahí amenaza la recuperación misma. Parchearla, luego probar que copias siguen confiables restaurando."
      },
      "994a9ede-5ca2-41f3-a0d5-77b3ed8cf708": {
        "a": "Aislarla en segmento clínico dedicado con solo tráfico requerido, monitorear el segmento y documentar excepción con fecha de revisión",
        "q": "Estación junto a resonancia corre Windows 7, sin parche, en red clínica. ¿Postura más defendible?",
        "wrong": [
          "Actualizarla a Windows 11 de todos modos y pedir al proveedor de resonancia soportar el nuevo sistema después de actualizar, según el procedimiento estándar aplicado en este tipo de situación común",
          "Air-gap y mover archivos por USB para siempre",
          "Confiar en el firewall perimetral"
        ],
        "x": "Sistemas médicos sin parche reciben trato estándar: microsegmentación, tráfico en lista blanca, monitoreo y excepción de riesgo fechada — no esperanza."
      },
      "9b3008b9-87e2-4617-a474-7fb0871eff9f": {
        "a": "Falso positivo de datos de escaneo viejos o detección de versión: verificar, luego corregir el escaneo",
        "q": "El escaneo marca «parche crítico faltante» en servidores parcheados el mes pasado. Revisiones puntuales muestran parches instalados. ¿Conclusión más defendible?",
        "wrong": [
          "Los parches fallaron en silencio al reiniciar, así que cada servidor marcado debe parchearse otra vez esta semana sin excepción",
          "Re-parchear todo por seguridad",
          "El escáner tiene razón y las revisiones puntuales no"
        ],
        "x": "Los escaneos mienten de formas predecibles: plug-ins viejos y revisiones de banner marcan sistemas parcheados. Verifica el hallazgo antes de rehacer el trabajo."
      },
      "9e3756b0-9f60-4ec6-9db4-21862729ef1a": {
        "a": "Resultados inválidos: corregir cuenta de servicio y re-escanear, alertar ante fallos de autenticación de escaneo",
        "q": "Escaneo de este mes muestra mitad de hallazgos habituales. La contraseña de la cuenta de servicio de escaneo venció a mitad de escaneo. ¿Conclusión más defendible?",
        "wrong": [
          "La red está más segura este mes, porque mitad de hallazgos habituales fueron corregidos por los equipos responsables de sistemas",
          "Celebrar el conteo menor",
          "Las credenciales no importan para escaneos"
        ],
        "x": "Escaneo que se degrada en silencio a no autenticado es peor que ningún escaneo: reporta confianza que no tiene. Salud de credenciales es parte de integridad del escaneo."
      },
      "9efec776-4a42-4081-82e5-095b3bce489e": {
        "a": "Borrar el registro DNS colgante de inmediato y auditar todo DNS por referencias cloud muertas",
        "q": "Registro DNS apunta a bucket cloud borrado el año pasado. Investigador lo reclama y sirve tu página de phishing con marca. ¿Corrección más defendible?",
        "wrong": [
          "Pedir al investigador devolver el nombre del bucket, y dejar el registro DNS en su lugar para cuando se necesite otra vez luego",
          "Tratar al investigador como atacante",
          "Dejarlo; nadie teclea subdominios"
        ],
        "x": "Toma de subdominio solo necesita registro colgante: corrección con higiene DNS — retirar referencias muertas y auditar continuamente contra recursos vivos."
      },
      "a0d5c33e-e3c1-4d00-8164-80d92da32929": {
        "a": "Tokens criptográficamente aleatorios, de un solo uso y con vencimiento, generados del lado servidor",
        "q": "Investigador reporta que tus tokens de restablecimiento son predecibles: pedir dos revela el patrón. ¿Corrección más defendible?",
        "wrong": [
          "Conservar el patrón de token pero alargar cada token, para que la secuencia tome más tiempo de deducir para un atacante",
          "Añadir limitación de velocidad y cerrar el reporte",
          "Pedir al investigador dejar de probar el flujo"
        ],
        "x": "Predecibilidad de tokens es falla de diseño, no bug: aleatoriedad más un solo uso más vencimiento, generados donde el atacante no puede observar el algoritmo."
      },
      "b1b4973d-95a0-4216-b1bc-e293bf074c33": {
        "a": "Control compensatorio documentado: aislar terminal en su segmento, monitorear todo su tráfico, restringir al procesador de pagos",
        "q": "Terminal de pago legacy requiere TLS 1.0, que PCI prohíbe. Reemplazarlo toma nueve meses. ¿Postura interina más defendible?",
        "wrong": [
          "Aceptar TLS 1.0 en la terminal nueve meses, porque el procesador de pagos aún lo soporta para sus clientes comerciantes actuales, en este servicio",
          "Desactivar la terminal hoy y cobrar manualmente",
          "Dejarla fuera del alcance dado al auditor"
        ],
        "x": "Cuando el estándar aún no puede cumplirse, controles compensatorios más plazo son la vía defendible. «Lo arreglaremos algún día» no es control."
      },
      "bf41aa50-7827-461e-bab1-cd08fd417976": {
        "a": "Hacerlo privado de inmediato, determinar exactamente qué se accedió desde registros y disparar notificación de brecha con legal",
        "q": "Herramienta CSPM marca bucket de almacenamiento público con exportaciones de clientes. Registros muestran GET anónimos por tres semanas. ¿Respuesta más defendible?",
        "wrong": [
          "Hacerlo privado y cerrar el hallazgo, porque nada prueba que las descargas fueron maliciosas o no autorizadas por los clientes, y luego documentar la decisión en el ticket de seguimiento del equipo afectado",
          "Suponer que registros de acceso están mal",
          "Dejarlo público, las exportaciones son para compartir"
        ],
        "x": "Bucket público es hallazgo; descargas anónimas lo hacen brecha. Remediación instantánea, pero los registros deciden si se disparan deberes de notificación."
      },
      "c03d2e22-b2b9-44bf-b4ae-ba6ff00be524": {
        "a": "Corregir configuración del proxy, auditar registros de acceso por lo leído, agradecer y acreditar al investigador",
        "q": "Investigador externo reporta leer tu wiki interno vía proxy inverso mal configurado. ¿Respuesta más defendible?",
        "wrong": [
          "Bloquear la IP del investigador, corregir el proxy y enviar aviso legal sobre acceso no autorizado al wiki interno de la empresa",
          "Suponer que el wiki no contiene nada sensible",
          "Suponer que el proxy no puede mal configurarse"
        ],
        "x": "Trata hallazgos de reporteros como inteligencia de incidente: remedia, delimita vía registros y conserva la relación — respuestas hostiles a ayudantes terminan la ayuda."
      },
      "c26723ec-eb24-4d85-8b1d-297fd5b3061a": {
        "a": "Acusar recibo pronto, validar, corregir dentro de la ventana, acreditar al investigador y publicar divulgación coordinada",
        "q": "Investigador envía reporte detallado de vulnerabilidad con plazo de divulgación de 90 días. ¿Proceso más defendible?",
        "wrong": [
          "Ignorarlo hasta que el investigador dé seguimiento, porque muchos reportes detallados resultan estafas dirigidas a empresas blanco",
          "Enviar al investigador advertencia legal",
          "Corregirlo en silencio y negar el reporte"
        ],
        "x": "Divulgación coordinada es contrato: investigadores de buena fe reciben validación, calendario de corrección y crédito. Ignorarlos convierte aliados en divulgación completa."
      },
      "c56dc275-c902-43f9-abbd-77e4c70e2106": {
        "a": "Shadow IT y activos desconocidos: contenerlos, identificar dueños y reconciliar con el inventario",
        "q": "Escaneo de red descubre 60 dispositivos desconocidos: cámaras, impresora 3D y varias VM «de prueba». ¿Conclusión más defendible?",
        "wrong": [
          "Dispositivos desconocidos probablemente son equipo de prueba inofensivo, pueden esperar hasta el próximo inventario completo de la flota",
          "Escanear dispositivos desconocidos más agresivamente",
          "Ignorar todo sin dueño"
        ],
        "x": "No puedes proteger lo que no conoces: el descubrimiento debe ser continuo y reconciliado. Dispositivos desconocidos se contienen primero, se identifican después."
      },
      "cc073beb-6601-4c73-821e-97e9f224aa05": {
        "a": "Cambio de emergencia ahora: KEV más explotación activa más exposición a Internet es la emergencia de libro",
        "q": "Tu concentrador VPN tiene vulnerabilidad en lista KEV con explotación activa, y el parche necesita ventana de mantenimiento. ¿Decisión más defendible?",
        "wrong": [
          "Programarlo para la ventana de mantenimiento del próximo mes, porque control de cambios exige ventana planeada para la VPN",
          "Suponer que la VPN probablemente está bien",
          "Bloquear cambios de emergencia por política"
        ],
        "x": "En lista KEV y explotado en la naturaleza colapsa el debate de gestión de cambios: para esto existen ventanas de emergencia."
      },
      "d5c54089-8ae7-4cc6-8f55-a9d1190dee02": {
        "a": "Aplicar controles compensatorios ahora: restringir acceso de gestión, mitigaciones del proveedor, monitorear explotación",
        "q": "Zero-day anunciado para tu modelo exacto de firewall, explotación activa, sin parche aún. ¿Postura inmediata más defendible?",
        "wrong": [
          "Esperar el parche del proveedor y monitorear registros del firewall, porque ninguna otra acción es posible hasta que salga",
          "Desconectar el firewall hasta que salga el parche",
          "Tratarlo como exageración hasta que aparezca parche"
        ],
        "x": "Zero-days invierten el orden: sin parche, reducción de exposición y detección se vuelven el parche. Esperar al proveedor sin protección no es estrategia."
      },
      "d60160b5-961f-4469-9c47-7e95a677e95e": {
        "a": "Cambiar a imagen base mínima, reconstruir regularmente y escanear en CI",
        "q": "Escaneo de imagen de contenedor reporta 300 vulnerabilidades en capa de sistema base. ¿Corrección de construcción más defendible?",
        "wrong": [
          "Enviarlo: 300 hallazgos de imagen base son normales, y el aislamiento de contenedores significa que no pueden explotarse nunca",
          "Parchear cada uno de los 300 hallazgos a mano, en el marco de la operación diaria, para este fin",
          "Eximir contenedores del escaneo"
        ],
        "x": "Imágenes base gordas importan cientos de vulnerabilidades irrelevantes: bases mínimas más reconstrucciones automatizadas reducen el escaneo a lo que importa."
      },
      "dd696195-10de-4156-96a4-855a90fed422": {
        "a": "Probables falsos positivos de detección por banners: confirmar con escaneo con credenciales",
        "q": "Escaneo no autenticado reporta 4.000 hallazgos «críticos», sobre todo banners de versión en flota Linux endurecida totalmente parcheada. ¿Interpretación más defendible?",
        "wrong": [
          "Los 4.000 son vulnerabilidades reales, porque un escaneo no autenticado ve exactamente lo que un atacante vería desde fuera",
          "Parchear todo de inmediato",
          "Reemplazar el escáner por otro producto"
        ],
        "x": "Escaneos no autenticados adivinan desde banners; con credenciales verifican desde el gestor de paquetes. Tratar coincidencias de banner como hallazgos quema el trimestre en fantasmas."
      },
      "df36da70-2ef9-46a6-a543-a3c869f2876e": {
        "a": "Deduplicar al primer reportero, pagar según política, corregir una vez y añadir el patrón a tus pruebas de seguridad",
        "q": "Tu bug bounty recibe mismo reporte XSS de cinco investigadores en una semana. ¿Respuesta de programa más defendible?",
        "wrong": [
          "Pagar a los cinco investigadores la recompensa completa, porque cada uno halló la falla independientemente y merece el premio prometido",
          "Cerrar los cinco como duplicados sin revisión",
          "Terminar el programa de recompensas"
        ],
        "x": "Reportes duplicados significan clase de falla extendida o tus pruebas la perdieron: paga justo, corrige la instancia, luego caza el patrón."
      },
      "ea596526-a1ae-409e-9677-ee20cdb58be5": {
        "a": "Parchear la VPN: CVSS mide severidad, el riesgo tu exposición — explotabilidad más alcanzabilidad superan el número",
        "q": "Vulnerabilidad CVSS 9,8 en máquina de laboratorio aislada sin ruta a producción; CVSS 7,5 en VPN expuesta a Internet. Una ventana de emergencia. ¿Elección más defendible?",
        "wrong": [
          "Parchear la máquina de laboratorio, porque un CVSS 9,8 siempre es mayor prioridad sea cual sea la red donde esté ahora",
          "No parchear ninguno en esta ventana",
          "Dividir la ventana entre ambos sistemas"
        ],
        "x": "El número describe la falla; tu red describe el peligro. Un 7,5 expuesto con exploit público vence un 9,8 inalcanzable siempre."
      }
    },
    "summary": "Interpretación de escaneos, zero-days y controles compensatorios en escenarios tipo examen. (Dominio 2.0)",
    "title": "Escenarios de respuesta y mitigación de vulnerabilidades"
  },
  "secplus-cloud-scenarios": {
    "cards": {
      "14798aa4-4cce-4a6a-80c5-abe9356cdfa6": {
        "a": "Desaprovisionar de inmediato e instituir revisiones trimestrales de acceso con desaprovisionamiento automatizado en eventos de RR. HH.",
        "q": "Usuarios IAM de tres años con acceso a consola y sin MFA pertenecen a gente que se fue. ¿Corrección de programa más defendible?",
        "wrong": [
          "Desactivar acceso a consola de usuarios viejos pero conservar sus claves de acceso por si la automatización depende de ellas aún, e informando a las partes interesadas en la próxima reunión de seguimiento",
          "Dejarlos por si la gente vuelve",
          "Tratar cuentas dormidas como inofensivas"
        ],
        "x": "Cuentas huérfanas son invitaciones permanentes: corrección con automatización ingreso-movimiento-salida para que el acceso muera con el empleo."
      },
      "368d2e35-dc0f-4791-b6be-982153df2a74": {
        "a": "Reactivarlo en todas partes de inmediato — registro de auditoría no es línea opcional",
        "q": "CloudTrail desactivado en dos regiones «para ahorrar almacenamiento». ¿Respuesta más defendible?",
        "wrong": [
          "Dejarlo, porque atacantes apuntan sobre todo a la región principal donde corren todas las cargas de producción de la empresa",
          "Tratar costos de almacenamiento como intercambio justo, en un entorno de producción típico, en uso ordinario",
          "Activarlo solo tras un incidente"
        ],
        "x": "Las regiones sin rastros son las que los atacantes hallarán. El registro es el control más barato del edificio; cortarlo no es ahorro."
      },
      "395c65a6-6b8c-479e-a76f-bef237ba2544": {
        "a": "Restringir el bucket a privado de inmediato, delimitar exactamente qué se accedió desde registros y disparar notificación de brecha con legal si hubo datos de clientes, en el marco de la operación diaria",
        "q": "Admin junior hace público un bucket S3 «temporalmente» para compartir un build, y registros muestran GET anónimos por tres días antes de notarse. ¿Respuesta más defendible?",
        "wrong": [
          "Hacerlo privado y cerrar el ticket, porque tres días es ventana corta y el build no era sensible para la empresa afectada en esto, y luego documentar la decisión en el ticket de seguimiento del equipo afectado",
          "Tratar buckets públicos como forma normal de compartir builds",
          "Sancionar al admin junior y seguir"
        ],
        "x": "Bucket público es hallazgo; descargas anónimas lo hacen brecha. Remediación instantánea, pero los registros deciden si se disparan deberes de notificación."
      },
      "39b61d35-ef48-4bab-af62-d93a78d028f9": {
        "a": "Migrar cargas a la organización con SSO, SCP y registro, y corregir el cuello de botella de compras",
        "q": "Desarrollador corre cargas de la empresa en cuenta AWS personal «porque compras es lento». Sin CloudTrail ni SSO. ¿Movimiento más defendible?",
        "wrong": [
          "Aprobarlo como piloto y dejarlo corriendo en la cuenta personal hasta que compras alcance el retraso acumulado en el proceso",
          "Tratarlo como problema personal del desarrollador",
          "Bloquear su tarjeta corporativa"
        ],
        "x": "Cloud en la sombra no tiene registro, guardarraíles ni desaprovisionamiento — trabajo fuera de la frontera de la organización es invisible para seguridad."
      },
      "3eaea96f-4c46-4cfa-acb4-44853c000ed4": {
        "a": "Migrar datos a región UE y documentar el control de residencia",
        "q": "Clientes UE aprenden que sus datos están en región US, y contratos prometen residencia UE. ¿Respuesta más defendible?",
        "wrong": [
          "Conservar datos en región US pero cifrarlos, porque el cifrado hace irrelevante su ubicación física para los clientes afectados",
          "Explicar que la nube es global",
          "Pedir a clientes no preocuparse, en un entorno de producción típico, en este entorno"
        ],
        "x": "Residencia de datos la deciden contratos y reguladores, no latencia. Cuando el contrato dice UE, la elección de región es cumplimiento, no conveniencia."
      },
      "4602c21b-4d74-4dc8-8ac2-77092fa7b4d8": {
        "a": "Credenciales por cliente con alcances, rotación y limitación de velocidad por clave",
        "q": "Gateway API frente a 200 microservicios con una sola clave API compartida. ¿Cambio más defendible?",
        "wrong": [
          "Conservar la clave compartida pero rotarla cada año y limitarla a rangos IP internos de la organización que la utiliza siempre",
          "Sin claves para API internas",
          "Conservar una clave compartida por simplicidad, para la mayoría de las cargas de trabajo, para este fin"
        ],
        "x": "Clave compartida significa que una filtración revoca a todos o a nadie: claves por cliente hacen sobrevivible el compromiso."
      },
      "50636ca2-4dae-4fb3-860e-64afdbe84e6f": {
        "a": "Reemplazarla con rol IAM adjunto a la instancia",
        "q": "App de producción se autentica a AWS con clave de acceso estática horneada en la AMI, de dos años. ¿Corrección más defendible?",
        "wrong": [
          "Rotar la clave estática cada año y guardarla en variable de entorno en vez de la AMI de la instancia afectada por el problema",
          "Dejarlo, porque AMI privadas son seguras, de esta manera",
          "Mover la clave al archivo de configuración, en circunstancias ordinarias"
        ],
        "x": "Claves estáticas son credenciales permanentes que nunca vencen solas: roles para cómputo dan mismo acceso sin secreto que robar, y rotación es automática."
      },
      "583eeaad-93f0-47a0-8d5a-7c7f84b06e2a": {
        "a": "Reemplazarla con rol acotado a namespace otorgando solo los verbos que el pipeline necesita",
        "q": "Sistema CI despliega a Kubernetes con cuenta de servicio cluster-admin. ¿Cambio más defendible?",
        "wrong": [
          "Conservar cluster-admin pero rotar el token de la cuenta de servicio cada mes y alertar ante uso inusual constatado en registros",
          "Conservarlo; CI necesita admin para funcionar",
          "Tratar cuentas de servicio como intocables"
        ],
        "x": "Automatización con cluster-admin es privilegio permanente que nunca duerme: token de pipeline comprometido se vuelve toma del clúster. Acota el rol al trabajo."
      },
      "87dc745d-7f0a-42f8-bbdf-f3136a93d5ca": {
        "a": "Aislar la instancia, preservarla para forense y rotar credenciales que pudiera alcanzar",
        "q": "Criptominero hallado en VM de producción, factura subió 40 %. ¿Primera acción más defendible?",
        "wrong": [
          "Terminar la instancia de inmediato para detener el costo, y abrir ticket para revisar las otras instancias de la cuenta cloud",
          "Tratarlo solo como problema de costo",
          "Aumentar el presupuesto y pagar la factura"
        ],
        "x": "Minar es síntoma de compromiso, no problema de facturación: la instancia es evidencia, y las claves del atacante siguen válidas hasta rotar."
      },
      "9561f7c1-0150-4f71-b31a-71659654a49a": {
        "a": "Acotar la política de confianza a la cuenta y rol específicos, y exigir ID externo para acceso de terceros",
        "q": "Rol entre cuentas confía en «*» como principal por «flexibilidad». ¿Corrección más defendible?",
        "wrong": [
          "Conservar el comodín pero añadir condición exigiendo MFA, para que solo llamantes autenticados puedan asumir el rol buscado, siguiendo el proceso habitual del equipo sin otra verificación previa alguna",
          "Suponer que el comodín solo cubre tus cuentas",
          "Tratar políticas de confianza como consultivas"
        ],
        "x": "Principal comodín es puerta abierta con tapete de bienvenida: políticas de confianza deben nombrar exactamente quién puede asumir el rol, e ID externos detienen confused deputy."
      },
      "97bd4f47-511a-4e94-b512-768856c69658": {
        "a": "Imponer IMDSv2, que exige token de sesión, y corregir el SSRF",
        "q": "Prueba de penetración muestra app web vulnerable a SSRF, y servicio de metadatos cloud aún en modo IMDSv1. ¿Corrección más defendible?",
        "wrong": [
          "Bloquear 169.254.169.254 solo en código de la app, y conservar IMDSv1 por compatibilidad con herramientas viejas de la flota",
          "Conservar IMDSv1 tras el firewall, en un entorno de producción típico, en este servicio",
          "Tratar SSRF como severidad baja"
        ],
        "x": "SSRF a 169.254.169.254 es el robo clásico de credenciales cloud: IMDSv2 rompe el robo de una solicitud exigiendo PUT para el token primero."
      },
      "9c0b43a3-e673-4814-80be-7eb0c3d9be5e": {
        "a": "Reconstruir con grupos de seguridad y subredes por niveles para web, app y datos",
        "q": "Migración lift-and-shift conservó reglas planas de firewall local «por compatibilidad». ¿Rediseño más defendible?",
        "wrong": [
          "Conservar reglas planas por compatibilidad y añadir firewall cloud frente a todo el entorno migrado en la nube pública usada",
          "Confiar en que el proveedor lo segmente",
          "Conservar red plana por velocidad"
        ],
        "x": "Lift-and-shift transporta debilidades viejas: compatibilidad con mal diseño no es razón para conservarlo. Segmenta en primitivas propias de la nube."
      },
      "a4e46fa5-ce5a-4056-b411-e6ea414d5ec1": {
        "a": "Reconstruir el pipeline: base mínima endurecida, reconstrucciones mensuales y escaneo antes de desplegar, en resumen",
        "q": "Pipeline de imagen dorada roto hace dos años, cada VM nueva parte de base 2023 y se parchea al arrancar. ¿Corrección más defendible?",
        "wrong": [
          "Seguir parcheando al arrancar, porque el estado final es el mismo que imagen fresca y evita el trabajo de pipeline requerido",
          "Abandonar imágenes doradas como anticuadas",
          "Conservar la base 2023"
        ],
        "x": "Las imágenes se pudren: cada parche manual al arrancar es copo no probado ni auditado. Construye una vez, escanea, despliega en todas partes."
      },
      "b4f0a494-5ef1-4ad9-81e6-2cf84d834306": {
        "a": "Agregar en un inventario con etiquetado consistente vía CSPM o CMDB",
        "q": "La empresa corre AWS, Azure y GCP, y nadie puede listar todos los activos de producción en un lugar. ¿Primer paso más defendible?",
        "wrong": [
          "Dejar que cada equipo cloud conserve su lista de activos, y fusionar las tres listas en una hoja cada trimestre del año actual",
          "Confiar en facturas cloud para mostrar activos, en los despliegues típicos",
          "Tratar visibilidad como agradable de tener"
        ],
        "x": "Multi-cloud sin vista única de activos son tres puntos ciegos. Estándares de etiquetado más agregación convierten dispersión en inventario."
      },
      "bb3fe637-0d65-469c-9cf2-32f1fa22d246": {
        "a": "Cuenta de copias separada con inmutabilidad Object Lock",
        "q": "Copias cloud viven en la misma cuenta que producción, y ransomware acaba de cifrar ambas. ¿Rediseño más defendible?",
        "wrong": [
          "Copiar cada hora dentro de la misma cuenta para que una copia reciente siempre esté disponible tras un ataque de ransomware",
          "Conservar copias en misma cuenta por simplicidad, para un uso general",
          "Cifrar copias con clave más fuerte"
        ],
        "x": "Copia que un atacante puede borrar es copia, no plan de recuperación. Inmutabilidad más cuenta separada ponen la recuperación fuera del radio de impacto."
      },
      "c1415314-2756-4e4c-b900-63d9dc91df7c": {
        "a": "Separar cuentas bajo la organización con guardarraíles SCP",
        "q": "Desarrollo, staging y producción viven en una cuenta AWS para «mantener facturación simple». ¿Cambio más defendible?",
        "wrong": [
          "Conservar una cuenta pero separar entornos con etiquetas y condiciones IAM en cada recurso de toda la organización completa",
          "Conservar una cuenta por simplicidad",
          "Aceptar el riesgo por facturación más simple, en una configuración típica"
        ],
        "x": "Una cuenta significa un dominio de falla: error de desarrollo puede borrar producción, y no sabes de quién es cada gasto. Las cuentas son el aislamiento más barato de la nube."
      },
      "c23a709d-149f-4995-b2bf-135d63778e74": {
        "a": "Acotar el rol exactamente a las API que la función llama, por función, sin comodines",
        "q": "Función serverless procesa pagos con rol IAM AdministratorAccess «porque el ejemplo de la documentación lo hacía». ¿Corrección más defendible?",
        "wrong": [
          "Conservar admin, porque funciones serverless son de corta vida y un atacante no puede mantener punto de apoyo en ellas nunca",
          "Dejarlo; las funciones son demasiado pequeñas para atacarse, de acuerdo con la práctica habitual, en principio",
          "Añadir más permisos por seguridad"
        ],
        "x": "Código efímero con privilegio admin permanente es lo peor de ambos mundos: radio pequeño solo si el rol es pequeño. Acótalo a llamadas reales."
      },
      "c3dd3780-cc08-4ee3-a25e-b63dd2dc14ce": {
        "a": "Al menos multi-AZ para resiliencia, con plan entre regiones probado solo si RTO/RPO justifican el costo",
        "q": "Toda la plataforma corre en una región; plan DR dice «ya veremos». ¿Arquitectura más defendible?",
        "wrong": [
          "Conservar una región, porque grandes proveedores cloud están diseñados para nunca perder una región entera de su infraestructura",
          "Dejar planes DR a los bancos",
          "Tratar multi-región como gasto desperdiciado"
        ],
        "x": "Elección de región es decisión de negocio expresada en RTO/RPO: multi-AZ sobrevive pérdida de centro de datos, entre regiones pérdida regional, y ambos necesitan pruebas."
      },
      "c518cb84-e0ba-44f9-a021-5edc9330e59e": {
        "a": "Tus usuarios, controles de acceso, clasificación de datos, ajustes de compartido y tu propia respuesta a incidentes",
        "q": "Proveedor SaaS del que dependes anuncia brecha exponiendo datos de clientes que guardas con él. ¿Qué sigue siendo TU responsabilidad?",
        "wrong": [
          "Nada, porque la brecha del proveedor es responsabilidad del proveedor bajo el modelo de responsabilidad compartida cloud moderno",
          "Migrar a nuevo proveedor de inmediato",
          "Demandar al proveedor"
        ],
        "x": "Responsabilidad compartida no termina en la notificación del proveedor: tu mitad del modelo sigue siendo tuya. Revisa tu lado, rota claves, audita compartido."
      },
      "c64ba80d-555a-4f54-964c-5167c9508c39": {
        "a": "Clasificar antes de tocar nada: por exposición, estrechar reglas necesarias y retirar el resto",
        "q": "Escaneo CSPM marca 300 grupos de seguridad abiertos a 0.0.0.0/0 en 12 cuentas. Equipos de app dicen «algunos se necesitan». ¿Enfoque más defendible?",
        "wrong": [
          "Borrar las 300 reglas de una vez y dejar que equipos de app abran tickets por lo que se rompa después en producción real",
          "Dejarlas hasta que algo malo pase",
          "Abrir un ticket por regla y esperar"
        ],
        "x": "Borrar a ciegas 300 reglas es caída; ignorarlas es exposición. La vía defendible es clasificar, estrechar y controlar."
      },
      "ca17341c-5f21-45bc-8417-b2b9d2319303": {
        "a": "Exigir imágenes firmadas e imponer política de admisión para que solo imágenes firmadas corran en producción",
        "q": "Registro de contenedores permite empujar imágenes sin firmar, y producción despliega lo etiquetado latest. ¿Control más defendible?",
        "wrong": [
          "Fijar producción a etiquetas de versión específicas en vez de latest, y confiar en toda imagen empujada al registro interno usado",
          "Dejarlo; firmar frena desarrolladores",
          "Tratar imágenes internas como confiables"
        ],
        "x": "Imágenes sin firmar en producción significa que quien tenga acceso push posee el clúster. Firma más control de admisión hacen del registro una puerta, no un estante."
      },
      "dcdeed3f-e2b4-4142-81f4-8efb2f53b874": {
        "a": "Rotar cada clave expuesta ahora, mover secretos a bóveda inyectada en tiempo de ejecución y añadir escaneo de secretos en CI",
        "q": "Claves API cometidas en repo de app móvil y también horneadas en imagen de contenedor. ¿Respuesta más defendible?",
        "wrong": [
          "Dejar las claves en su lugar, porque el repositorio es privado y la imagen está en registro privado de la empresa anfitriona, para esta red",
          "Rotarlas en la próxima versión",
          "Ofuscar las claves en el código"
        ],
        "x": "Secreto cometido es secreto público: rotación cierra la ventana, pero solo bóveda en ejecución más escaneo la mantiene cerrada."
      },
      "e6918d4a-5d1b-497d-8e59-22e499dbfea9": {
        "a": "Si el requisito es HSM dedicados de un solo inquilino bajo tu control exclusivo, usa CloudHSM",
        "q": "Cumplimiento exige hardware criptográfico dedicado, pero el equipo propone KMS. ¿Elección más defendible?",
        "wrong": [
          "KMS siempre basta, porque sus HSM están validados FIPS y eso es lo que cada estándar pide a las organizaciones que lo usan",
          "Hardware dedicado siempre es mejor",
          "Tratar requisitos de cumplimiento como sugerencias"
        ],
        "x": "AWS KMS corre en HSM validados FIPS 140-3 Nivel 3, pero multi-inquilino; cuando el auditor exige fronteras de hardware dedicadas, solo HSM dedicado satisface."
      },
      "f08da77c-a3a6-45ae-9257-7b8593d8c2d4": {
        "a": "Reconciliar el hotfix en código y reaplicar para que el estado coincida",
        "q": "Despliegue del viernes bien, pero plan Terraform del lunes muestra 40 recursos desviados del código tras hotfix de fin de semana. ¿Respuesta más defendible?",
        "wrong": [
          "Ignorar la deriva, porque el hotfix funciona y el próximo despliegue planeado lo sobrescribirá de todos modos al ejecutarse",
          "Borrar los recursos y redesplegar desde código, en un entorno de producción típico, para esta red",
          "Desactivar planes Terraform"
        ],
        "x": "La deriva es deuda con temporizador: cuanto más viven hotfixes fuera del código, más sorprende el próximo despliegue. Codifícalo o pierde el rastro de auditoría."
      },
      "f9bcc72f-7bd3-4681-99a4-c278e7a1db93": {
        "a": "Añadir autenticación y autorización de todos modos; alcanzabilidad interna no es control",
        "q": "API interna sin autenticación «porque solo es alcanzable internamente». ¿Corrección más defendible?",
        "wrong": [
          "Dejarlo, porque solo sistemas internos pueden alcanzarla y el firewall perimetral bloquea acceso desde fuera de la red interna",
          "Añadir autenticación solo tras un ataque",
          "Tratar API internas como confiables"
        ],
        "x": "El perímetro es poroso: una vez dentro el atacante, API «internas» sin autenticación son movimientos gratis. Autentica cada API."
      }
    },
    "summary": "Responsabilidad compartida, IaC, contenedores y controles en la nube en escenarios tipo examen. (Dominio 3.0)",
    "title": "Arquitectura de seguridad: escenarios de nube y virtualización"
  },
  "secplus-netarch-scenarios": {
    "cards": {
      "0819ce0b-d120-443f-a230-ac61da13623e": {
        "a": "Seguridad de puertos con límites MAC, aprendizaje persistente y apagado por violación",
        "q": "Un ataque de inundación MAC colapsa la tabla CAM del switch de acceso, convirtiéndolo en hub. ¿Mitigación más defendible?",
        "wrong": [
          "Reemplazar el switch por un modelo más grande con tabla CAM mayor, para que la inundación tarde más en funcionar",
          "Ignorarlo; la inundación MAC es teórica",
          "Dejarlo así; los hubs están bien internamente"
        ],
        "x": "El agotamiento CAM es física: limita direcciones por puerto y apaga a los infractores. El switch deja de ser switch solo si lo permites."
      },
      "08ed50b2-d12e-47e7-8a75-28de73a88214": {
        "a": "Captura completa de paquetes o como mínimo NetFlow más un sensor NDR en el borde",
        "q": "No hay captura de paquetes ni datos de flujo en el borde de internet: «los registros del cortafuegos bastan». ¿Adición más defendible?",
        "wrong": [
          "Seguir confiando en los registros del cortafuegos, que ya registran cada conexión permitida y denegada en el borde",
          "Saltar la captura por cara",
          "Suponer que el tráfico en la nube no tiene borde que capturar"
        ],
        "x": "Los registros del cortafuegos son el diario del portero: para forense necesitas el tráfico real. Captura en el cuello de botella antes de necesitarlo."
      },
      "0ff7aa19-0f09-4d1e-ac96-0ec7c06288e5": {
        "a": "Una VLAN de voz dedicada con autenticación 802.1X para los teléfonos",
        "q": "Los teléfonos VoIP comparten la VLAN de datos con las estaciones de trabajo. ¿Cambio más defendible?",
        "wrong": [
          "Mantener la voz en la VLAN de datos pero activar cifrado SRTP para cada llamada, lo que hace innecesaria la separación",
          "Tratar la voz como riesgo bajo",
          "Tratar las VLAN de voz como exageradas"
        ],
        "x": "Voz y datos mezclados significan escucha y fraude telefónico por el mismo cable: una VLAN de voz con autenticación los separa."
      },
      "12dd6107-200a-48af-a844-0a710c8516c5": {
        "a": "Un segmento señuelo aislado sin tráfico de producción",
        "q": "El honeypot está en la VLAN de producción y alerta sin parar sobre los escaneos del servidor de respaldo. ¿Ubicación más defendible?",
        "wrong": [
          "Mantenerlo en producción y agregar el servidor de respaldo a una lista blanca para que sus escaneos dejen de alertar",
          "Poner honeypots en cada VLAN",
          "Tratar al servidor de respaldo como el atacante"
        ],
        "x": "Los señuelos solo funcionan cuando cada toque es sospechoso: el ruido de producción arruina la señal, y atrapar usuarios legítimos crea responsabilidad."
      },
      "1b10f736-9621-43c4-81aa-ee82c0f6026c": {
        "a": "Salida local a internet con aplicación de política SASE",
        "q": "Todo el tráfico de sucursales pasa por la sede central, y las videollamadas se arrastran. ¿Cambio más defendible?",
        "wrong": [
          "Seguir pasando por la sede, ya que la inspección central es más segura, y mejorar el enlace de la sede",
          "Aceptar llamadas más lentas en cada sucursal",
          "Bloquear internet en las sucursales por completo"
        ],
        "x": "Pasar tráfico SaaS por la sede tenía sentido en 2010: el túnel dividido con seguridad entregada en la nube mantiene la política sin el trombón."
      },
      "2b75e7ec-adb5-4bf4-be49-10c285c2d0a5": {
        "a": "Aislar OT detrás de una DMZ o un diodo de datos con solo los flujos requeridos, y monitorear el límite",
        "q": "La red OT que opera la planta es enrutable desde la LAN corporativa «por comodidad». ¿Arquitectura más defendible?",
        "wrong": [
          "Mantenerla enrutable pero agregar un antivirus a cada estación de ingeniería de la red OT",
          "Dejarlo así; los sistemas OT no son objetivo",
          "Mantener la comodidad y monitorear después"
        ],
        "x": "La convergencia IT/OT sin límite pone las líneas de producción a un correo de phishing de la mesa de ayuda: el diodo o el cortafuegos hace deliberado el cruce."
      },
      "2eaa2e8d-623d-4a34-b1d4-103eba1561df": {
        "a": "Auditar por conteos de uso, retirar las no usadas, documentar el resto con responsables y vencimiento",
        "q": "El cortafuegos tiene 4,000 reglas y nadie sabe qué hace la mitad. ¿Limpieza más defendible?",
        "wrong": [
          "Dejar la base de reglas tranquila, ya que el cortafuegos funciona y retirar reglas podría romper una aplicación",
          "Tratar más reglas como más seguridad",
          "Suponer que las reglas se documentan solas"
        ],
        "x": "Las reglas de cortafuegos se acumulan como sedimento: las reglas no usadas son listas blancas sin revisar. Mide, poda y da a cada regla un responsable y una razón."
      },
      "3975ad6f-a610-4d4a-bf3e-25ba4e68ddb0": {
        "a": "Construir un diseño central y de distribución redundante sin puntos únicos de falla",
        "q": "Todo el centro de datos cuelga de un solo switch central sin redundancia. ¿Corrección más defendible?",
        "wrong": [
          "Comprar un switch central de repuesto y guardarlo en su caja en el centro de datos, listo para cambiar tras una falla",
          "Aceptar el riesgo; los switches rara vez fallan",
          "Dejar la redundancia a los hiperescaladores"
        ],
        "x": "La redundancia pertenece donde la falla más duele: un solo switch central es una fuente de poder fallada antes de la interrupción total."
      },
      "3f303e77-5e74-4853-95f9-d699c7e047e4": {
        "a": "Rutas físicas diversas hacia el edificio, idealmente con proveedores diversos",
        "q": "Se propone un segundo ISP «para redundancia» pero ambos circuitos entran por el mismo conducto. ¿Diseño más defendible?",
        "wrong": [
          "Agregar el segundo ISP como se propone, porque dos contratos separados con dos SLA dan la redundancia necesaria",
          "Confiar en un ISP con un SLA fuerte",
          "Suponer que el conducto compartido no se cortará"
        ],
        "x": "La redundancia que comparte un modo de falla es teatro: la diversidad de rutas es el control real."
      },
      "5265a4c8-b941-428c-bf25-a9d44273b5cc": {
        "a": "Microsegmentación o cortafuegos de host en los servidores",
        "q": "El tráfico servidor a servidor dentro del centro de datos no se inspecciona en absoluto. ¿Adición más defendible?",
        "wrong": [
          "Confiar en el cortafuegos perimetral, ya que el tráfico entre servidores dentro del centro de datos es confiable",
          "Tratar la microsegmentación como demasiado compleja",
          "Suponer que los servidores nunca atacan servidores"
        ],
        "x": "El este-oeste es donde vive el ransomware: cifra y regula las rutas laterales, no solo la puerta principal."
      },
      "52a7b0c0-2c4f-469b-853d-cf9c50a9cd8f": {
        "a": "Imponer MFA, cuentas por administrador, grabación de sesiones y lista blanca de orígenes",
        "q": "El servidor de salto — única ruta a la VLAN de servidores — no tiene MFA y guarda una contraseña de administrador compartida. ¿Endurecimiento más defendible?",
        "wrong": [
          "Rotar la contraseña de administrador compartida cada mes y limitar el servidor de salto al horario de oficina",
          "Dejarlo así, ya que el bastión es interno",
          "Exigir MFA solo para usuarios remotos"
        ],
        "x": "Un bastión concentra todo el acceso de administrador: sin MFA ni responsabilidad individual, una contraseña pescada posee cada servidor."
      },
      "6521336a-9eab-4822-b8b0-a89e3a15f16e": {
        "a": "Acceso por aplicación vía ZTNA o host de salto, credenciales limitadas, sesiones grabadas, limitado al encargo",
        "q": "Un proveedor necesita acceso a una base de datos por una semana. La respuesta actual es una VPN de túnel completo a toda la red. ¿Alternativa más defendible?",
        "wrong": [
          "Mantener la VPN de túnel completo pero desactivar la cuenta del proveedor a mano al final de la semana",
          "Dar al proveedor una cuenta de administrador del dominio por la semana",
          "Abrir el cortafuegos a la IP de la oficina del proveedor"
        ],
        "x": "Una semana de VPN a toda la red para una base de datos es sobreprivilegio permanente: concede la aplicación, no la red, y haz que expire automáticamente."
      },
      "666477b5-73b7-4aeb-95fb-7792493dc563": {
        "a": "Migrar a ZTNA con controles de postura de dispositivos y MFA resistente al phishing",
        "q": "El personal remoto aún usa un concentrador VPN heredado, y la mesa de ayuda ve informes semanales de phishing de credenciales. ¿Dirección más defendible?",
        "wrong": [
          "Exigir contraseñas VPN más largas cambiadas cada 60 días, con bloqueo tras tres intentos fallidos",
          "Hacer más capacitación antiphishing para el personal remoto",
          "Tratar la VPN como si ya fuera confianza cero"
        ],
        "x": "Las credenciales VPN son un secreto único pescable que guarda toda la red: ZTNA reduce el radio de impacto a la única aplicación."
      },
      "6725d31e-81e6-45b0-9c17-28daa70bea9b": {
        "a": "Pasar a 802.1X empresarial con credenciales por usuario o por dispositivo",
        "q": "Doscientos empleados comparten una clave precompartida WPA2, y la contraseña está en una nota adhesiva en la sala de descanso. ¿Cambio más defendible?",
        "wrong": [
          "Pasar a WPA3-Personal con una nueva contraseña compartida cambiada cada trimestre",
          "Cambiar la contraseña de la nota adhesiva cada mes",
          "Mantener el PSK, que está bien para oficinas"
        ],
        "x": "Las claves compartidas fallan dos veces: no puedes decir quién se conectó, y una salida fuerza una rotación en todo el edificio. Las credenciales por usuario resuelven ambas."
      },
      "6c456a86-3d5f-4f9b-81c8-66ccc7df29eb": {
        "a": "SSID separado en su propia VLAN con aislamiento de clientes y portal cautivo",
        "q": "El Wi-Fi de invitados comparte una VLAN con las terminales de punto de venta. ¿Corrección más defendible?",
        "wrong": [
          "Mantener la VLAN compartida pero exigir una contraseña de invitado cambiada cada semana en recepción",
          "Confiar en el cifrado de POS",
          "Dejarlo así; los invitados son de confianza"
        ],
        "x": "Un dispositivo invitado en la VLAN de POS es una falla PCI y un pivote hacia datos de tarjeta: la segmentación es el control, no esperar que los invitados se comporten."
      },
      "71f89db2-ceef-4b74-9f53-6cc5d9b0fd01": {
        "a": "Definir la política de aplicación, pilotar la aplicación en una VLAN y luego expandir",
        "q": "NAC está desplegado en modo monitoreo y lleva «casi listo» dos años. ¿Impulso más defendible?",
        "wrong": [
          "Mantener NAC en modo monitoreo, ya que la visibilidad sola cumple el requisito y aplicar es demasiado disruptivo",
          "Pasar otro año ajustando antes de aplicar",
          "Abandonar NAC"
        ],
        "x": "NAC solo funciona cuando puede decir que no: los bloqueos siempre son excepciones y política, así que pilota en pequeño y aplica deliberadamente."
      },
      "76139eaa-da3a-4bef-b751-43431438c6e7": {
        "a": "Segmentar en redes por niveles con flujos impuestos por cortafuegos entre los niveles de usuarios, servidores y controladores de dominio",
        "q": "Tras una brecha, el equipo forense informa que el atacante pasó de una laptop víctima de phishing a los controladores de dominio en 40 minutos en un /16 plano. ¿Corrección arquitectónica más defendible?",
        "wrong": [
          "Mantener la red plana pero desplegar EDR en cada host, para que el movimiento lateral sea detectado y bloqueado por los agentes",
          "Acortar el vencimiento de contraseñas de todas las cuentas del dominio",
          "Agregar un segundo controlador de dominio para resiliencia"
        ],
        "x": "La velocidad de movimiento lateral es una métrica de diseño de red: las redes planas son un solo dominio de falla. La segmentación convierte una toma de dominio en 40 minutos en un host contenido."
      },
      "779374eb-bdcd-4e6b-a6c7-7b606fce76a7": {
        "a": "Aislar el host, forzar DNS por los resolutores internos e inspeccionar las consultas",
        "q": "El SOC ve consultas DNS a dominios de apariencia aleatoria cada 30 segundos desde una estación de finanzas. ¿Respuesta más defendible?",
        "wrong": [
          "Tratarlo como telemetría de Windows o comprobaciones de actualización, que a menudo consultan muchos nombres generados",
          "Bloquear permanentemente el acceso a internet de la estación",
          "Tratar DNS como siempre benigno"
        ],
        "x": "DNS es el canal encubierto que los cortafuegos dejan pasar: dominios aleatorios periódicos son la señal. Fuerza DNS por tus resolutores y observa."
      },
      "8f37ac92-74fe-4c26-a4c7-803e344cc8ee": {
        "a": "Comparar una superposición cifrada con política centralizada y monitoreo contra el costo y riesgo de MPLS",
        "q": "Treinta sucursales usan MPLS caro; la propuesta es SD-WAN sobre internet. ¿Evaluación más defendible?",
        "wrong": [
          "Mantener MPLS, porque un circuito privado de operador siempre es más seguro que cualquier superposición cifrada en internet",
          "Pasar a SD-WAN sin cifrado, ya que es más barato",
          "Dejar la seguridad de las sucursales al personal local"
        ],
        "x": "La decisión de transporte es modelo de amenazas más costo: un SD-WAN sin cifrar es solo internet, mientras que MPLS compraba una ruta privada que estás cediendo."
      },
      "91d2efcb-0807-43ae-bdf1-57127736a46e": {
        "a": "Moverlas a una red de gestión fuera de banda, alcanzable solo vía el bastión",
        "q": "Las interfaces de gestión (iDRAC, administración de switches) son alcanzables desde la LAN de usuarios. ¿Cambio más defendible?",
        "wrong": [
          "Mantenerlas en la LAN de usuarios pero poner contraseñas largas y únicas en cada interfaz de gestión",
          "Tratar la gestión fuera de banda como heredada",
          "Confiar en que nadie conoce las IP"
        ],
        "x": "Un iDRAC en la LAN de usuarios es una puerta trasera con interfaz web: a una laptop comprometida del control bare-metal. Aísla el plano de gestión."
      },
      "95bb7cfa-854c-4bfe-aaa0-922f5c9421ba": {
        "a": "VLAN IoT dedicada con acceso solo a internet y sin ruta a la LAN",
        "q": "Cámaras, lectores de credencial y controladores HVAC están en la LAN de usuarios. ¿Ubicación más defendible?",
        "wrong": [
          "Mantenerlos en la LAN de usuarios, pero cambiar todas las contraseñas por defecto y actualizar el firmware donde se pueda",
          "Tratar los dispositivos IoT como riesgo bajo",
          "Darles acceso completo a la LAN, ya que lo necesitan"
        ],
        "x": "Los dispositivos IoT no se pueden parchear por diseño: la VLAN los contiene, y las reglas sin LAN evitan que un momento Mirai se convierta en tu momento."
      },
      "a1a4b725-77eb-462a-a2f9-e452d2566e6a": {
        "a": "Gestionarlo — reglas de cortafuegos, RA guard, monitoreo — o desactivarlo donde no se usa",
        "q": "IPv6 está activado por defecto en todos los hosts pero ninguna regla de cortafuegos ni monitoreo lo cubre. ¿Postura más defendible?",
        "wrong": [
          "Dejar IPv6 activado y sin monitoreo, ya que los atacantes rara vez lo usan dentro de redes corporativas",
          "Dejarlo así; IPv6 es el futuro",
          "Desactivar IPv6 en todas partes, incluso donde se necesita"
        ],
        "x": "Los atacantes aman el protocolo que olvidaste: los túneles IPv6 y los RA falsos eluden controles solo IPv4. Gestionado o apagado, nunca ignorado."
      },
      "c700dd65-7324-4a97-82b8-2f6125fe34a8": {
        "a": "Retirarla: el nivel web habla con un nivel de aplicación, y solo el nivel de aplicación llega a la base de datos en los puertos requeridos",
        "q": "El servidor web en la DMZ tiene una regla directa a la base de datos interna en 1433. ¿Corrección más defendible?",
        "wrong": [
          "Mantener la regla pero limitarla a la dirección IP del servidor web y registrar cada conexión a la base de datos",
          "Dejarlo así, ya que el acceso directo es más rápido",
          "Confiar en la DMZ, ya que tiene cortafuegos"
        ],
        "x": "Un servidor web comprometido con ruta directa a la BD es el fin: los niveles hacen que cada capa llegue solo a la siguiente, nunca salte."
      },
      "da417497-b11c-4e60-87eb-9b00bec926ae": {
        "a": "Retirarlo, buscar dispositivos falsos con WIDS, e imponer seguridad de puertos más 802.1X para que dispositivos no autorizados no puedan unirse",
        "q": "Un empleado conecta un router de viaje personal para «tener mejor Wi-Fi». ¿Respuesta más defendible?",
        "wrong": [
          "Pedir al empleado que lo retire y recordar a todo el personal que los routers personales no están permitidos",
          "Dejarlo, ya que mejor Wi-Fi ayuda a la productividad",
          "Ignorarlo; los puntos de acceso falsos son inofensivos"
        ],
        "x": "Los puntos de acceso falsos puentean tu red segura a una no controlada: la detección los encuentra, 802.1X y la seguridad de puertos los mantienen fuera."
      },
      "f11ae286-8aab-452a-96b8-4ba664b4f5ab": {
        "a": "Funcionar primero en modo solo detección, ajustar los falsos positivos y luego activar el bloqueo por etapas",
        "q": "El nuevo IPS está en línea y empieza a bloquear tráfico legítimo de nómina. ¿Despliegue más defendible?",
        "wrong": [
          "Seguir bloqueando, porque un IPS que bloquea de inmediato demuestra que funciona, y agregar excepciones de nómina según lleguen quejas",
          "Desactivar el IPS permanentemente",
          "Dejar que la nómina espere hasta terminar el ajuste"
        ],
        "x": "El bloqueo en línea con firmas sin ajustar es una interrupción autoinfligida: el despliegue defendible es ajuste en modo IDS, luego prevención por etapas."
      }
    },
    "summary": "Segmentación, zero trust, opciones de VPN y topologías seguras en escenarios tipo examen. (Dominio 3.0)",
    "title": "Arquitectura de seguridad: escenarios de diseño de red"
  },
  "secplus-dataprotect-scenarios": {
    "cards": {
      "0959e1f7-f1a5-454d-9d22-7899d3429f78": {
        "a": "Enmascarar o tokenizar los datos personales en el pipeline antes de que salgan",
        "q": "Registros de aplicación con datos personales de clientes se envían a un proveedor externo de analítica. ¿Corrección más defendible?",
        "wrong": [
          "Confiar en la política de privacidad y el acuerdo de tratamiento del proveedor, que ya cubren los datos personales",
          "Tratar los registros como datos no reales",
          "Agregar un aviso de consentimiento a los registros"
        ],
        "x": "Los registros también son datos: una vez que los datos personales están en un proveedor, tu superficie de brecha incluye la suya. Limpia en el límite."
      },
      "1150cebf-a9a7-4520-b568-b3fd09e9766b": {
        "a": "Cifrar los respaldos antes de que salgan del edificio, con claves gestionadas por separado",
        "q": "Las cintas de respaldo salen del sitio sin cifrar en una camioneta de mensajería. ¿Corrección más defendible?",
        "wrong": [
          "Mantener las cintas sin cifrar pero usar un mensajero asegurado con cajas rastreadas y cerradas para cada envío",
          "Saltar el cifrado porque las cintas están obsoletas",
          "Saltar el cifrado porque ralentiza las restauraciones"
        ],
        "x": "Los medios fuera del sitio están en la naturaleza: cintas sin cifrar convierten al mensajero en vector de brecha. Cifra primero, transporta después."
      },
      "193bf15e-3f89-4618-90ff-d9e4ccca1444": {
        "a": "Rotación programada con claves versionadas y recifrado automatizado",
        "q": "Las claves de cifrado no se han rotado en cinco años y el administrador que las creó se fue. ¿Corrección de programa más defendible?",
        "wrong": [
          "Dejar las claves como están, ya que rotarlas arriesga volver ilegibles los datos viejos",
          "Tratar las claves como si nunca vencieran, porque las claves no envejecen y el administrador que se fue sigue siendo confiable",
          "Confiar en el administrador que se fue, ya que conoce el historial de las claves y nunca las usaría contra la empresa"
        ],
        "x": "Las claves envejecen como las contraseñas: la rotación limita el radio de impacto de un compromiso que nadie notó. Automatízala para que realmente ocurra."
      },
      "2c61cc9c-2ef9-4ad4-8f29-e45fecddc702": {
        "a": "Automatizar emisión y renovación con ACME, más alertas de vencimiento",
        "q": "El certificado del sitio público vence a las 3 a. m. en un feriado, y la renovación es un ticket manual. ¿Corrección más defendible?",
        "wrong": [
          "Comprar el certificado de mayor validez disponible y poner un recordatorio un mes antes de que venza",
          "Confiar en un recordatorio de calendario",
          "Aceptar interrupciones ocasionales"
        ],
        "x": "Los procesos manuales de certificados vencen a la peor hora posible: la automatización más alertas de vencimiento hacen aburrida la renovación."
      },
      "2e3bfe4a-63d3-453b-b0d3-f5f7a1532142": {
        "a": "Sincronización aprobada con DLP, controles de postura de dispositivos y compartido controlado por el administrador",
        "q": "Los ingenieros sincronizan laptops a una unidad en la nube personal sin política. ¿Control más defendible?",
        "wrong": [
          "Publicar un memorando prohibiendo la sincronización en la nube personal y pedir a los gerentes que lo recuerden a sus equipos",
          "Dejar la sincronización a cada usuario, ya que los ingenieros necesitan flexibilidad para trabajar desde cualquier dispositivo personal",
          "Bloquear todas las herramientas de sincronización, porque bloquear la sincronización dañaría la productividad de los equipos de ingeniería"
        ],
        "x": "La sincronización fantasma pone datos de la empresa bajo cuentas personales: tráela bajo política con controles técnicos, no solo un memorando."
      },
      "39ce7d12-8fe3-467e-a3f2-2cb346669c68": {
        "a": "Eso es cifrado de transporte y almacenamiento, no de extremo a extremo: el proveedor puede leer los chats",
        "q": "La app de mensajería ofrece chats «cifrados», pero el proveedor tiene las claves. ¿Lectura más defendible?",
        "wrong": [
          "Es cifrado de extremo a extremo, ya que los mensajes están cifrados en tránsito y en reposo",
          "Suponer que el proveedor nunca mira",
          "Tratar E2EE como marketing"
        ],
        "x": "Quién tiene las claves decide quién puede leer: claves en manos del proveedor significan acceso del proveedor. E2EE es el único diseño donde el proveedor no puede."
      },
      "3e82f16c-d7b0-4883-ad35-1b4d53f4a00c": {
        "a": "Un calendario de retención por tipo de dato, con un proceso de retención legal",
        "q": "La empresa guarda cada correo y archivo por diez años «por si acaso». ¿Política más defendible?",
        "wrong": [
          "Guardarlo todo, ya que el almacenamiento es barato y los registros viejos pueden ayudar en disputas futuras",
          "Borrar todo cada año, porque el almacenamiento es barato y los correos viejos pueden servir algún día",
          "Tratar las retenciones legales como opcionales, ya que la analítica podría necesitar el historial completo para sus modelos predictivos"
        ],
        "x": "Acumular es responsabilidad: cada byte retenido es descubrible, violable y almacenable con costo. La retención es un calendario, no un sentimiento."
      },
      "3fd9df0f-817a-4787-9207-56722af5d922": {
        "a": "Emitir desde una CA interna confiable para dispositivos gestionados, o automatizar con ACME",
        "q": "Una app interna usa un certificado autofirmado y los usuarios están entrenados a hacer clic a través de la advertencia. ¿Corrección más defendible?",
        "wrong": [
          "Mantener el certificado autofirmado y explicar en la capacitación de seguridad que esta advertencia es esperada",
          "Dejarlo así; el autofirmado está bien internamente, ya que es interno y solo los empleados pueden llegar al portal de RR. HH. de la empresa",
          "Tratar las advertencias como buena práctica, porque hacer clic a través de la advertencia es parte del procedimiento normal de conexión"
        ],
        "x": "Entrenar a hacer clic a través es antientrenamiento: cada advertencia eludida enseña que las advertencias no importan. Los certificados correctos restauran la señal."
      },
      "42619f99-240e-43ee-bc16-c9ac9312c348": {
        "a": "Anonimizar o agregar para que los registros no puedan vincularse a individuos",
        "q": "La analítica necesita datos de clientes, pero privacidad se opone a compartir datos personales crudos. ¿Técnica más defendible?",
        "wrong": [
          "Hashear nombres y correos de clientes, lo que vuelve anónimos los registros para el análisis",
          "Compartir los datos crudos con analistas confiables",
          "Rechazar la analítica por motivos de privacidad"
        ],
        "x": "El enmascaramiento conserva el formato pero no la privacidad: la anonimización real elimina la vinculabilidad. La técnica sigue el caso de uso: la analítica rara vez necesita nombres reales."
      },
      "5282e1fb-2aa6-4a4a-9818-83eaad35f8d8": {
        "a": "Tokenizar con el procesador de pagos para que los números de tarjeta nunca lleguen a tus sistemas",
        "q": "El nuevo sistema debe guardar números de tarjeta para facturación recurrente. ¿Diseño más defendible?",
        "wrong": [
          "Cifrar los números de tarjeta en la base de datos con AES-256 y guardar la clave en una bóveda separada",
          "Hashear los números de tarjeta",
          "Guardarlos en texto plano tras el cortafuegos"
        ],
        "x": "La mejor forma de proteger datos de tarjeta es no tenerlos: la tokenización retira los PAN de tu alcance por completo. El cifrado aún te deja con las claves."
      },
      "679cb05c-ffeb-4928-b574-0730ea2a9cae": {
        "a": "Retirar o reemplazar el SDK, auditar qué envió y divulgar como se requiera",
        "q": "Atrapan a un SDK de analítica de terceros en la app móvil enviando listas de contactos a sus servidores. ¿Respuesta más defendible?",
        "wrong": [
          "Pedir al proveedor del SDK que deje de recoger contactos en su próxima versión y mantenerlo en la app mientras tanto",
          "Tratar las listas de contactos como no sensibles",
          "Confiar en que los usuarios aceptaron"
        ],
        "x": "Los permisos de tu app se vuelven los del SDK: verifica los SDK como proveedores, minimiza sus datos y monitorea su tráfico."
      },
      "79b29da2-d187-4773-855e-8ae9e8c11a09": {
        "a": "Recuperación de clave M-of-N con conocimiento dividido entre varios custodios",
        "q": "La única copia de la clave maestra de cifrado la tiene un administrador que acaba de renunciar. ¿Diseño de recuperación más defendible?",
        "wrong": [
          "Pedir al administrador saliente que entregue la clave a su gerente, que se vuelve el nuevo poseedor único",
          "Mantener un solo poseedor de clave por simplicidad, porque un solo poseedor simplifica la gestión y evita errores de coordinación entre custodios",
          "Tratar la clave como si no necesitara plan de recuperación, ya que la clave rara vez se usa y el riesgo de pérdida sigue siendo teórico"
        ],
        "x": "Los poseedores únicos de claves son puntos únicos de falla y de coerción: la custodia dividida hace que las claves sobrevivan a las personas."
      },
      "8c48fa5e-5ad5-4abb-a0b3-e168840ef941": {
        "a": "Ajustar políticas por clasificación de datos y contexto del usuario con flujos aprobados en lista blanca",
        "q": "La DLP bloquea a diario los archivos legítimos del equipo de I+D, así que se pasaron a unidades personales. ¿Ajuste más defendible?",
        "wrong": [
          "Bloquear con más agresividad y disciplinar a quien use unidades personales para eludir la DLP",
          "Desactivar la DLP para I+D",
          "Permitir unidades personales como solución"
        ],
        "x": "Una DLP que bloquea el trabajo real enseña a eludirla: políticas precisas más rutas aprobadas mantienen seguridad y productividad."
      },
      "8eae2f73-78cb-4333-af42-f6ff1b08b10a": {
        "a": "Desactivar TLS 1.0/1.1 y los cifrados débiles, por etapas con monitoreo de compatibilidad",
        "q": "La página de pago aún negocia TLS 1.0 para «clientes viejos». ¿Corrección más defendible?",
        "wrong": [
          "Mantener TLS 1.0 para clientes viejos y mostrarles un aviso recomendando actualizar su navegador",
          "Mantenerlo, ya que TLS 1.0 está bien internamente, ya que aún funciona para navegadores modernos que lo negocian por defecto",
          "Priorizar clientes viejos sobre la seguridad, porque perder esos clientes costaría más que el riesgo criptográfico asumido"
        ],
        "x": "La negociación de protocolo deja que el atacante elija la opción más débil: el servidor debe retirar las opciones débiles, no esperar que los clientes elijan bien."
      },
      "a5754396-9275-41e1-a38a-841b95751b92": {
        "a": "Mover las claves a un KMS o HSM con controles de acceso y auditoría",
        "q": "La base de datos usa cifrado transparente, pero las claves están en un archivo de configuración junto a la base. ¿Corrección más defendible?",
        "wrong": [
          "Mantener las claves en el archivo de configuración pero restringir sus permisos a la cuenta de servicio de la base de datos",
          "Confiar solo en TDE",
          "Dejarlo así; nadie sabe que el archivo está ahí"
        ],
        "x": "Una clave junto a los datos es decoración: quien lee el disco lee la clave. Separa la clave, controla su acceso, registra cada uso."
      },
      "ab78fda2-e564-44b9-b2f6-093c47f94367": {
        "a": "Definir clases con reglas de manejo, luego etiquetar los datos y aplicar controles por clase",
        "q": "La empresa no tiene clasificación de datos: cada archivo recibe el mismo trato. ¿Primer paso más defendible?",
        "wrong": [
          "Cifrar cada archivo con la misma clave de toda la empresa, para que cada documento reciba la misma protección fuerte",
          "Tratar la clasificación como burocracia",
          "Tratar todos los datos como públicos"
        ],
        "x": "La protección sin clasificación es adivinanza: no puedes cifrar «todo» sensatamente. Las clases dicen a cada sistema qué protege y con qué fuerza."
      },
      "ac917c59-5064-4646-a6ee-7ef12454bf2a": {
        "a": "Sanitizar según NIST 800-88 — clear, purge o destroy según medio y clasificación — con certificados de destrucción",
        "q": "Discos dados de baja se venden a un reciclador sin borrado «para ahorrar tiempo». ¿Proceso más defendible?",
        "wrong": [
          "Formatear rápido los discos antes de la venta, lo que retira las tablas de archivos para que los datos no se encuentren",
          "Confiar en que el reciclador los borrará",
          "Tratar los discos viejos como sin valor"
        ],
        "x": "Revender sin sanitizar es una brecha con pasos extra: el comprador recibe tus datos gratis. El nivel de sanitización sigue la clasificación de los datos."
      },
      "b304583b-6b19-4fec-8407-d2b1bb3ed12f": {
        "a": "Marca de agua forense: marcas invisibles por destinatario que identifican la fuente de una fuga",
        "q": "Una presentación de la junta filtrada se rastrea por su marca de agua única hasta un destinatario. ¿Qué lo hizo posible?",
        "wrong": [
          "La gestión de derechos digitales, que impidió reenviar la presentación y registró el intento",
          "El filtrador confesó",
          "Los metadatos de la presentación contenían el nombre del autor, porque el nombre del autor en los metadatos basta para identificar la fuente de la fuga"
        ],
        "x": "Las marcas de agua no evitan fugas; las atribuyen. La disuasión es saber que la copia es rastreable hasta ti."
      },
      "bf198933-42a6-4a4d-a5f5-361d7184f2e3": {
        "a": "Vistas de privilegio mínimo para soporte más DLP en herramientas de colaboración",
        "q": "Una sesión de pantalla compartida de un proveedor expuso toda la base de datos de clientes a su técnico de soporte. ¿Control más defendible?",
        "wrong": [
          "Confiar en el NDA del proveedor, que cubre todo lo que su personal ve durante sesiones de soporte",
          "Dar a los proveedores acceso completo para ayudar",
          "Tratar las pantallas compartidas como temporales"
        ],
        "x": "El acceso de soporte debe limitarse al problema: vistas de tabla completa para restablecer una contraseña es sobreexposición por diseño."
      },
      "c6dfeedb-d403-490d-94c4-b0d6d08c4b88": {
        "a": "Migrar a Argon2, bcrypt o scrypt con sales únicas, rehasheando en el próximo inicio de sesión",
        "q": "Las contraseñas se hashean con MD5 «porque es rápido». ¿Corrección más defendible?",
        "wrong": [
          "Agregar una sal única de empresa a los hash MD5, lo que detiene las tablas arcoíris",
          "Mantener MD5, ya que es un hash",
          "Tratar la velocidad como una característica"
        ],
        "x": "El hashing de contraseñas debe ser lento por diseño: MD5 cae ante GPU en horas. Las sales detienen tablas arcoíris; los factores de trabajo detienen la fuerza bruta."
      },
      "c9871b5d-52ba-4808-9ff2-b418ec230e7f": {
        "a": "Impresión segura con liberación por credencial en la impresora",
        "q": "A diario se encuentran documentos sensibles en la impresora compartida. ¿Corrección más defendible?",
        "wrong": [
          "Escribir a quienes dejan documentos y poner un recordatorio sobre la impresora",
          "Tratar las impresoras como sin problema de seguridad, porque las impresoras están en locales seguros accesibles solo al personal",
          "Retirar todas las impresoras, ya que retirar las impresoras dañaría procesos que aún dependen del papel"
        ],
        "x": "El papel es datos: la corrección es que la impresora guarde el trabajo hasta que llegue la persona, no esperar que la gente se apure."
      },
      "cc4105ee-5fd5-4658-ad67-49db292b3b28": {
        "a": "DLP y puerta de cifrado de correo para captarlo, más una ruta de acceso remoto aprobada",
        "q": "Un empleado envía por correo una hoja de cálculo con números de seguro social a una dirección personal «para trabajar desde casa». ¿Respuesta en capas más defendible?",
        "wrong": [
          "Pedir al empleado que borre el correo de la cuenta personal y recordarle la política",
          "Tratar los números de seguro social por correo como normal",
          "Tratar el monitoreo DLP como espionaje"
        ],
        "x": "La gente exfiltra por el hueco más fácil: bloquea la ruta mala Y ofrece la buena, o la solución alternativa solo se mueve."
      },
      "d91a2b1e-1af0-41fc-a684-d9caa058cb4e": {
        "a": "Bloquear por defecto, permitir solo unidades cifradas aprobadas para roles definidos",
        "q": "Las unidades USB están permitidas en todas las estaciones sin política. ¿Control más defendible?",
        "wrong": [
          "Confiar en el antivirus para escanear unidades USB al insertarlas",
          "Permitir USB por comodidad",
          "Suponer que nadie usa USB"
        ],
        "x": "El USB no controlado es un hueco de doble sentido: los datos salen, el malware entra. Pon la necesidad en lista blanca, cifra el medio, registra el uso."
      },
      "f952dcd9-6231-4232-8471-3abebc2a3dba": {
        "a": "Cifrado de disco completo en todos los endpoints más MDM con borrado remoto",
        "q": "Roban de un auto una laptop con toda la base de RR. HH., sin cifrar, sin MDM. ¿Corrección de programa más defendible?",
        "wrong": [
          "Denunciar el robo a la policía y concentrarse en recuperar la laptop antes de decidir otros cambios",
          "Tratar los datos de RR. HH. como poco sensibles, porque rara vez roban laptops y los datos de RR. HH. son poco sensibles para un ladrón",
          "Suponer que rara vez roban laptops, ya que el robo de hardware es raro y la mayoría de ladrones simplemente revende la máquina"
        ],
        "x": "El hardware robado es un cuándo, no un si: el cifrado convierte el robo en pérdida de hardware, no en brecha. El MDM agrega el borrado para la ventana."
      },
      "ff58f176-d348-4b1d-821c-3d07fafd9531": {
        "a": "Rotar la credencial de inmediato, limitar el reemplazo a privilegio mínimo, auditar el uso y pasar los secretos a inyección en tiempo de ejecución con escaneo en CI",
        "q": "La app móvil sale con una contraseña de base de datos incrustada usada por 50,000 instalaciones. ¿Respuesta más defendible?",
        "wrong": [
          "Mover la contraseña al código nativo en la próxima versión para que sea mucho más difícil de extraer",
          "Aceptar que es demasiado tarde",
          "Suponer que los usuarios no descompilarán la app"
        ],
        "x": "Los secretos entregados son secretos públicos: la rotación cierra la ventana, la auditoría dice si se usó, y el escaneo en CI evita que se repita."
      }
    },
    "summary": "Clasificación, cifrado, claves y DLP en escenarios tipo examen. (Dominio 3.0)",
    "title": "Arquitectura de seguridad: escenarios de protección de datos"
  },
  "secplus-resilience-scenarios": {
    "cards": {
      "0d1a8071-d0c3-467a-9e4c-6abdf813c902": {
        "a": "Una región no es un plan de DR: replica y prueba la recuperación a otra región o proveedor",
        "q": "La estrategia de DR es «estamos en la nube». ¿Corrección más defendible?",
        "wrong": [
          "Confiar en el despliegue multi-AZ dentro de una región, que ya cuenta como recuperación ante desastres",
          "Las nubes no fallan",
          "Tratar DR como pensamiento heredado"
        ],
        "x": "Las regiones en la nube también fallan: sin replicación ni procedimientos probados, «estamos en la nube» es una esperanza con logo."
      },
      "10d74b84-bb67-4ae0-914b-6a1f3ad9abd6": {
        "a": "Un runbook documentado y probado que fije el orden de apagado y arranque",
        "q": "Nadie conoce el orden de apagado ordenado, y la última interrupción corrompió la base de datos. ¿Corrección más defendible?",
        "wrong": [
          "Cortar la energía más rápido durante interrupciones para que la base de datos tenga menos tiempo de escribir transacciones parciales",
          "Tratarlo como mala suerte, porque fue mala suerte y la próxima interrupción saldrá mejor",
          "Tratar todos los apagados como iguales, ya que todos los apagados se parecen y el orden no importa realmente"
        ],
        "x": "Los apagados desordenados corrompen el estado: el runbook hace el orden explícito y ensayado, no improvisado a las 3 a. m."
      },
      "14b37260-61e6-4636-b19e-ed67283bd9aa": {
        "a": "Agregar replicación o clustering acorde al RPO",
        "q": "La base de datos corre en un maestro único sin réplica. ¿Cambio más defendible?",
        "wrong": [
          "Confiar en respaldos nocturnos, que pueden restaurar el maestro único si falla",
          "Tratar los maestros como confiables",
          "Las réplicas solo sirven tráfico de lectura, porque las réplicas solo sirven para descargar lecturas y no para recuperación"
        ],
        "x": "La réplica es el RPO hecho real: sin ella, recuperar significa restaurar el respaldo de anoche y perder el día."
      },
      "24805345-97b5-442d-b477-b4f44a95ca71": {
        "a": "Agregar una segunda ruta diversa, idealmente un segundo proveedor con entrada separada al edificio",
        "q": "La empresa tiene un solo ISP y el SLA promete 99.99% de disponibilidad. ¿Corrección más defendible?",
        "wrong": [
          "Confiar en el SLA de 99.99%, ya que el operador está obligado por contrato a mantener el enlace activo",
          "Un buen ISP basta",
          "Tratar 99.99% como fácil para un proveedor, porque un solo proveedor con buen SLA alcanza fácilmente ese nivel de disponibilidad"
        ],
        "x": "Los SLA de operador pagan créditos, no continuidad: la disponibilidad real viene de rutas diversas, idealmente proveedores y entradas diversos."
      },
      "4be235b2-a8be-4ab1-9c31-a7d5b7b041ab": {
        "a": "99.9% permite unas 9 horas de inactividad al año, incluido mantenimiento, lo que un servidor no puede entregar",
        "q": "Ventas promete 99.9% de disponibilidad en un despliegue de un solo servidor. ¿Corrección más defendible?",
        "wrong": [
          "Aceptar la promesa, ya que el mantenimiento nocturno no cuenta en la cifra de disponibilidad",
          "Tratar los nueves como marketing",
          "Los servidores únicos son bastante confiables"
        ],
        "x": "La matemática de disponibilidad es implacable: las promesas deben seguir a la arquitectura. La redundancia, no el optimismo, entrega los nueves."
      },
      "531f6c7f-b1fc-4523-8803-911615da9b6d": {
        "a": "3-2-1: tres copias, dos medios distintos, una fuera del sitio",
        "q": "El único respaldo está en la misma SAN que producción. ¿Rediseño más defendible?",
        "wrong": [
          "Agregar una segunda SAN en el mismo rack que replique la primera, para que una falla de disco o controlador no pierda datos",
          "Mantenerlo en la misma SAN para restauraciones más rápidas",
          "Mantener una copia, ya que ya existe"
        ],
        "x": "Un respaldo que comparte el destino de producción es una copia, no un plan de recuperación. La copia fuera del sitio es la que sobrevive a fuego, inundación y ransomware."
      },
      "767359c9-8949-47f8-8562-6bda6e3328c2": {
        "a": "Rotación real fuera del sitio — instalación distinta, recuperación probada — porque el edificio es la falla compartida",
        "q": "Los respaldos en cinta rotan a un cuarto de almacenamiento en el mismo edificio. ¿Cambio más defendible?",
        "wrong": [
          "Mantener las cintas en el mismo edificio, ya que el cuarto es ignífugo y está en otro piso",
          "Saltar la rotación fuera del sitio; las cintas están obsoletas",
          "Suponer que el cuarto protege las cintas"
        ],
        "x": "Fuego, inundación y robo no respetan pisos: fuera del sitio significa otra zona de riesgo, y la recuperación debe demostrarse, no suponerse."
      },
      "7a27c396-8779-46a9-98fb-d0f05da2d1b6": {
        "a": "Un plan de comunicación de crisis con responsables nombrados, plantillas y revisión legal",
        "q": "Una brecha golpea a medianoche y nadie sabe quién notifica a clientes o reguladores. ¿Preparación más defendible?",
        "wrong": [
          "Dejarlo al equipo de relaciones públicas, que maneja toda la comunicación externa y puede decidir esa noche",
          "No decir nada y esperar",
          "Dejar que el CEO decida en vivo, porque el CEO sabrá decidir en vivo según las circunstancias del momento"
        ],
        "x": "Los deberes de notificación tienen relojes: el plan nombra quién decide, quién escribe y quién llama, antes de la llamada de medianoche."
      },
      "7d177600-edc2-4c72-b4f5-4cf51beda87c": {
        "a": "Pruebas de carga mensuales bajo la carga real del edificio",
        "q": "El generador nunca se ha probado bajo carga; «arranca bien». ¿Programa más defendible?",
        "wrong": [
          "Hacerlo funcionar sin carga cinco minutos cada semana, ya que un generador que arranca de forma confiable soportará la carga",
          "Probarlo durante la próxima interrupción real, porque un generador que arranca de forma confiable necesariamente soportará la carga del edificio",
          "Suponer que los generadores son confiables"
        ],
        "x": "Los generadores no probados son el multiplicador de interrupciones clásico: la prueba debe demostrar que soporta la carga real, no solo que gira."
      },
      "87b99366-7c93-4169-acc6-7da286a18e0e": {
        "a": "Tiempo de reconstrucción y riesgo de error de lectura irrecuperable: pasar a RAID 6/10 o codificación de borrado",
        "q": "El arreglo corre RAID 5 en doce discos de 12 TB. ¿Preocupación más defendible?",
        "wrong": [
          "Agregar un repuesto en caliente, para que un disco fallado se reemplace automáticamente y el arreglo se reconstruya sin riesgo",
          "Tratar RAID 5 como el estándar",
          "Discos más grandes hacen RAID 5 más seguro, porque discos más grandes reducen la cantidad de discos y así la probabilidad de falla"
        ],
        "x": "Las reconstrucciones RAID 5 leen cada disco sobreviviente: con discos enormes la reconstrucción tarda días, y un sector malo la termina. RAID 6/10 o la codificación de borrado encaja."
      },
      "a54d05bf-ec31-4f9c-8020-51e926c4947e": {
        "a": "Bajar los TTL mucho antes del corte",
        "q": "La conmutación planeada del centro de datos está fijada, pero los TTL DNS son de 24 horas. ¿Preparación más defendible?",
        "wrong": [
          "Bajar los TTL durante la conmutación misma, una vez confirmado que el nuevo sitio funciona",
          "Ignorar los TTL, ya que los cambios DNS son instantáneos",
          "Dejar los TTL, ya que no importan"
        ],
        "x": "La caché DNS obedece el TTL que publicaste ayer: la velocidad de corte se decide antes del evento, no durante."
      },
      "a5f9a1e9-29b1-48af-90f1-e13ccad8011e": {
        "a": "Replicación continua de configuraciones o reconstrucciones guiadas por IaC",
        "q": "Las configuraciones del sitio alterno tienen seis meses de atraso. ¿Corrección más defendible?",
        "wrong": [
          "Actualizar las configuraciones del sitio alterno durante la conmutación, una vez confirmado que producción cayó",
          "Tratar las configuraciones viejas como suficientemente cercanas",
          "Los sitios de DR no necesitan configuraciones actuales, porque los sitios de recuperación no necesitan configuraciones actuales para arrancar"
        ],
        "x": "Conmutar a configuraciones viejas falla distinto pero igual: el sitio de recuperación debe seguir a producción, automáticamente."
      },
      "aa96512f-8414-4f01-a5c5-c628554f3db2": {
        "a": "Los sitios fríos no pueden cumplir un RTO de dos horas: usa un sitio caliente o tibio, o cambia el RTO",
        "q": "Se elige un sitio frío para cumplir un RTO de dos horas. ¿Corrección más defendible?",
        "wrong": [
          "Mantener el sitio frío, porque es más barato y el equipo puede restaurar rápido si el equipo se pide por adelantado",
          "Renegociar el RTO después de un desastre, porque el RTO puede renegociarse una vez declarado el desastre y aclaradas las prioridades",
          "Dos horas sobran para un sitio frío, ya que el equipo puede adquirir el equipo y restaurar los sistemas esenciales en dos horas"
        ],
        "x": "Frío significa edificio vacío: adquirir y restaurar en dos horas es ficción. El tipo de sitio debe coincidir con el RTO que el negocio firmó."
      },
      "b3dbaf08-e698-4a62-b2ad-c028f7a4d73f": {
        "a": "El proceso de lecciones aprendidas está roto: las acciones necesitan responsables, fechas límite y verificación",
        "q": "La misma causa raíz causó tres interrupciones este año, y cada post-mortem recomendó la misma corrección. ¿Lectura más defendible?",
        "wrong": [
          "Los ingenieros son descuidados y necesitan recapacitación en procedimientos de cambio",
          "Mala suerte",
          "Los post-mortem mismos son la corrección"
        ],
        "x": "Los incidentes repetidos son una falla de gestión, no técnica: sigue cada acción hasta cerrarla o el post-mortem fue teatro."
      },
      "bbead82a-71c7-4448-8e66-2cf39a714821": {
        "a": "Aumentar la frecuencia de respaldos (o agregar replicación) para cumplir el RPO de una hora",
        "q": "El contrato exige un RPO de una hora, pero los respaldos corren cada noche. ¿Cambio más defendible?",
        "wrong": [
          "Mantener respaldos nocturnos, ya que son la norma de la industria, y explicar la brecha en la próxima revisión de servicio",
          "Tratar el RPO como aspiracional",
          "Renegociar el contrato a la baja"
        ],
        "x": "El RPO es la pérdida máxima de datos que el negocio acepta: respaldos nocturnos garantizan hasta 24 horas de pérdida. El calendario debe satisfacer el contrato."
      },
      "bf5114fa-0d3f-4bcc-ae7e-a6755bb1f84d": {
        "a": "Copias inmutables o fuera de línea — air-gapped, Object Lock o cinta — que ninguna credencial comprometida pueda borrar",
        "q": "Un ransomware cifró producción y los respaldos en línea la misma noche. ¿Rediseño más defendible?",
        "wrong": [
          "Respaldar más seguido, para que la última copia en línea sea más nueva que el cifrado, y mantener los respaldos en la red",
          "Mantener respaldos en línea, ya que las restauraciones fuera de línea son demasiado lentas",
          "Pagar el rescate más rápido"
        ],
        "x": "Los respaldos en línea viven en el radio de impacto: el ransomware los caza primero. La inmutabilidad pone la recuperación fuera del alcance del atacante."
      },
      "c68e73e4-1c8a-48b3-bc9c-e68f72a1ea09": {
        "a": "Ejercicios de mesa, luego simulaciones, luego pruebas de conmutación completa con una cadencia",
        "q": "El plan de DR se escribió hace tres años y nunca se ha probado. ¿Programa más defendible?",
        "wrong": [
          "Hacer que el plan sea revisado y firmado de nuevo por el equipo directivo, ya que está bien escrito",
          "Evitar pruebas, que podrían causar interrupciones",
          "Guardarlo solo para desastres naturales, porque se escribió para desastres naturales y no para incidentes cibernéticos"
        ],
        "x": "Los planes se pudren: personal, sistemas y proveedores cambiaron. Las pruebas pasan de discusión a simulación a conmutación real, según calendario."
      },
      "da34e00c-b40d-4594-9994-bdde6209210d": {
        "a": "Cada cambio sale con un plan de reversión probado",
        "q": "Cada ventana de cambio carece de plan de reversión «porque revertir es admitir el fracaso». ¿Estándar más defendible?",
        "wrong": [
          "Corregir hacia adelante en cada cambio, ya que revertir desperdicia tiempo y los buenos ingenieros rara vez lo necesitan",
          "Tratar revertir como fracaso, porque tratar revertir como fracaso desalienta los cambios necesarios",
          "Los buenos cambios no necesitan reversión, ya que los buenos cambios, bien probados, no necesitan plan de reversión"
        ],
        "x": "Los cambios fallan: la pregunta es si la falla es una reversión de 10 minutos o un incidente de 10 horas. Los planes de reversión son obligatorios."
      },
      "e2e749f3-2676-4d49-bddf-230bd40a50ba": {
        "a": "Revisar y probar el plan después de cada cambio de arquitectura",
        "q": "El plan de DR se actualizó por última vez antes de la migración a la nube. ¿Mantenimiento más defendible?",
        "wrong": [
          "Actualizar el plan después del próximo incidente, cuando las brechas se conozcan por experiencia real",
          "Tratar el plan como atemporal, porque el plan sigue válido mientras los objetivos de recuperación no cambien",
          "La nube volvió obsoleto el DR, ya que la nube proporciona redundancia y vuelve obsoleta la recuperación ante desastres"
        ],
        "x": "Los planes de DR se pudren con cada migración: la cadencia de revisión debe seguir la cadencia de cambio, o el plan es ficción."
      },
      "e78909dc-fbc2-4a28-ab0d-18ba88285055": {
        "a": "Las instantáneas no son respaldos: copia a medios separados en un sitio separado",
        "q": "Las instantáneas son el único «respaldo»: mismo arreglo, mismo sitio. ¿Corrección más defendible?",
        "wrong": [
          "Las instantáneas cuentan como respaldos, porque pueden restaurar cualquier archivo a un punto anterior rápidamente",
          "Las instantáneas en el mismo arreglo están bien",
          "Las instantáneas superan a los respaldos fuera del sitio, porque las instantáneas restauran más rápido que los respaldos tradicionales fuera del sitio"
        ],
        "x": "Una instantánea es un puntero, no una copia: falla del arreglo, ransomware o pérdida del sitio se llevan las instantáneas. Medios separados, sitio separado."
      },
      "ee3ce63b-071b-425e-acc5-4804ae2bffb1": {
        "a": "Dimensionar el UPS para puentear el tiempo de arranque del generador con margen",
        "q": "El UPS dura diez minutos pero el generador necesita veinte para tomar la carga. ¿Corrección más defendible?",
        "wrong": [
          "Mantener diez minutos de autonomía de UPS, ya que los generadores arrancan más rápido en interrupciones reales",
          "Tratar diez minutos como el estándar, porque diez minutos es el estándar de la industria para UPS de centro de datos",
          "Usar el UPS solo para protección contra sobretensiones, ya que su función real es filtrar sobretensiones y no puentear el arranque del generador"
        ],
        "x": "La resiliencia de energía es una cadena: el UPS cubre exactamente el tiempo de arranque del generador más margen. Un puente de diez minutos sobre una brecha de veinte es una interrupción."
      },
      "f6b42eb5-6618-43ee-8fbe-27e6c6cc9fa8": {
        "a": "Pruebas de restauración programadas: un respaldo sin restauración probada es una oración",
        "q": "Los respaldos terminan cada noche y reportan éxito, pero nadie ha restaurado uno jamás. ¿Programa más defendible?",
        "wrong": [
          "Confiar en los informes nocturnos de éxito, que confirman que cada tarea escribió sus datos sin errores",
          "Suponer que las restauraciones siempre funcionan, porque las restauraciones siempre funcionan cuando los respaldos reportan éxito",
          "Evitar pruebas de restauración para proteger producción, ya que probar restauraciones arriesga perturbar producción y consumir recursos"
        ],
        "x": "Los informes de éxito miden la escritura, no la lectura: las restauraciones fallan por corrupción, claves faltantes y procedimientos equivocados. Prueba la lectura."
      },
      "f818c3ff-3090-422c-8eb9-6abebb0b6eaf": {
        "a": "Par HA o anycast: la puerta principal no puede ser un punto único de falla",
        "q": "El balanceador de carga es una instancia única frente a todo. ¿Corrección más defendible?",
        "wrong": [
          "Mantener un solo balanceador pero monitorearlo de cerca y guardar una configuración de repuesto lista para desplegar",
          "Mantener uno por simplicidad, porque un solo balanceador simplifica la operación y reduce costos de licencia",
          "Reemplazarlo con DNS round-robin, ya que DNS puede repartir solicitudes entre servidores sin equipo adicional"
        ],
        "x": "Cada solicitud cruza el balanceador: su falla es la falla de todos. Balanceadores redundantes con controles de salud lo resuelven."
      },
      "fc695be9-4a92-491c-8a8f-df826214f150": {
        "a": "Capacitación cruzada más runbooks probados: el factor bus de uno es una interrupción esperando vacaciones",
        "q": "Solo una ingeniera sabe restaurar los respaldos, y está de vacaciones. ¿Corrección más defendible?",
        "wrong": [
          "Confiar en que la ingeniera esté alcanzable por teléfono en vacaciones, y pagarle el tiempo que pase",
          "Saltar la documentación como gasto general, porque la documentación es un gasto general que solo sirve a los auditores",
          "Cancelar sus vacaciones, ya que sus vacaciones pueden moverse cuando ocurra un incidente de restauración"
        ],
        "x": "La recuperación no puede depender de la memoria de una persona: documenta el procedimiento, entrena un segundo par de manos, prueben juntos."
      },
      "fffe6160-bdf3-41d0-8aae-ba582f465fd0": {
        "a": "Restaurar desde respaldos limpios y verificados; pagar es una decisión legal y de negocio, no un atajo",
        "q": "Tras un ransomware, el director financiero pregunta si simplemente pagar. ¿Respuesta más defendible?",
        "wrong": [
          "Pagar, porque es más rápido que restaurar y la aseguradora reembolsará el rescate",
          "Pagar en cuotas",
          "Suponer que el seguro lo cubre"
        ],
        "x": "Pagar compra incertidumbre: los descifradores fallan, los datos ya están robados y a quienes pagan los vuelven a atacar. Los respaldos probados son la respuesta."
      }
    },
    "summary": "Respaldos, DR, RTO/RPO y HA en escenarios tipo examen. (Dominio 3.0)",
    "title": "Arquitectura de seguridad: escenarios de resiliencia y recuperación"
  },
  "secplus-concepts-scenarios": {
    "cards": {
      "009703fe-6597-4927-aa03-0633a5d7bbe4": {
        "a": "Separar construcción y despliegue: otra persona o una aprobación del pipeline libera los cambios",
        "q": "Un desarrollador que escribe código también lo despliega directo a producción. ¿Separación más defendible?",
        "wrong": [
          "Dar al desarrollador una segunda cuenta solo para despliegues, para que construcción y despliegue sean identidades separadas",
          "Confiar en desarrolladores senior para ambas cosas, porque se puede confiar en desarrolladores senior para desplegar su propio código",
          "Que el desarrollador envíe un correo antes de desplegar, ya que un correo antes del despliegue crea un rastro suficiente de la publicación"
        ],
        "x": "La separación de funciones significa que nadie puede crear y liberar un cambio a la vez: bloquea el fraude y la interrupción de «ups, funcionaba en mi laptop»."
      },
      "0bc1d3cf-7554-4129-ba0d-1ae635a18ebd": {
        "a": "Preventiva: detiene el uso no autorizado antes de que ocurra",
        "q": "El equipo de riesgos pregunta si una política de bloqueo de pantalla es preventiva o detectiva. ¿Clasificación más defendible y por qué importa?",
        "wrong": [
          "Detectiva, porque nota que un usuario quedó inactivo y registra el evento",
          "La distinción es solo académica, porque la distinción entre preventivo y detectivo es solo académica",
          "Todos los controles son preventivos, ya que todos los controles terminan previniendo algo de una forma u otra"
        ],
        "x": "Los controles se clasifican por función (preventivo/detectivo/correctivo) y naturaleza (técnico/administrativo/físico): un análisis de brechas que solo encuentra controles detectivos encontró una brecha real."
      },
      "0ee966bc-6748-4dfc-8ac6-192ebe7fb158": {
        "a": "Autenticación reforzada y revalidación de sesión en acciones sensibles",
        "q": "Los usuarios se autentican una vez en la mañana y siguen confiables todo el día, incluido el sistema financiero. ¿Endurecimiento más defendible?",
        "wrong": [
          "Cerrar sesión a todos cada hora, para que un token de sesión robado valga como máximo sesenta minutos",
          "Sesiones más largas mejoran la productividad",
          "Una solicitud MFA al año basta, porque una sola solicitud MFA al año basta para probar la identidad de los usuarios"
        ],
        "x": "La validación continua es un pilar de la confianza cero: una sesión secuestrada a las 10 a. m. hereda la confianza de la mañana salvo que las acciones sensibles reverifiquen."
      },
      "11242afa-e1b4-4cb7-95e2-441c91fa41e5": {
        "a": "Controles compensatorios: aislarlo en su propio segmento, permitir acceso solo vía host de salto y monitorearlo fuertemente",
        "q": "La sucursal opera un sistema de reloj de asistencia de diez años que no puede hacer MFA y no se puede parchear. Finanzas no financiará un reemplazo este año. ¿Enfoque más defendible?",
        "wrong": [
          "Dejarlo en la red principal, ya que funciona y nunca ha sido atacado en diez años",
          "Desconectarlo y usar hojas de tiempo en papel",
          "Abrirlo a internet para el proveedor"
        ],
        "x": "Cuando el control ideal es imposible, los controles compensatorios reducen el riesgo a un nivel aceptable: aislamiento más monitoreo contiene lo que el parcheo y MFA habrían evitado."
      },
      "1169a5ec-508e-4e3d-90a4-2fd43fd0318e": {
        "a": "La confianza no es el tema: las credenciales se roban, y el privilegio mínimo limita el daño",
        "q": "Un pasante pregunta por qué la empresa se preocupa por el «privilegio mínimo» cuando todos son confiables. ¿Explicación más defendible?",
        "wrong": [
          "El personal confiable no necesita controles de acceso, ya que los controles existen para detener empleados maliciosos",
          "El privilegio mínimo ralentiza demasiado el trabajo",
          "Los administradores están exentos, porque los administradores necesitan acceso completo para hacer su trabajo"
        ],
        "x": "El privilegio mínimo supone que las credenciales serán robadas: el daño lo limita lo que la cuenta podía alcanzar. Al personal «confiable» también lo pescan con phishing."
      },
      "17b12e9a-3b07-4242-b0e6-aedaa34b6269": {
        "a": "Credenciales individuales en cada entrada, incluido el muelle de carga",
        "q": "El centro de datos instaló bolardos, una esclusa y lectores de credencial, pero la puerta del muelle de carga usa un código compartido. ¿Corrección más defendible?",
        "wrong": [
          "Cambiar el código compartido del muelle cada mes y darlo solo al equipo de entregas",
          "Los códigos compartidos están bien para muelles, porque los códigos compartidos están bien para muelles de carga poco frecuentados",
          "Retirar la puerta del muelle, ya que retirar la puerta del muelle elimina por completo el problema de acceso"
        ],
        "x": "La responsabilidad exige atribución: un código compartido autentica a «alguien con el código», lo que no es autenticación alguna para respuesta a incidentes."
      },
      "23960c76-1332-41b7-86f2-e74fa1ebb9d7": {
        "a": "Describir los tres roles: el motor decide, el administrador configura, el punto de aplicación permite o bloquea",
        "q": "Una licitación de proveedor pide el «motor de políticas, administrador de políticas y punto de aplicación de políticas» de tu diseño de confianza cero. ¿Forma más defendible de responder?",
        "wrong": [
          "Explicar que un aparato realiza las tres funciones y nombrar el producto usado",
          "Son tres nombres comerciales para un cortafuegos",
          "La confianza cero no tiene tales componentes"
        ],
        "x": "NIST SP 800-207 divide el trabajo: el motor de políticas evalúa confianza, el administrador empuja configuración, y los puntos de aplicación (agentes, puertas) ejecutan permitir/denegar."
      },
      "33c5ce52-fe68-483c-8b95-da63bc357402": {
        "a": "Falló el registro: el lector autenticó pero no registró",
        "q": "El lector de credencial abre la puerta pero el registro de auditoría no muestra entrada para un visitante que estaba dentro. ¿Qué elemento AAA falló y cuál es la corrección?",
        "wrong": [
          "Falló la autenticación, así que las credenciales de visitante deben reemplazarse",
          "Falló la autorización, así que las reglas de la puerta deben reprogramarse",
          "Nada falló, ya que el visitante iba escoltado"
        ],
        "x": "AAA se divide en tres patas: la credencial autenticó, la puerta autorizó, pero el registro falló. Un evento de acceso que nadie puede reconstruir es una brecha."
      },
      "3710b180-f6dd-4d86-8305-70e894fb181b": {
        "a": "Alarma monitoreada por movimiento en áreas restringidas más grabaciones retenidas",
        "q": "Las grabaciones de CCTV solo se revisan después de incidentes. ¿Ruta de mejora más defendible?",
        "wrong": [
          "Instalar más cámaras para cubrir cada área y guardar grabaciones por más tiempo",
          "Confiar en las cámaras como disuasión",
          "Borrar grabaciones viejas para ahorrar disco, porque borrar grabaciones viejas ahorra disco y reduce la exposición"
        ],
        "x": "Las cámaras que nadie mira son forenses, no protectoras: combina grabación con alertas en tiempo real en las zonas que importan."
      },
      "3a3a3004-6bb1-4dcf-81d9-e349391b946f": {
        "a": "Rotar entre roles con entregas documentadas y solapamiento",
        "q": "Se propone rotación de puestos para el SOC pero los analistas temen perder experiencia. ¿Implementación más defendible?",
        "wrong": [
          "Mantener a cada quien en su especialidad, ya que la experiencia importa más que la rotación para analistas SOC",
          "Rotar personas fuera de la empresa",
          "Rotar solo ejecutivos, porque solo los ejecutivos necesitan entender varios roles en la organización"
        ],
        "x": "La rotación es control de seguridad y práctica de resiliencia: evita dependencia de una persona y expone procesos que solo funcionan en la cabeza de una persona."
      },
      "3de40785-c9f4-47d8-858a-240e92d038c1": {
        "a": "Defensa en profundidad significa capas distintas de tipos de control distintos, no dos cajas idénticas",
        "q": "La junta quiere «defensa en profundidad» pero el presupuesto cubre un proyecto. El CISO propone agregar un segundo cortafuegos detrás del primero, del mismo proveedor. ¿Corrección más defendible?",
        "wrong": [
          "Dos cortafuegos son defensa en profundidad, siempre que ambos tengan firmas actualizadas a diario",
          "Gastarlo en el cortafuegos más caro",
          "Una capa de clase empresarial basta"
        ],
        "x": "Dos cortafuegos idénticos fallan idénticamente ante el mismo exploit. La profundidad real superpone tipos de control distintos — preventivo, detectivo, correctivo — en red, endpoint, identidad y datos."
      },
      "6b5388d3-8fec-4e0c-8214-d9d38043e2b2": {
        "a": "Vacaciones obligatorias: otra persona hace la nómina por dos semanas consecutivas",
        "q": "La administradora de nómina ha procesado cada nómina sola por seis años y se resiste a las vacaciones. ¿Control más defendible?",
        "wrong": [
          "Dejarla seguir trabajando, ya que seis años de nóminas confiables prueban que se puede confiar en ella",
          "Darle un bono en su lugar",
          "Pasar la nómina a una contratación nueva, porque una contratación nueva aportaría una mirada fresca al proceso de nómina"
        ],
        "x": "Las vacaciones obligatorias son un control detectivo: el fraude que necesita al perpetrador presente para sostenerse se rompe cuando se va."
      },
      "72da92b5-f845-42b1-a5bd-777690feeb34": {
        "a": "Revisión real: evaluación de riesgos por cambio, evidencia de pruebas y plan de reversión",
        "q": "El comité asesor de cambios aprueba cambios de cortafuegos en masa cada viernes. ¿Reforma más defendible?",
        "wrong": [
          "Aprobar cambios más rápido para ayudar al negocio y revisar después los que causen problemas",
          "Saltar el comité para cambios de seguridad, porque el comité ralentiza los cambios urgentes de seguridad",
          "Disolver el comité, ya que el comité solo aprueba cambios sin revisión real"
        ],
        "x": "La gestión de cambios es un control preventivo: los cambios sin revisar son como se entregan interrupciones y puertas traseras. Cada cambio necesita revisión de riesgo y plan de reversión."
      },
      "768958f7-bf15-4c03-9f4b-8563bd70e32d": {
        "a": "El propietario de los datos lo clasifica y el acceso se limita a quienes necesitan saber",
        "q": "Una carpeta compartida contiene «salary_2024_final_FINAL.xlsx» visible para toda la empresa. ¿Corrección de clasificación más defendible?",
        "wrong": [
          "TI decide cuán sensible es, ya que gestiona la carpeta compartida y sus permisos",
          "Dejarlo visible por transparencia, porque la transparencia salarial fomenta la confianza en la empresa",
          "Renombrar el archivo para ocultarlo, ya que renombrar el archivo basta para ocultarlo de empleados curiosos"
        ],
        "x": "La clasificación empieza con el propietario de los datos — el lado del negocio que entiende su valor — y la «necesidad de saber» limita el acceso a quienes tienen un propósito legítimo."
      },
      "809fa60c-2555-49de-a6fb-ec0e3de2fe6a": {
        "a": "Denegación por defecto con permisos explícitos y documentados",
        "q": "La base de reglas del cortafuegos tiene diez años, 3,000 reglas, nadie sabe qué hace la mitad. ¿Principio de reconstrucción más defendible?",
        "wrong": [
          "Migrar las 3,000 reglas tal cual, por seguridad, y revisarlas después de la migración",
          "Permitir por defecto con bloqueos para IP malas conocidas",
          "Retirar el cortafuegos y usar cortafuegos de host"
        ],
        "x": "La denegación implícita es el valor seguro por defecto: todo lo no permitido explícitamente se bloquea. Una década de permisos acumulados es como los atacantes cruzan cortafuegos «empresariales»."
      },
      "88404247-88c9-4c81-a2f3-3676adc8245d": {
        "a": "Segmentación con denegación implícita entre zonas de confianza",
        "q": "Una prueba de penetración encuentra que el Wi-Fi de invitados puede llegar a la VLAN de finanzas. ¿Principio de diseño más defendible violado?",
        "wrong": [
          "El cortafuegos está mal configurado, así que la red de invitados debería eludirlo por completo",
          "Los invitados a veces necesitan acceso a finanzas",
          "El Wi-Fi es inherentemente inseguro, porque el Wi-Fi es inherentemente inseguro y no puede segmentarse"
        ],
        "x": "La segmentación de red impone privilegio mínimo en la capa de red: la ruta por defecto de la zona de invitados debería ser internet, nunca segmentos internos."
      },
      "8aa1ea05-c4aa-41fe-a95d-2217120cb0e6": {
        "a": "Aprobaciones firmadas y con ticket de un aprobador nombrado",
        "q": "Las solicitudes de cambio de cortafuegos se aprueban por correo por quien esté en línea. ¿Control de aprobación más defendible?",
        "wrong": [
          "La aprobación por correo de un gerente basta, ya que el correo muestra quién aprobó y cuándo",
          "La aprobación verbal es más rápida, porque la aprobación verbal es más rápida y los gerentes se conocen",
          "Las aprobaciones ralentizan la seguridad, ya que las aprobaciones ralentizan la seguridad y retrasan cambios urgentes"
        ],
        "x": "El no repudio significa que el aprobador no puede negarlo después: las aprobaciones necesitan identidad, marca de tiempo y registro; «quien estuviera en línea» no es nada de eso."
      },
      "9074e105-96f3-49b0-9fad-b69f30e26703": {
        "a": "Tratarla como comprometida: borrarla, rotar sus credenciales y tokens, y revisar su acceso",
        "q": "Se adopta el principio de «suponer la brecha». Roban una laptop de ventas de un hotel. ¿Respuesta más defendible?",
        "wrong": [
          "Borrarla remotamente y cerrar el incidente, ya que el borrado elimina todos los datos del dispositivo",
          "No hacer nada, ya que tenía cifrado de disco, porque el cifrado de disco vuelve inútil la laptop robada para un ladrón",
          "Esperar a ver si pasa algo, ya que es mejor esperar a ver si aparecen accesos sospechosos en los registros"
        ],
        "x": "Suponer la brecha significa actuar como si el atacante ya tuviera acceso: un comando de borrado puede nunca llegar, pero credenciales rotadas son inútiles para un ladrón de todos modos."
      },
      "b2e4050b-32d2-48b1-a6f7-54f3a286b6ac": {
        "a": "La biometría no se puede revocar: protege las plantillas y nunca la uses como único factor",
        "q": "La empresa quiere desplegar biometría para el centro de datos. ¿Precaución de registro más defendible?",
        "wrong": [
          "Las huellas no se pueden adivinar, así que un solo factor biométrico basta para el centro de datos",
          "Guardar plantillas en una carpeta compartida, porque las plantillas biométricas pueden guardarse como contraseñas ordinarias",
          "La biometría reemplaza por completo las contraseñas, ya que la biometría reemplaza por completo contraseñas y otros factores"
        ],
        "x": "Tienes diez dedos y dos ojos de por vida: una biometría comprometida está comprometida para siempre. Trata las plantillas como datos de alto valor y nunca como factor único."
      },
      "b6aa26e9-c7cf-433c-8a4f-57983d364ad0": {
        "a": "Ponerlos donde ningún usuario o proceso legítimo los tocaría jamás",
        "q": "Se proponen honeytokens: credenciales falsas plantadas en el entorno. ¿Despliegue más defendible?",
        "wrong": [
          "Plantarlos en la bandeja del CEO, ya que los atacantes siempre apuntan primero a los ejecutivos",
          "Decir a todo el personal dónde están",
          "Usarlos en lugar del SIEM, porque los honeytokens pueden reemplazar al SIEM como medio principal de detección"
        ],
        "x": "El engaño funciona cuando los falsos positivos son casi cero: un honeytoken en un flujo real te alerta sobre tu propio personal. Ponlo en territorio solo de atacantes."
      },
      "c42ed88b-a0dc-4ba9-9942-236e156e620f": {
        "a": "Identidad fuerte en todas partes primero: MFA en cada cuenta y app, antes de tocar la red",
        "q": "Tu empresa aún confía en todo lo que está dentro de la red de oficina: sin MFA en apps internas, VLAN planas, carpetas compartidas abiertas a todos. El CEO pregunta dónde debería empezar una migración a confianza cero. ¿Primer paso más defendible?",
        "wrong": [
          "Reconstruir primero la red en muchas VLAN, ya que la segmentación es el fundamento de la confianza cero",
          "Comprar un aparato NAC y llamarlo confianza cero, porque un aparato NAC puede aplicar confianza cero sin tocar las cuentas",
          "Poner un cortafuegos más grande en el borde de internet"
        ],
        "x": "La identidad es el nuevo perímetro: sin autenticación fuerte, la segmentación de red solo reordena a quién suplanta el atacante. MFA mata la ruta de reutilización de credenciales que las redes planas invitan."
      },
      "d66ee4b2-ddd6-49bb-9070-8de1536b56f4": {
        "a": "La oscuridad no es un control: corrige la autenticación",
        "q": "Un ingeniero propone ocultar el panel de administración en una URL aleatoria en lugar de corregir su autenticación rota. ¿Respuesta más defendible?",
        "wrong": [
          "Ocultar la URL es un control principal válido si la ruta es suficientemente larga y aleatoria",
          "Retirar el panel de administración por completo, porque retirar el panel de administración elimina por completo la superficie de ataque",
          "Mantener la URL secreta y dejar la autenticación, ya que la URL secreta basta para mantener a los atacantes lejos del panel"
        ],
        "x": "La seguridad por oscuridad falla en el momento en que el secreto se filtra, y los escáneres encuentran rutas «ocultas» en minutos. Puede complementar controles reales pero nunca reemplazarlos."
      },
      "d6e186fd-6839-4a4d-b385-5242a30bc02c": {
        "a": "Una esclusa o torniquete con credencial obligatoria en cada entrada",
        "q": "La oficina nueva tiene una puerta lateral trabada abierta para fumadores, eludiendo el lector de credencial. ¿Corrección física más defendible?",
        "wrong": [
          "Poner un letrero pidiendo cerrar la puerta y recordar a los fumadores en la próxima reunión del personal",
          "Retirar el lector de credencial",
          "Permitir acceso por la puerta principal solo los fines de semana"
        ],
        "x": "El control de acceso físico falla en la puerta más débil: seguir a otro derrota un lector de $50,000 en segundos. Impone credencial en todas las entradas, sin excepciones."
      },
      "dbd84aba-a263-4678-a84d-62b0655b050d": {
        "a": "La pata de registro de AAA: los eventos SSO deben alimentar el SIEM con alertas",
        "q": "El nuevo despliegue SSO cubre la autenticación pero nadie planeó a dónde van los registros. ¿Brecha más defendible a cerrar?",
        "wrong": [
          "SSO reemplaza la necesidad de registro, porque cada inicio de sesión ya se verifica con MFA en el IdP",
          "Exportar registros trimestralmente para auditores",
          "Dejar los registros al proveedor IdP, porque el proveedor IdP conserva los registros y puede entregarlos cuando se pidan"
        ],
        "x": "AAA es autenticación, autorización y registro: sin registro, no puedes detectar el abuso de credenciales válidas, exactamente el escenario que SSO centraliza."
      },
      "e1c6303a-f8d3-4744-8ed4-4e4f2c200d36": {
        "a": "Sin anulaciones unilaterales: las emergencias usan un segundo aprobador predefinido, porque la anulación es la ruta de ataque",
        "q": "Las transferencias sobre $50,000 necesitan aprobación de dos personas, pero el CFO puede anular solo «en emergencias». ¿Corrección más defendible?",
        "wrong": [
          "Mantener la anulación del CFO, porque las emergencias necesitan velocidad y el CFO es el aprobador más senior",
          "Subir el umbral a $500,000",
          "Retirar aprobaciones para acelerar"
        ],
        "x": "El doble control falla en el momento en que una persona puede eludirlo: ingenieros sociales y defraudadores apuntan directo al proceso de excepción."
      }
    },
    "summary": "Zero trust, tipos de controles, AAA y controles físicos en decisiones reales.",
    "title": "Conceptos de seguridad: escenarios"
  },
  "secplus-crypto-scenarios": {
    "cards": {
      "046a4c93-1a28-4fb4-9224-50cc9a4839ec": {
        "a": "AES-256 para los datos, con la clave de datos envuelta asimétricamente o por un KMS",
        "q": "Respaldos de base de datos de 4 TB deben cifrarse. ¿Enfoque más defendible?",
        "wrong": [
          "Cifrar directo todo el respaldo de 4 TB con RSA usando la clave pública del servidor de respaldo",
          "XOR de los datos con una contraseña larga",
          "Comprimirlo, lo que también lo cifra, porque la compresión vuelve los datos ilegibles y así efectivamente cifrados"
        ],
        "x": "Los cifrados simétricos manejan datos en masa; el asimétrico maneja distribución de claves. Cifrar 4 TB directo con RSA es absurdo; el híbrido es el patrón estándar."
      },
      "2e12f0e8-ddcc-4be4-8d46-e0418d740bb1": {
        "a": "Desactivarlo: segmentar los clientes heredados y darles una ruta de migración",
        "q": "TLS 1.0 sigue activado «para clientes heredados». ¿Acción más defendible?",
        "wrong": [
          "Mantener TLS 1.0 activado por compatibilidad, ya que solo un puñado de clientes aún lo negocia",
          "Activar también SSL 3.0 para los clientes más viejos, porque activar también SSL 3.0 ayudaría a los clientes más viejos a conectarse",
          "Mover los clientes heredados a HTTP en texto plano, ya que mover clientes heredados a HTTP en texto plano simplifica su migración"
        ],
        "x": "TLS 1.0 tiene debilidades conocidas (BEAST y más). Mantenerlo por un puñado de clientes expone a todos los que negocian a la baja hacia él."
      },
      "316bd64a-21ce-4af5-9bbe-795377965c0b": {
        "a": "Monitorear registros de Certificate Transparency para tus dominios y alertar ante emisiones inesperadas",
        "q": "¿Cómo debería la empresa detectar certificados emitidos fraudulentamente para sus dominios?",
        "wrong": [
          "Revisar el certificado del sitio a mano cada mañana y comparar su huella con la de ayer",
          "Dejar el monitoreo CT a la CA",
          "Comprar más certificados para desplazar falsos"
        ],
        "x": "Los registros CT hacen visible toda emisión pública: monitorearlos atrapa certificados mal emitidos u obtenidos por un atacante para tus nombres."
      },
      "35d61e19-7104-437f-8933-cd4a4b0f3a5e": {
        "a": "HMAC con una clave compartida: integridad más autenticidad del remitente",
        "q": "Los archivos de registro deben demostrar que no fueron alterados en tránsito al SIEM. ¿Mecanismo más defendible?",
        "wrong": [
          "Una suma de comprobación MD5 enviada con cada lote de registros, que el SIEM recalcula y compara",
          "Un zip de registros protegido con contraseña, porque un zip protegido con contraseña garantiza que los registros no fueron alterados",
          "Confiar en la red interna"
        ],
        "x": "Un hash simple no prueba nada sobre quién lo envió; HMAC vincula la comprobación de integridad a un secreto que solo el remitente tiene."
      },
      "3d02b2a9-2d29-47fe-9abf-0186a646e760": {
        "a": "Firmar artefactos con una clave del pipeline y verificar la firma antes de desplegar",
        "q": "Las versiones publicadas deben demostrar que vinieron del pipeline de construcción. ¿Mecanismo más defendible?",
        "wrong": [
          "Publicar sumas SHA-256 de cada versión en la intranet para que operaciones las compare antes de desplegar",
          "Confiar en todo lo que venga del servidor de construcción, porque se puede confiar en todo lo que venga del servidor interno de construcción",
          "Enviar los binarios por correo a operaciones, ya que enviar binarios por correo a operaciones crea un rastro de entrega"
        ],
        "x": "La firma de código da autenticidad e integridad: el despliegue confía en la firma, no en la ruta de red que viajó el artefacto."
      },
      "3fb657b8-3932-43b4-aa84-d2a826c73df8": {
        "a": "Reemplazarlo con un token largo de un generador aleatorio criptográficamente seguro",
        "q": "El flujo de restablecimiento de contraseña genera tokens con MD5 de la marca de tiempo. ¿Corrección más defendible?",
        "wrong": [
          "Agregar una sal secreta al MD5 de la marca de tiempo, para que los atacantes no puedan reproducir el token",
          "Mantener MD5, ya que es un hash",
          "Hacer tokens más cortos por usabilidad, porque tokens más cortos son más fáciles de teclear para los usuarios"
        ],
        "x": "Los tokens de restablecimiento deben ser impredecibles: MD5-de-marca-de-tiempo es predecible para quien sepa aproximadamente cuándo se emitió. Usa la fuente aleatoria del sistema."
      },
      "40754308-a006-490d-b65d-f99435694af4": {
        "a": "Cifrado de disco completo con TPM más PIN",
        "q": "Las laptops tienen contraseñas de sistema pero no cifrado de disco. ¿Mejora más defendible?",
        "wrong": [
          "Poner una contraseña BIOS en cada laptop para que el disco no pueda arrancar por otra persona",
          "Exigir contraseñas de sistema más largas, porque contraseñas de sistema más largas compensan la ausencia de cifrado",
          "Saltar el cifrado por lento, ya que el cifrado de disco ralentiza las laptops y daña la productividad"
        ],
        "x": "Una contraseña de sistema es una puerta de software en un sistema encendido; retira el disco y desaparece. FDE con claves ligadas al hardware protege los datos en reposo."
      },
      "49025397-be47-467d-9306-a21573158548": {
        "a": "Una ceremonia de clave presenciada en hardware fuera de línea (un HSM), con custodia dividida",
        "q": "Las claves raíz de la nueva CA se generan en la laptop de un administrador «para ahorrar tiempo». ¿Proceso más defendible?",
        "wrong": [
          "Generar la clave raíz en un KMS en la nube, que es más rápido y ya validado FIPS",
          "Las laptops están bien para generar claves",
          "Tratar las ceremonias como teatro"
        ],
        "x": "Una clave raíz comprometida compromete todo lo que firme jamás. Ceremonias con testigos, hardware fuera de línea y custodia dividida hacen confiable la generación."
      },
      "4f8dbc57-9e9f-4d03-878d-b0af847e0afe": {
        "a": "Desplegar una CA interna, distribuir su raíz a dispositivos gestionados y emitir certificados correctos",
        "q": "El portal interno de RR. HH. usa un certificado autofirmado y el personal hace clic a través de advertencias a diario. ¿Corrección más defendible?",
        "wrong": [
          "Decir al personal que las advertencias son esperadas para este portal y agregar una nota a la capacitación de concientización",
          "Mover el portal a internet público",
          "Configurar navegadores para ocultar errores de certificado, porque configurar navegadores para ocultar errores elimina la fatiga de advertencias"
        ],
        "x": "La fatiga de advertencias es la vulnerabilidad real: personal entrenado a hacer clic a través de advertencias de certificado también lo hará ante un MITM real. La PKI interna retira las advertencias legítimamente."
      },
      "548c53a1-c03a-4747-9994-ed3c0e6cf327": {
        "a": "S/MIME o PGP con claves gestionadas y una historia clara de recuperación de claves",
        "q": "Los ejecutivos quieren «correo cifrado» para materiales de la junta. ¿Despliegue más defendible?",
        "wrong": [
          "Marcar el asunto CONFIDENCIAL para que las puertas de correo apliquen la protección correcta",
          "Poner a los miembros de la junta en copia oculta",
          "Usar cuentas personales de Gmail, porque las cuentas personales de Gmail ya ofrecen cifrado suficiente"
        ],
        "x": "El cifrado real de correo necesita gestión de claves: emisión, revocación, recuperación y capacitación. Un aviso no cambia nada sobre quién puede leer el mensaje."
      },
      "6c1573aa-401d-40b7-86f7-5aa9fc27fc18": {
        "a": "Recuperación de clave M-of-N: clave dividida para que M de N custodios puedan reconstruirla",
        "q": "Los respaldos cifrados necesitan recuperación de clave si el administrador se va, pero nadie debe tener las claves solo. ¿Diseño más defendible?",
        "wrong": [
          "Dar al CEO una copia de cada clave de respaldo, guardada en una caja fuerte en su oficina",
          "Enviar las claves por correo a todo el equipo",
          "Sin depósito; esperar que nadie se vaya"
        ],
        "x": "El depósito debe sobrevivir a la salida y al compromiso: M-of-N significa que ningún custodio único puede abusar de las claves, y la organización no queda bloqueada por una ausencia."
      },
      "6fcc28fc-b7bc-4747-81dc-caf37f104cdc": {
        "a": "Cambiar a un modo autenticado como AES-GCM, o agregar un HMAC (cifrar-luego-MAC)",
        "q": "La app cifra tokens de sesión con AES-CBC y sin MAC. ¿Corrección más defendible?",
        "wrong": [
          "Cambiar a modo ECB, que no tiene IV y así no puede atacarse por errores de padding",
          "Mantener CBC como está, porque mantener CBC como está evita cambiar un sistema que funciona",
          "Cifrar dos veces con CBC, ya que cifrar dos veces con CBC compensa la ausencia de MAC"
        ],
        "x": "CBC sin integridad deja a los atacantes alterar el texto cifrado y aprender texto plano por oráculos de error. El cifrado autenticado es el estándar."
      },
      "89f36739-97ed-4729-ad69-8c6e7d113021": {
        "a": "Agilidad criptográfica: inventariar dónde se usa cada algoritmo, preferir opciones híbridas poscuánticas donde existan, planear la migración",
        "q": "La junta pregunta sobre computadoras cuánticas rompiendo el cifrado. ¿Estrategia más defendible?",
        "wrong": [
          "Duplicar cada longitud de clave ahora, lo que basta para mantenerse delante de cualquier computadora cuántica",
          "Ignorarlo; lo cuántico está a décadas",
          "Migrar todo a algoritmos no probados ahora"
        ],
        "x": "Migrar en pánico es tan malo como ignorarlo: la agilidad — poder cambiar algoritmos — más un inventario es la postura defendible mientras los estándares se asientan."
      },
      "8cd2e933-be72-4ef7-9d6e-810c98cc6093": {
        "a": "Rotación programada más rotación por eventos (salida de personal, sospecha de compromiso), automatizada",
        "q": "Las claves de cifrado se rotan «cuando alguien se acuerda». ¿Programa de rotación más defendible?",
        "wrong": [
          "Rotar claves a diario a mano, para que ninguna clave se use más de un día",
          "Las claves nunca necesitan rotación",
          "Rotar solo cuando los auditores lo piden"
        ],
        "x": "La rotación limita el valor de una clave robada: prográmala como los parches, actívala como respuesta a incidentes y automatiza ambas."
      },
      "92555ecb-e5cc-4c60-8072-631a6f63c7dd": {
        "a": "Un módulo de seguridad de hardware: operaciones de clave resistentes a manipulación, validadas FIPS",
        "q": "Las claves de tarjeta de pago necesitan la protección más fuerte para PCI. ¿Almacenamiento más defendible?",
        "wrong": [
          "Un archivo de configuración legible solo por la cuenta de servicio de pagos, en un disco cifrado",
          "Mantener las claves en el servidor de aplicaciones",
          "Dividir la clave entre dos archivos de configuración, porque dividir la clave entre dos archivos de configuración la vuelve imposible de encontrar"
        ],
        "x": "Los HSM hacen cripto dentro de hardware endurecido que resiste extracción; los almacenes de claves por software no pueden dar la misma garantía a un auditor."
      },
      "97b35949-4daa-4d6f-a102-240dfdb1c16c": {
        "a": "Rechazar la blockchain: un registro encadenado por hash y firmado da la misma evidencia de manipulación sin la complejidad",
        "q": "Un proveedor promociona «registros de auditoría basados en blockchain» para un sistema de una sola empresa. ¿Evaluación más defendible?",
        "wrong": [
          "Comprarlo, ya que una blockchain da la evidencia de manipulación más fuerte posible para cualquier registro",
          "Comprarlo para impresionar auditores",
          "Los registros no necesitan integridad"
        ],
        "x": "Las blockchain resuelven confianza multipartita sin autoridad central: el registro de una sola empresa necesita integridad, que firmas y cadenas de hash proporcionan."
      },
      "b67c7dfb-27ff-4708-a151-dfde04509792": {
        "a": "Los hash confirman integridad, pero la deduplicación filtra si un archivo ya existe",
        "q": "La deduplicación de archivos usa hash SHA-256 para saltar subidas idénticas. ¿Advertencia de seguridad más defendible?",
        "wrong": [
          "SHA-256 está roto para este uso, así que el sistema de deduplicación debe cambiar a MD5 por velocidad",
          "La deduplicación es una forma de cifrado, porque la deduplicación es una forma de cifrado que protege los archivos",
          "No hay advertencia, ya que no hay ninguna advertencia de seguridad que señalar para la deduplicación"
        ],
        "x": "El almacenamiento definido por contenido tiene un canal lateral: un atacante puede sondear la existencia de archivos. El hashing de integridad está bien; el oráculo de deduplicación necesita manejo."
      },
      "c7c6cefd-c87f-4c65-b1fc-a3a60a1cf338": {
        "a": "TLS 1.2+ con suites de cifrado fuertes",
        "q": "Dos servicios necesitan intercambiar archivos grandes de forma segura por internet. ¿Diseño más defendible?",
        "wrong": [
          "Un protocolo de cifrado casero construido por el equipo, para que los atacantes no sepan cómo funciona",
          "Codificar los archivos en Base64 antes de enviarlos",
          "FTP en texto plano en un puerto no estándar"
        ],
        "x": "Usa protocolos probados: TLS da confidencialidad, integridad y autenticación en un estándar mantenido. La cripto casera es donde nacen las brechas."
      },
      "cfa2cafb-a399-41d9-be70-c3df234341d3": {
        "a": "Cambiar a bcrypt, Argon2 o scrypt",
        "q": "La app guarda contraseñas con SHA-256 sin sal «porque es rápido». ¿Corrección más defendible?",
        "wrong": [
          "Mantener SHA-256 pero agregar una sal única de empresa a cada contraseña antes de hashearla",
          "Cifrar las contraseñas con AES en su lugar",
          "Mover los hash a una tabla de base de datos separada"
        ],
        "x": "Los hash rápidos están hechos para atacantes: tablas arcoíris y GPU mastican SHA-256. El hashing de contraseñas debe ser deliberadamente lento y único por contraseña."
      },
      "d0f9df1d-1fd8-411c-8df8-9ecdae3f005d": {
        "a": "Un gestor de secretos o bóveda con inyección en tiempo de ejecución, más escaneo de secretos en CI",
        "q": "Claves API se confirman al repositorio «temporalmente» y terminan en imágenes de contenedor. ¿Práctica más defendible?",
        "wrong": [
          "Mantenerlas en el repositorio privado pero rotarlas una vez al año",
          "Codificarlas en Base64 en el repositorio",
          "Los repositorios privados lo hacen aceptable"
        ],
        "x": "Los secretos confirmados son secretos comprometidos: los repositorios se copian, las imágenes se comparten y «temporal» dura años. Inyecta en tiempo de ejecución desde una bóveda."
      },
      "d4e7063a-e26a-4b8b-9b6c-efe69d3e5029": {
        "a": "Emisión y renovación automatizadas con alertas de vencimiento",
        "q": "El certificado del sitio público vence el día del lanzamiento y nadie lo notó. ¿Programa más defendible?",
        "wrong": [
          "Comprar el certificado de mayor validez disponible y dar a una persona un recordatorio para renovarlo",
          "Un recordatorio de calendario compartido, porque un recordatorio de calendario compartido basta para seguir vencimientos de certificados",
          "Una persona renovando cada certificado a mano, ya que una sola persona responsable puede renovar cada certificado a mano"
        ],
        "x": "El vencimiento de certificados es un problema operativo resuelto: la automatización renueva, el monitoreo alerta. Una interrupción el día del lanzamiento por un certificado vencido es una falla de proceso."
      },
      "dbfb890b-5e5c-4855-a963-432aa9653034": {
        "a": "Un certificado comodín, entendiendo que una clave comprometida afecta los cuarenta subdominios",
        "q": "La empresa necesita certificados para cuarenta subdominios de un dominio. ¿Elección más defendible?",
        "wrong": [
          "Cuarenta certificados individuales gestionados a mano en una hoja de cálculo, renovados de uno en uno",
          "Un certificado compartido entre dominios sin relación",
          "Certificados autofirmados para los cuarenta"
        ],
        "x": "Los comodín cambian simplicidad operativa por radio de impacto: limita el riesgo deliberadamente, protege la clave privada en consecuencia y prefiere certificados SAN para nombres distintos."
      },
      "f0d9690b-e929-48e5-9e98-f0946ee22311": {
        "a": "DH no autenticado es MITM trivial: exige ECDHE autenticado",
        "q": "Un socio propone «Diffie-Hellman» para una integración nueva sin mencionar autenticación. ¿Objeción más defendible?",
        "wrong": [
          "Aceptarlo, porque Diffie-Hellman con un grupo de 4096 bits es bastante fuerte para detener la interceptación",
          "Aceptarlo; DH es irrompible",
          "Rechazar DH como obsoleto, porque Diffie-Hellman está obsoleto y debería rechazarse por completo"
        ],
        "x": "DH sin autenticación deja a un atacante sentarse en medio de ambos apretones de manos. La corrección es autenticar el intercambio, no abandonar DH."
      },
      "f94e1c5a-7335-4cae-8c0a-b371393ab5ee": {
        "a": "OCSP stapling: el servidor presenta una prueba fresca de revocación con el apretón de manos",
        "q": "El equipo de seguridad quiere comprobación de revocación que no llame a casa por cada usuario. ¿Mecanismo más defendible?",
        "wrong": [
          "Hacer que cada cliente descargue la CRL completa cada hora, para que nunca se necesite búsqueda por usuario",
          "Desactivar la comprobación de revocación, porque desactivar la comprobación de revocación acelera los apretones de manos TLS",
          "Tratar la revocación como sin importancia, ya que la revocación no importa para certificados de corta duración"
        ],
        "x": "El stapling da a los clientes estado de revocación sin consultas OCSP por usuario: sin fuga de privacidad, sin viaje extra, sin presión de degradación suave."
      },
      "fd776606-38fa-40f8-8bd1-f9221809a5a8": {
        "a": "Diffie-Hellman efímero con autenticación: acuerdo de clave con secreto hacia adelante",
        "q": "Dos empresas sin relación previa deben acordar un secreto compartido por un canal público. ¿Mecanismo más defendible?",
        "wrong": [
          "Intercambiar una clave precompartida por correo, cifrada con una contraseña enviada por mensaje de texto",
          "Usar la misma contraseña en ambos lados",
          "Diffie-Hellman no autenticado"
        ],
        "x": "DH permite a dos partes derivar un secreto compartido por un canal público; claves efímeras más autenticación agregan secreto hacia adelante y resistencia a MITM."
      }
    },
    "summary": "Elección de algoritmos, ciclos de vida de certificados y gestión de claves bajo presión.",
    "title": "Criptografía y PKI: escenarios"
  },
  "secplus-risk-scenarios": {
    "cards": {
      "010076fc-6bac-4da3-8f8a-9ae61aa3e3a2": {
        "a": "Comparar la pérdida esperada contra la prima más el riesgo retenido, y financiar una reserva si se autoasegura",
        "q": "El director financiero propone autoasegurarse en lugar de comprar seguro cibernético. ¿Análisis más defendible?",
        "wrong": [
          "El seguro siempre es más barato que autoasegurarse, así que la propuesta debería rechazarse",
          "El autoaseguro elimina la necesidad de un plan de incidentes",
          "Comprar seguro y no guardar reservas"
        ],
        "x": "La retención es un tratamiento válido cuando la organización puede absorber la pérdida: financia la reserva, define disparadores y revisa cada año. Saltar el seguro sin reservas es solo esperanza."
      },
      "0b666d48-d1f6-4417-95f7-cb0a0d72c285": {
        "a": "Tratarla como indicador clave de riesgo de ataques de credenciales y activar el umbral del playbook",
        "q": "Los inicios de sesión fallidos en la VPN se disparan 400% en una semana. ¿Uso más defendible de esta métrica?",
        "wrong": [
          "Tratarlo como ruido de usuarios que teclean mal contraseñas y revisarlo si se duplica",
          "Los KRI son solo para auditores",
          "Esperar una brecha antes de actuar"
        ],
        "x": "Los KRI son métricas de alerta temprana ligadas a riesgos específicos: define el umbral por adelantado para que el pico impulse acción, no solo un gráfico."
      },
      "241898ca-0b79-48fb-a8a9-bd816b01d3a1": {
        "a": "Mitigar el punto único de falla: agregar un segundo administrador, documentar y guardar las credenciales en bóveda",
        "q": "La evaluación encuentra que las únicas credenciales de administrador DNS las tiene un contratista. ¿Tratamiento más defendible?",
        "wrong": [
          "Aceptarlo, ya que el contratista ha sido confiable y conoce mejor la configuración DNS",
          "Tratar un experto como eficiente",
          "Terminar el contrato del contratista"
        ],
        "x": "El riesgo de persona clave es riesgo operativo: redundancia y documentación lo reducen; el registro refleja entonces el residual menor."
      },
      "4a5b4003-cf8c-40fd-ade6-902068de0a7b": {
        "a": "No: lo que queda es riesgo residual, que el propietario del riesgo debe aceptar",
        "q": "MFA está desplegado en la VPN. El CISO pregunta si el riesgo de phishing desapareció. ¿Respuesta más defendible?",
        "wrong": [
          "Sí: MFA en la VPN elimina el riesgo de phishing, ya que una contraseña robada sola ya no funciona",
          "El riesgo residual no necesita aceptación",
          "El riesgo inherente es lo que queda, porque el riesgo inherente es lo que queda después de los controles"
        ],
        "x": "Los controles reducen el riesgo inherente al residual; el residual nunca llega a cero y necesita aceptación explícita del propietario del riesgo."
      },
      "6306f732-20a0-430d-94a4-bb83a2e5735a": {
        "a": "El apetito debe ser realista: enunciar un nivel de riesgo aceptable que el negocio pueda financiar",
        "q": "La junta fija «cero brechas» como apetito de riesgo. ¿Corrección más defendible?",
        "wrong": [
          "Aceptar cero como apetito y pedir a TI que reporte cualquier brecha como falla en cumplirlo",
          "Cero no necesita controles, porque cero brechas no necesita controles para alcanzarse",
          "Dejar que TI fije el apetito, ya que TI conoce mejor que la junta el nivel de riesgo aceptable"
        ],
        "x": "El apetito de riesgo es el nivel de riesgo que la organización acepta persiguiendo objetivos; «cero» es una fantasía que empuja el riesgo bajo tierra."
      },
      "648d8da6-6910-4032-b3cd-fdcf44e93595": {
        "a": "Trimestral, más después de cambios mayores o incidentes",
        "q": "El registro de riesgos se revisa anualmente. ¿Cadencia más defendible?",
        "wrong": [
          "Anualmente, ya que coincide con el ciclo de auditoría y la mayoría de marcos solo exigen revisión anual",
          "Solo después de incidentes",
          "Nunca; los registros son estáticos, porque los registros de riesgos son estáticos y rara vez cambian"
        ],
        "x": "Las revisiones anuales describen el riesgo del año pasado: liga las revisiones a la cadencia de cambio y al panorama de amenazas."
      },
      "7d23180d-b590-4f37-a4b6-6f938578c5f9": {
        "a": "Evitación del riesgo: darla de baja; eliminar el activo elimina el riesgo",
        "q": "Una app heredada no se puede asegurar y no tiene datos críticos. ¿Estrategia de riesgo más defendible?",
        "wrong": [
          "Aceptar el riesgo indefinidamente, ya que la app no tiene datos críticos y rara vez se usa",
          "Comprar seguro para ella",
          "Aislarla con air-gap y olvidarla, porque aislar la app con air-gap y olvidarla basta para asegurarla"
        ],
        "x": "La evitación es legítima cuando el valor del activo no justifica su costo de riesgo: retira lo que no puedes defender."
      },
      "8010a397-228c-409d-b083-d1f56241c152": {
        "a": "Agregar fecha de vencimiento y un disparador de reevaluación",
        "q": "La aceptación de riesgo está documentada «hasta nuevo aviso». ¿Corrección más defendible?",
        "wrong": [
          "Mantenerla abierta pero revisarla cuando el propietario del servidor cambie de trabajo",
          "Tratar «hasta nuevo aviso» como aceptable",
          "Borrar la aceptación, porque borrar la aceptación elimina el riesgo documentado"
        ],
        "x": "El riesgo cambia: una aceptación abierta se vuelve permanente por negligencia. El vencimiento obliga a revisitar la decisión."
      },
      "85e2c439-643b-46cc-91e3-77b7b6d9750d": {
        "a": "No es rentable tal cual: busca un control más barato o acepta el riesgo",
        "q": "Un control de $80,000 aborda un ALE de $50,000. ¿Conclusión más defendible?",
        "wrong": [
          "Comprarlo, porque ningún precio es demasiado alto para la seguridad y el ALE puede estar subestimado",
          "El ALE debe estar mal, porque el ALE debe estar mal si el control cuesta más",
          "Comprarlo y un segundo control también, ya que comprar un segundo control además refuerza aún más la protección"
        ],
        "x": "Economía de la seguridad: el costo del control debe quedar bajo la reducción de ALE. Un control de $80k sobre un riesgo de $50k destruye valor."
      },
      "9452ae82-6942-4fbb-9f2e-6890a30d184c": {
        "a": "Agregarlos: bajos correlacionados en un activo pueden igualar un medio o un alto",
        "q": "Tres riesgos «bajos» afectan la misma base de datos de clientes. ¿Lectura más defendible?",
        "wrong": [
          "Mantenerlos como tres bajos separados, porque cada uno solo difícilmente cause mucho daño",
          "Borrar dos de ellos",
          "La agregación es doble conteo, porque la agregación de riesgos bajos es doble conteo"
        ],
        "x": "Agregación de riesgos: los riesgos no son independientes cuando comparten un activo. El registro debe mostrar la exposición combinada."
      },
      "9945dad5-33d2-4355-a686-5d6150ed85e1": {
        "a": "Basada en riesgo: expuestos a internet, explotables, en activos críticos primero",
        "q": "El escáner lista 5,000 hallazgos; el equipo puede corregir 50 este trimestre. ¿Priorización más defendible?",
        "wrong": [
          "Corregir los 50 con puntajes CVSS más altos, estén en el sistema que estén",
          "Corregir los 50 más viejos",
          "Corregir 50 al azar"
        ],
        "x": "La gestión de vulnerabilidades basada en riesgo pesa explotabilidad y valor del activo, no conteos crudos ni solo CVSS."
      },
      "a7beed4d-b904-415a-a740-74a68eba1826": {
        "a": "Tratarla como riesgo de cumplimiento: evaluar la brecha, planear remediación y actualizar el registro",
        "q": "Una nueva regulación de privacidad entra en vigor a mitad de año. ¿Proceso de riesgo más defendible?",
        "wrong": [
          "Suponer que los controles actuales la cubren, ya que ya cumplen la regulación anterior",
          "Esperar la primera multa",
          "Dejarlo solo a legal"
        ],
        "x": "El cambio regulatorio es un evento de riesgo: evalúa la brecha entre el estado actual y el nuevo requisito, luego gestiónalo como cualquier riesgo."
      },
      "bd31d0b1-9acd-4a7a-9c1a-df599eab86ab": {
        "a": "Una aceptación de riesgo firmada con el propietario, los controles compensatorios y una fecha de vencimiento",
        "q": "El negocio acepta el riesgo de operar un servidor sin parchear por seis meses mientras llega una actualización. ¿Documentación más defendible?",
        "wrong": [
          "Un correo del gerente del servidor confirmando que el negocio está contento de proceder",
          "Un OK verbal del gerente",
          "Una aceptación sin fecha de vencimiento"
        ],
        "x": "La aceptación es una decisión formal: propietario nombrado, qué lo mitiga mientras tanto y cuándo vence; la aceptación verbal no es aceptación."
      },
      "c1d06701-ce71-4388-b79e-65b181dfcaf8": {
        "a": "No: eso es transferencia y compartido del riesgo; la responsabilidad queda en la empresa",
        "q": "La empresa compra seguro cibernético y externaliza el SOC. ¿Se eliminó el riesgo?",
        "wrong": [
          "Sí para el SOC, porque externalizar transfiere la responsabilidad de detección al proveedor",
          "Sí, el seguro lo elimina, porque el seguro elimina el riesgo financiero y así el riesgo mismo",
          "Retirarlo del registro de riesgos, ya que un riesgo transferido ya no tiene lugar en el registro de riesgos"
        ],
        "x": "Transferir mueve el impacto financiero, no el riesgo mismo: clientes y reguladores aún te hacen responsable."
      },
      "c5df3980-720d-4e38-bf5f-febf84a5b4f4": {
        "a": "Asignar un propietario del riesgo — la parte con más en juego y el presupuesto para actuar — y registrarlo",
        "q": "Dos departamentos disputan quién posee el riesgo de una plataforma SaaS compartida. ¿Resolución más defendible?",
        "wrong": [
          "Registrar ambos departamentos como propietarios conjuntos, para que ninguno diga que el riesgo no es suyo",
          "Dar todos los riesgos compartidos a seguridad",
          "Dejarlo en disputa, porque dejar el riesgo en disputa obliga a los departamentos a cooperar"
        ],
        "x": "La propiedad compartida es ninguna propiedad: un propietario nombrado con autoridad, los demás como interesados."
      },
      "cb4a2979-61da-4dd4-aab8-44325c882bc4": {
        "a": "Análisis cuantitativo para la decisión de la junta manteniendo el triaje cualitativo por velocidad",
        "q": "La junta quiere el riesgo «en dólares» pero el equipo solo tiene una matriz rojo-amarillo-verde. ¿Enfoque más defendible?",
        "wrong": [
          "Convertir cada color a una cifra fija en dólares, para que rojo sea $1M, amarillo $100k y verde $10k",
          "La matriz basta para la junta, porque la matriz rojo-amarillo-verde basta para decisiones de la junta",
          "Saltar el análisis cuantitativo por difícil, ya que el análisis cuantitativo es demasiado difícil y toma demasiado tiempo"
        ],
        "x": "Lo cuantitativo habla el idioma de la junta — dólares y probabilidades; lo cualitativo es más rápido para priorizar. Usa cada uno donde encaja."
      },
      "d65ecf62-d257-45be-bced-a7e08a440150": {
        "a": "El jefe de la unidad de negocio cuyas operaciones se detienen, porque puede financiar la mitigación o aceptar el riesgo",
        "q": "El registro de riesgos lista «ransomware» pero sin propietario. ¿Quién debería poseerlo y por qué importa?",
        "wrong": [
          "El equipo de seguridad, ya que opera los controles que defienden contra ransomware",
          "El CEO personalmente",
          "La propiedad es solo papeleo"
        ],
        "x": "Los propietarios de riesgo son propietarios de negocio: tienen autoridad para financiar mitigación o aceptar formalmente. Riesgos sin dueño son riesgos no gestionados."
      },
      "d6c18ade-126a-4951-afd1-3926670a9be1": {
        "a": "Poner la aceptación por escrito con el ALE real expuesto",
        "q": "Un sistema de $2M de ingresos no tiene respaldo y el negocio «acepta» el riesgo verbalmente. ¿Escalamiento más defendible?",
        "wrong": [
          "Aceptar la decisión verbal, ya que el propietario del negocio tiene autoridad para aceptarla",
          "Tratar $2M como poco, porque $2M no es mucho a escala de la empresa",
          "Dejar los respaldos a TI, ya que los respaldos son asunto de TI y no del propietario de negocio"
        ],
        "x": "La aceptación exige comprensión: cuantifica la pérdida, nombra al propietario, fírmala. Una aceptación sin firmar de una exposición de $2M no es una decisión."
      },
      "dcb99078-87a2-4294-b6ad-07278d1d5c31": {
        "a": "Alimentarla a la evaluación continua de riesgos: actualizar la probabilidad y revisar los controles relevantes",
        "q": "La inteligencia de amenazas reporta una nueva cepa de ransomware apuntando a tu sector. ¿Uso más defendible?",
        "wrong": [
          "Archivarla para la revisión anual de riesgos, donde pueda considerarse con las demás amenazas",
          "Dejarla al SOC",
          "Comprar herramientas nuevas de inmediato"
        ],
        "x": "La evaluación continua mantiene vivo el registro: la inteligencia actualiza la probabilidad, las pruebas de controles actualizan la eficacia."
      },
      "de9f8c73-a84b-4762-96eb-0399b93baa2a": {
        "a": "ARO 1.5: tres eventos en dos años, porque el ARO es la frecuencia anual esperada",
        "q": "Tus propios registros muestran 3 eventos de ransomware en los últimos 2 años. ¿Qué ARO debería usar el análisis y por qué?",
        "wrong": [
          "ARO 3, porque se registraron tres eventos",
          "ARO 0.5, para ser conservador sobre el futuro",
          "ARO 0.67, porque dos años divididos por tres eventos dan la tasa anual"
        ],
        "x": "El ARO viene del historial: eventos divididos por años. Donde tu historial es escaso, datos de pares pueden llenar la brecha escalados a tu exposición."
      },
      "ede5b5a2-501f-43e0-87c5-5caaf5680cbb": {
        "a": "Comprarlo: el ALE es $60,000 y el control ahorra $50,000 al año por $40,000",
        "q": "Un escenario de inundación tiene un SLE de $200,000 y un ARO de 0.3. Un control de $40,000 reduciría el ALE a $10,000. ¿Decisión más defendible?",
        "wrong": [
          "No comprarlo: $40,000 es más que los $10,000 de ALE que quedarían tras el control",
          "Comprar cada control sin hacer las cuentas, porque comprar cada control sin cuentas garantiza protección máxima",
          "Ignorar el ALE como teórico"
        ],
        "x": "ALE = SLE × ARO = $60,000. Un control se justifica cuando su costo está bajo la reducción de ALE ($50,000): las cuentas deciden, no el precio de etiqueta."
      },
      "f557f404-1247-489c-94f1-8191cb47086d": {
        "a": "SLA de tiempo de remediación por severidad, con escalamiento cuando se incumplen",
        "q": "Hallazgos críticos llevan abiertos 200 días sin SLA. ¿Cambio de programa más defendible?",
        "wrong": [
          "Cerrar los hallazgos viejos como riesgos aceptados para que el atraso refleje el trabajo actual",
          "Evitar SLA porque crean presión, porque los SLA crean presión innecesaria sobre equipos de remediación",
          "Tratar 200 días como normal, ya que 200 días es un plazo normal para hallazgos críticos complejos"
        ],
        "x": "Los SLA de remediación convierten hallazgos en compromisos: críticos en días, altos en semanas, con escalamiento cuando se atrasan."
      }
    },
    "summary": "Cálculos de ALE, tratamientos del riesgo y responsabilidades en decisiones de negocio.",
    "title": "Gestión de riesgos: escenarios"
  },
  "secplus-governance-scenarios": {
    "cards": {
      "01223286-0e42-4f4f-8bdf-519aa4dde446": {
        "a": "Monitoreo automatizado de controles con tableros y datos de tendencia a lo largo del tiempo",
        "q": "Los reguladores piden prueba de «cumplimiento continuo». ¿Evidencia más defendible?",
        "wrong": [
          "El informe de auditoría externa más reciente, junto con el plan de remediación de sus hallazgos",
          "Un documento de política",
          "Un compromiso escrito de cumplir"
        ],
        "x": "El cumplimiento continuo se demuestra con evidencia continua: monitoreo que muestra controles funcionando cada día."
      },
      "252d0344-fa13-435f-91f7-56b115fce0bd": {
        "a": "Al tomar conciencia: cuando la organización tiene un grado razonable de certeza",
        "q": "Se confirma una brecha a las 2 a. m. ¿Cuándo empieza el reloj de notificación GDPR de 72 horas?",
        "wrong": [
          "Cuando concluye la investigación y se confirma el alcance de registros afectados",
          "Las 72 horas son una guía, porque las 72 horas son solo una guía sin consecuencia",
          "Solo cuando los clientes se quejan, ya que el reloj solo empieza cuando los clientes empiezan a quejarse"
        ],
        "x": "El reloj empieza cuando sabes, no cuando terminas de investigar: responsables prenombrados y plantillas hacen alcanzables las 72 horas."
      },
      "2b87d0ea-f33a-466f-bd15-e0ecc28403e5": {
        "a": "Reducir primero el alcance PCI DSS, por ejemplo con página de pago alojada y tokenización",
        "q": "La startup empieza a aceptar tarjetas de crédito directamente. ¿Decisión de alcance más defendible?",
        "wrong": [
          "Guardar números de tarjeta cifrados en la base de datos principal, lo que mantiene pequeño el alcance PCI",
          "PCI solo aplica a empresas grandes, porque PCI solo aplica a empresas grandes que procesan muchas tarjetas",
          "Dejar que el auditor fije el alcance, ya que dejar que el auditor fije el alcance evita debates internos"
        ],
        "x": "La reducción de alcance es el movimiento PCI de mayor retorno: si los datos de tarjeta nunca entran a tu entorno, la mayoría de requisitos desaparecen."
      },
      "3226daa1-a427-4874-9d43-128a30cae93d": {
        "a": "Tratar el GDPR como aplicable: mapear los datos, establecer base legal y poner DPA y procesos de derechos",
        "q": "La empresa SaaS firma sus primeros clientes de la UE. ¿Movimiento de cumplimiento más defendible?",
        "wrong": [
          "El GDPR solo aplica a empresas establecidas en la UE, así que no afecta a una SaaS fuera de la UE",
          "Ignorarlo hasta la multa",
          "Bloquear registros de la UE en su lugar"
        ],
        "x": "El GDPR sigue al titular de los datos: servir a residentes de la UE lo activa sin importar dónde esté la empresa."
      },
      "37177808-9718-4609-b12c-a70182f15c9a": {
        "a": "Una auditoría externa, que da atestación independiente a las partes que confían",
        "q": "Clientes empresariales exigen garantía independiente antes de firmar. ¿Auditoría más defendible a encargar?",
        "wrong": [
          "Una auditoría interna, ya que es más barata y el equipo de auditoría interna ya conoce bien los sistemas",
          "Un cuestionario de autoatestación, porque un cuestionario de autoatestación da la misma garantía que una auditoría",
          "Cualquier auditoría; todas dan la misma garantía, ya que todas las auditorías dan la misma garantía a las partes que confían"
        ],
        "x": "Las auditorías externas sirven a externos: la independencia es el punto. La auditoría interna sirve a la preparación de la gerencia."
      },
      "4abab8e0-6c58-4285-a5df-03ba226f9c7b": {
        "a": "Cumplimiento HIPAA con un BAA firmado que cubra cada proveedor que toque PHI",
        "q": "Una clínica de EE. UU. quiere que la plataforma guarde registros de pacientes. ¿Requisito más defendible?",
        "wrong": [
          "Cifrar registros de pacientes en reposo y en tránsito, lo que satisface HIPAA sin más acuerdos",
          "Dejar HIPAA a la clínica",
          "Confiar en promesas verbales, porque las promesas verbales bastan entre socios de confianza"
        ],
        "x": "PHI en alcance significa HIPAA: salvaguardas administrativas, técnicas y físicas, más acuerdos de asociado de negocio en toda la cadena."
      },
      "4bf9a982-1146-4910-9e95-e3161cf3e4b5": {
        "a": "El cliente es responsable; tú eres encargado, actuando según sus instrucciones",
        "q": "El contrato debe definir quién es responsable y quién encargado. ¿Asignación más defendible?",
        "wrong": [
          "Tú eres el responsable, ya que guardas los datos y operas los sistemas que los procesan",
          "Los roles no importan en contratos",
          "Dividir los roles 50/50, porque dividir roles 50/50 refleja la realidad del tratamiento compartido"
        ],
        "x": "El responsable decide el «por qué», el encargado maneja el «cómo»: el DPA debe reflejar la realidad, porque las obligaciones siguen al rol."
      },
      "4eb5c206-b315-4ff1-80cb-ee94f584c8cd": {
        "a": "Un ejercicio de mesa con ejecutivos sobre un escenario realista de brecha",
        "q": "La junta nunca ha ensayado una brecha. ¿Ejercicio más defendible?",
        "wrong": [
          "Enviar a la junta el plan de respuesta a incidentes para leer antes de la próxima reunión, con un resumen de sus decisiones",
          "Las juntas no necesitan ejercicios, porque las juntas no necesitan ejercicios de brecha",
          "Los ejercicios de mesa son solo para ingenieros, ya que los ejercicios de mesa son solo para ingenieros técnicos"
        ],
        "x": "Las juntas toman decisiones de brecha (¿pagar? ¿divulgar? ¿apagar?): ensayarlas en mesa es más barato que improvisar a medianoche."
      },
      "619423a7-5cef-4a74-849e-d8120ecede4d": {
        "a": "El cumplimiento es un piso, no un techo: asegura cada activo, no solo la muestra auditada",
        "q": "La empresa pasa cada auditoría pero la violan por un servidor de pruebas sin parchear. ¿Lección más defendible?",
        "wrong": [
          "El auditor debió encontrar el servidor de pruebas, así que la firma auditora debería reemplazarse",
          "Las auditorías no valen nada",
          "Pasar una auditoría significa que la empresa es segura"
        ],
        "x": "Las auditorías verifican una muestra contra un estándar en un momento. La seguridad es continua; la lista de verificación es el mínimo."
      },
      "6391f6e2-5e48-4251-8bc5-599ecc828865": {
        "a": "Informes generados por el sistema desde la herramienta de parches, con integridad, no solo capturas de pantalla",
        "q": "El auditor pide evidencia de que se aplicaron parches. ¿Evidencia más defendible?",
        "wrong": [
          "Capturas de la pantalla de actualización en una muestra de servidores, firmadas por el gerente de servidores",
          "Un correo confirmando que se aplicaron los parches, porque un correo confirmando parches basta como evidencia para el auditor",
          "La palabra del administrador, ya que la palabra del administrador es evidencia suficiente de la aplicación"
        ],
        "x": "La buena evidencia es suficiente, confiable y a prueba de manipulación: la salida de la herramienta supera capturas que cualquiera puede fabricar."
      },
      "77bd1103-05d1-4672-80e3-a2751793f651": {
        "a": "Definir el alcance con precisión: sistemas incluidos, el período y los criterios",
        "q": "El alcance de auditoría dice «revisar seguridad» sin sistemas, período ni criterios nombrados. ¿Corrección más defendible?",
        "wrong": [
          "Mantener el alcance amplio, ya que un encargo vago deja al auditor seguir cualquier problema que encuentre",
          "Tratar los límites de alcance como sospechosos",
          "Dejar que el auditor decida todo, porque dejar que el auditor decida todo garantiza una revisión completa"
        ],
        "x": "Un buen alcance de auditoría nombra qué, cuándo y contra qué estándar. «Revisar seguridad» deja que el auditor — o el auditado — esquive las partes duras."
      },
      "868ea649-4036-438b-972a-d7c3d8f78de5": {
        "a": "La dirección ejecutiva aprueba; el CISO redacta",
        "q": "¿Quién debería aprobar la política de seguridad de la información?",
        "wrong": [
          "El CISO la aprueba, ya que posee la seguridad y escribió la política",
          "No se necesita aprobación",
          "Los auditores externos la aprueban, porque los auditores externos deberían aprobar la política que auditan"
        ],
        "x": "La política necesita dientes: la aprobación en la cima le da peso organizacional que un memorando del equipo de seguridad no tiene."
      },
      "90a9efe4-790b-48c0-96c3-008e26e0283b": {
        "a": "Los estándares son reglas obligatorias; las guías son prácticas recomendadas: uno se impone, el otro se aconseja",
        "q": "Una contratación nueva pregunta la diferencia entre una guía y un estándar. ¿Respuesta más defendible?",
        "wrong": [
          "Son lo mismo: ambas son recomendaciones que los equipos pueden seguir si eligen",
          "Las guías son más estrictas que los estándares",
          "Nadie sigue ninguna"
        ],
        "x": "La jerarquía importa para la aplicación: viola un estándar y enfrenta consecuencias; desviarse de una guía requiere justificación."
      },
      "a55f4181-a37d-4aa0-9c85-5de049df36db": {
        "a": "La política enuncia el requisito, el estándar nombra AES-256, el procedimiento da los pasos de generación de claves",
        "q": "El CISO debe documentar el requisito de cifrado, los algoritmos aprobados y los pasos de generación de claves. ¿División de documentos más defendible?",
        "wrong": [
          "Una política integral que mantenga juntos el requisito, los algoritmos aprobados y los pasos de generación de claves",
          "Saltar el procedimiento; los ingenieros conocen los pasos",
          "Hacer el estándar una guía opcional, porque un estándar opcional deja a los equipos elegir algoritmos adecuados"
        ],
        "x": "Política (qué y por qué, aprobada por la dirección), estándar (la regla específica), procedimiento (los pasos prácticos): cada uno tiene autor y audiencia distintos."
      },
      "b842b24a-78b5-4126-8492-927d82ddd9f2": {
        "a": "Una política de uso aceptable que defina almacenamiento aprobado, más aplicación técnica",
        "q": "El personal usa unidades personales en la nube para archivos de trabajo y TI lo descubre durante un incidente. ¿Corrección de política más defendible?",
        "wrong": [
          "Prohibir todos los dispositivos personales de la oficina y la red, con acción disciplinaria por infracciones",
          "Permitir unidades personales por comodidad, porque permitir unidades personales por comodidad ayuda al personal",
          "Tratar las políticas como papeleo de RR. HH, ya que las políticas son solo papeleo de RR. HH. sin efecto técnico"
        ],
        "x": "La política de uso aceptable fija las reglas del camino: qué se permite, qué se monitorea y las consecuencias. La aplicación la hace real."
      },
      "cd26c4bd-8487-4fd9-b82a-ab05ca6b88d3": {
        "a": "Hacer el cambio, documentarlo por completo y realizar la revisión posterior a la implementación",
        "q": "Se necesita un cambio de emergencia en el cortafuegos durante un ataque activo. ¿Proceso de cambio más defendible?",
        "wrong": [
          "Hacer el cambio de inmediato y saltar la documentación, ya que las emergencias están exentas del control de cambios",
          "Saltar la revisión posterior",
          "Esperar la preaprobación del comité, porque esperar la preaprobación del comité siempre es más seguro"
        ],
        "x": "La gestión de cambios se dobla en emergencias pero no se rompe: la revisión ocurre después, con el mismo rigor."
      },
      "d96034c5-9df6-4328-84b6-3c6446e1c827": {
        "a": "Dejar de recogerlos: minimización de datos",
        "q": "La app recoge números de seguro social «por si los necesitamos después». ¿Decisión de datos más defendible?",
        "wrong": [
          "Seguir recogiéndolos pero cifrar la columna para que una brecha no los exponga",
          "Recogerlo todo; el almacenamiento es barato",
          "Guardarlos porque la analítica puede necesitarlos"
        ],
        "x": "Cada elemento de dato guardado es responsabilidad de brecha: la minimización borra los campos «por si acaso» que se vuelven el titular."
      },
      "d9e3d131-9a32-4447-96ec-27e13ee26276": {
        "a": "Auditoría continua: automatizar la recolección de evidencia para que los controles sean demostrables cualquier día",
        "q": "La evidencia de controles se recoge en una carrera de dos semanas antes de cada auditoría. ¿Programa más defendible?",
        "wrong": [
          "Empezar la carrera de evidencia un mes antes cada año, para tener más tiempo antes de la auditoría",
          "Aceptar la carrera anual como normal",
          "La evidencia solo importa a los auditores"
        ],
        "x": "La preparación para auditoría es un estado diario, no pánico estacional: la evidencia automatizada hace la garantía continua y más barata."
      },
      "de396184-6af2-4f2c-886d-76ee76a6767c": {
        "a": "No, no sin una nueva base legal como consentimiento fresco",
        "q": "Marketing quiere reutilizar transcripciones de chat de soporte para publicidad dirigida. ¿Respuesta más defendible?",
        "wrong": [
          "Sí, tras quitar nombres de clientes, ya que las transcripciones ya no cuentan como datos personales",
          "Sí, porque los chats de soporte son propiedad de la empresa",
          "Sí, porque nadie lo notará"
        ],
        "x": "La limitación de propósito vincula los datos al propósito para el que se recogieron. Un propósito nuevo necesita una base legal nueva."
      },
      "df78f620-e089-41b9-b5f6-f5873ad1e820": {
        "a": "Responder formalmente: refutar con evidencia, o aceptar y dar un plan de remediación con responsable y fecha",
        "q": "El hallazgo del auditor dice que las revisiones de acceso no están documentadas. El equipo no está de acuerdo. ¿Respuesta más defendible?",
        "wrong": [
          "Discutir el punto con el auditor hasta que acepte retirar el hallazgo del informe",
          "Ignorarlo; los auditores se irán",
          "Tratar los hallazgos como sugerencias"
        ],
        "x": "Los hallazgos de auditoría reciben respuestas de la gerencia: aceptar y remediar con calendario, o refutar con evidencia. Discutir sin fin es la peor opción."
      },
      "dfef1bdb-077c-43e3-887d-5c83443d8903": {
        "a": "SOC 2 Type II durante 6-12 meses contra los criterios de confianza relevantes",
        "q": "Un prospecto Fortune 500 exige «SOC 2» antes de comprar. ¿Ruta más defendible?",
        "wrong": [
          "Un informe SOC 2 Type I, que es más rápido y da al cliente la misma garantía",
          "Una autoevaluación etiquetada SOC 2, porque una autoevaluación etiquetada SOC 2 da la misma garantía",
          "SOC 2 solo aplica a empresas en la nube, ya que SOC 2 solo aplica a empresas en la nube y no a otras"
        ],
        "x": "Type II prueba eficacia operativa a lo largo del tiempo; Type I es revisión de diseño en un momento. Las compras empresariales quieren el primero."
      },
      "f2f5cd8a-515d-4577-af60-68ae7f6dbacd": {
        "a": "Cumplimiento CCPA/CPRA: exclusión de venta/compartido, flujos de solicitudes de eliminación y acceso",
        "q": "Usuarios de California se registran en volumen. ¿Postura de privacidad más defendible?",
        "wrong": [
          "Agregar un aviso de consentimiento de cookies, que cubre los requisitos de la ley de privacidad de California",
          "La ley de California no aplica en línea",
          "Una política de privacidad basta, porque una política de privacidad basta para satisfacer la ley de California"
        ],
        "x": "California otorga a los consumidores derechos sobre sus datos: honra exclusiones y eliminaciones con procesos reales, no un correo enterrado."
      }
    },
    "summary": "Políticas, auditorías, regulaciones y privacidad en situaciones reales.",
    "title": "Gobierno, auditoría y cumplimiento: escenarios"
  },
  "secplus-thirdparty-scenarios": {
    "cards": {
      "03ae68bd-4607-4de7-b24a-e1273d045937": {
        "a": "Riesgo de concentración: diversificar o negociar protecciones más fuertes",
        "q": "Dos funciones críticas del negocio ahora dependen de un solo proveedor. ¿Lectura más defendible?",
        "wrong": [
          "Tratarlo como buena consolidación, ya que una relación con proveedor es más simple de gestionar y negociar",
          "Una sola garganta que apretar es una estrategia",
          "El riesgo no se concentra, porque el riesgo no se concentra en un solo proveedor"
        ],
        "x": "La consolidación de proveedores crea falla correlacionada: evalúa lo que la interrupción, brecha o alza de precio de un proveedor te cuesta dos veces."
      },
      "229d8cf3-31eb-48e4-bf4f-aa93fcba8997": {
        "a": "Pesar el descuento contra el encierro, la viabilidad del proveedor y el costo de salida",
        "q": "Un proveedor startup ofrece 70% de descuento por prepago de tres años. ¿Evaluación más defendible?",
        "wrong": [
          "Tomar el descuento, ya que tres años de servicio prepagado eliminan por completo el riesgo presupuestario",
          "Los descuentos siempre valen la pena",
          "Suponer que las startups no fallan, porque las startups no fallan cuando ofrecen grandes descuentos"
        ],
        "x": "El prepago cambia efectivo por compromiso: evalúa viabilidad del proveedor y tus opciones de salida antes de que el descuento te seduzca."
      },
      "349efb21-d21e-43ad-8232-31c7b185fb55": {
        "a": "Clasificar proveedores por el impacto RTO/RPO de su falla",
        "q": "El BIA está completo. ¿Cómo debería guiar la gestión de proveedores?",
        "wrong": [
          "Clasificar proveedores por valor de contrato, ya que el mayor gasto lleva el mayor riesgo",
          "Dar a cada proveedor la misma revisión",
          "Usar el BIA solo para sistemas internos, porque el BIA solo sirve para sistemas internos de la empresa"
        ],
        "x": "El BIA te dice qué no puede perder el negocio: la criticidad del proveedor sigue el impacto de negocio, no el gasto."
      },
      "3c9b8562-714e-41eb-9e4f-fe9362ed3a6c": {
        "a": "Cláusulas de persona clave en el contrato, documentación o doble fuente",
        "q": "Un ingeniero del proveedor conoce toda tu integración. ¿Mitigación más defendible?",
        "wrong": [
          "Seguir confiando en el único ingeniero, que conoce mejor la integración y lleva años ahí",
          "Tratar un experto como eficiente",
          "No documentar nada y confiar en él, porque no documentar nada y confiar en el ingeniero basta"
        ],
        "x": "El riesgo de sucesión también aplica a proveedores: compromisos contractuales de continuidad o una segunda fuente para funciones críticas."
      },
      "3df7d5c0-6b37-47b9-9964-af4859da362b": {
        "a": "Escalar la revisión al acceso a datos y criticidad del proveedor",
        "q": "Cada proveedor recibe el mismo cuestionario de seguridad de 200 preguntas. ¿Adaptación más defendible?",
        "wrong": [
          "Enviar a cada proveedor el cuestionario completo, para que ningún proveedor sea revisado menos a fondo que otro",
          "Saltar revisiones para proveedores pequeños",
          "Abandonar cuestionarios como teatro, porque abandonar cuestionarios como teatro simplifica las revisiones"
        ],
        "x": "Diligencia basada en riesgo: un proveedor de catering y un procesador de nómina no merecen el mismo interrogatorio."
      },
      "50ebb2c2-b6d1-4d71-a96a-7c2f0aea33fc": {
        "a": "Una ventana definida de notificación de brecha más tu derecho a invocar tu propia respuesta a incidentes",
        "q": "El proveedor te notifica una brecha que afecta tus datos, tres semanas después de saberlo. ¿Corrección contractual más defendible?",
        "wrong": [
          "Aceptar que los proveedores notifican cuando su propia investigación termina, lo que toma unas semanas",
          "Tratar tres semanas como estándar",
          "Tratar el aviso como cortesía, porque el aviso de brecha es una cortesía y no una obligación"
        ],
        "x": "El momento de notificación se negocia antes del incidente: el contrato debe fijar el reloj y preservar tus derechos de respuesta."
      },
      "59c37ed4-4cd5-4d36-aecc-4cc7dfe93d02": {
        "a": "Reevaluar: la nueva propiedad puede cambiar postura de seguridad, hojas de ruta y conflictos de interés",
        "q": "Tu proveedor es adquirido por la matriz de un competidor. ¿Respuesta más defendible?",
        "wrong": [
          "Terminar el contrato de inmediato, ya que el competidor ahora controla al proveedor",
          "No hacer nada; los cambios de propiedad no importan",
          "Suponer que las adquisiciones mejoran la seguridad"
        ],
        "x": "Las adquisiciones reinician supuestos: reevalúa al proveedor como nuevo, porque en sentidos importantes lo es."
      },
      "5b235651-1923-4033-b08e-9f9e1a26d755": {
        "a": "Tú posees tus datos, con términos de devolución y eliminación a la salida",
        "q": "El contrato SaaS no dice quién posee los datos. ¿Cláusula más defendible a exigir?",
        "wrong": [
          "Propiedad conjunta de datos subidos, para que ambas partes puedan usarlos para mejorar el producto",
          "El proveedor posee lo que subes",
          "Confiar en garantías verbales, porque las garantías verbales bastan entre socios comerciales"
        ],
        "x": "La propiedad de datos por escrito evita el escenario de rehén: sin ella, tus datos son palanca al renovar."
      },
      "5b800586-96e0-4d6a-b42f-4250b1000ebd": {
        "a": "Divulgación y derechos de aprobación sobre cuartas partes (subencargados)",
        "q": "Tu proveedor usa subcontratistas que nunca has oído nombrar. ¿Requisito más defendible?",
        "wrong": [
          "Dejarlo al proveedor, ya que sus subcontratistas están cubiertos por sus propios contratos y políticas",
          "Las cuartas partes no existen, porque las cuartas partes no existen en la cadena de suministro",
          "La confianza se transmite automáticamente, ya que la confianza se transmite automáticamente a subcontratistas del proveedor"
        ],
        "x": "El riesgo de cuarta parte es tu riesgo: el contrato debe nombrar subencargados y exigir aviso antes de cambios."
      },
      "5c8cb109-1e09-4f17-872f-84243521bc97": {
        "a": "Alinear el contrato al BIA: agregar compromisos de recuperación que cumplan el RTO de 4 horas",
        "q": "El BIA nombra el sistema de pedidos nivel 1 con RTO de 4 horas, pero su contrato de proveedor no tiene compromiso de recuperación. ¿Corrección más defendible?",
        "wrong": [
          "Confiar en las prácticas estándar de recuperación del proveedor, descritas en su página de confianza",
          "Tratar el BIA como aspiracional, porque tratar el BIA como aspiracional evita compromisos costosos",
          "Tratar nivel 1 como solo una etiqueta, ya que el nivel 1 es solo una etiqueta sin consecuencia contractual"
        ],
        "x": "El análisis de impacto de negocio debe fluir a obligaciones del proveedor: sistemas nivel 1 necesitan recuperación contractual acorde."
      },
      "66f17433-9baf-45c3-8c77-3b808feb4988": {
        "a": "Un ejercicio de mesa conjunto: recorrer juntos un escenario de brecha del proveedor antes de que sea real",
        "q": "El plan de respuesta a incidentes del proveedor nunca se ha probado con tu equipo. ¿Preparación más defendible?",
        "wrong": [
          "Confiar en el propio plan de respuesta del proveedor, que cubre incidentes que afectan a sus clientes",
          "Tratar las pruebas como trabajo del proveedor",
          "Evitar ejercicios conjuntos para proteger secretos"
        ],
        "x": "Los incidentes compartidos necesitan ensayo compartido: el ejercicio revela quién llama a quién, quién decide y dónde el contrato ayuda o estorba."
      },
      "78462bcf-5471-423c-a16a-29ff91134218": {
        "a": "Subir el nivel: agregar términos de MFA, registro y notificación de brecha",
        "q": "El contrato de proveedor de tres años llega a renovación. ¿Uso más defendible del momento?",
        "wrong": [
          "Renovar en los mismos términos para evitar fricción y plantear preocupaciones de seguridad en la próxima revisión",
          "Los términos de seguridad nunca cambian, porque los términos de seguridad nunca cambian entre renovaciones",
          "Cambiar de proveedor en cada renovación, ya que hay que cambiar de proveedor en cada renovación para seguir competitivo"
        ],
        "x": "La renovación es cuando tienes poder: incorpora los términos de seguridad que desearías haber tenido, con precio en el acuerdo."
      },
      "785fb042-0346-4d96-bc7d-9dff23f790cb": {
        "a": "Leer el informe completo: alcance, período, excepciones y controles complementarios del usuario",
        "q": "El proveedor muestra con orgullo una carta de opinión SOC 2 limpia. ¿Revisión más defendible?",
        "wrong": [
          "Aceptar la carta de opinión, ya que una opinión limpia significa que el auditor no encontró problemas en ninguna parte",
          "SOC 2 cubre cada servicio automáticamente, porque SOC 2 cubre cada servicio automáticamente sin excepción",
          "Las opiniones nunca tienen excepciones, ya que las opiniones de auditoría nunca tienen excepciones que leer"
        ],
        "x": "La carta de opinión es el titular; las excepciones y el alcance son la historia. Una opinión limpia sobre sistemas de otro no te ayuda en nada."
      },
      "874b8580-648b-4a8b-ad58-d1d04e6f5db0": {
        "a": "Responsabilidad compartida: el proveedor asegura la nube, tú aseguras lo que pones en ella",
        "q": "El proveedor en la nube dice «la seguridad es nuestro trabajo». ¿Comprensión más defendible?",
        "wrong": [
          "El proveedor asegura todo, incluido el IAM y la configuración de almacenamiento del cliente",
          "La responsabilidad siempre se divide 50/50",
          "La nube no necesita equipo de seguridad"
        ],
        "x": "El modelo de responsabilidad compartida traza la línea: almacenamiento mal configurado e IAM débil siempre son tu brecha, nunca del proveedor."
      },
      "95cfcbdd-d13d-4385-a1bc-023b67f7907f": {
        "a": "Una evaluación de seguridad completa — SOC 2 Type II o evidencia equivalente — antes de firmar",
        "q": "Un proveedor nuevo procesará datos de clientes. ¿Puerta de incorporación más defendible?",
        "wrong": [
          "Firmar el contrato ahora y completar la evaluación de seguridad en el primer trimestre de la relación",
          "Confiar en la impresionante demostración de ventas",
          "Tratar a todos los proveedores como igual de riesgosos, porque todos los proveedores presentan el mismo nivel de riesgo"
        ],
        "x": "Confía pero verifica antes del contrato: evalúa la postura de seguridad del proveedor mientras aún tienes palanca, no después de que fluyan los datos."
      },
      "99bcf32e-cca4-4133-ba43-a4fe79866ca9": {
        "a": "Reservar el derecho de auditoría en el contrato, o aceptar atestación independiente en su lugar",
        "q": "Un proveedor crítico rechaza cualquier derecho de auditoría. ¿Posición más defendible?",
        "wrong": [
          "Aceptar el rechazo, ya que pedir derechos de auditoría daña la relación con proveedores críticos",
          "Los derechos de auditoría nunca se usan, porque los derechos de auditoría nunca se usan en la práctica",
          "Confiar en su marketing, ya que hay que confiar en el marketing del proveedor crítico"
        ],
        "x": "El derecho de auditoría es tu palanca de verificación: un proveedor crítico sin derechos de auditoría es una caja negra con tu riesgo."
      },
      "a8083880-3998-41dd-b068-81c7cb4807ce": {
        "a": "Un NDA mutuo primero, luego divulgación escalada a la revisión",
        "q": "El proveedor quiere tus diagramas de arquitectura antes de la revisión de seguridad. ¿Secuencia más defendible?",
        "wrong": [
          "Enviar los diagramas completos ahora para que el proveedor pueda dimensionar la revisión con precisión",
          "Saltar el NDA para avanzar más rápido, porque saltar el NDA permite avanzar más rápido en la revisión",
          "Tratar la revisión como unilateral, ya que la revisión de seguridad es unilateral y solo concierne al proveedor"
        ],
        "x": "La diligencia es bidireccional: NDA antes de divulgar, y la revisión escalada a los datos que tocarán."
      },
      "e2f31ccf-c033-4439-bfd2-02b06b8fdee7": {
        "a": "Los créditos compensan; no restauran el servicio: planea la continuidad tú mismo",
        "q": "El SLA promete 99.9% de disponibilidad con créditos de servicio. ¿Comprensión más defendible?",
        "wrong": [
          "Los créditos cubren la pérdida del negocio, así que no se necesita plan de continuidad separado para este servicio",
          "99.9% no necesita plan de respaldo, porque 99.9% de disponibilidad no necesita plan de respaldo",
          "Los SLA garantizan la disponibilidad, ya que los SLA garantizan la disponibilidad prometida en el contrato"
        ],
        "x": "Los créditos SLA son reembolsos, no recuperación: la protección real es el derecho a salir cuando el desempeño falla crónicamente."
      },
      "e73b22e4-b523-40f0-a7af-4e7a1d57674f": {
        "a": "MSA para términos maestros, SOW para el trabajo específico, SLA para métricas de desempeño y remedios",
        "q": "El contrato necesita términos, el proyecto descripción del trabajo y la disponibilidad dientes. ¿División de documentos más defendible?",
        "wrong": [
          "Un contrato maestro que incluya el trabajo de cada proyecto y los términos de disponibilidad en un solo documento",
          "Un acuerdo de apretón de manos",
          "Saltar el papeleo para firmar más rápido"
        ],
        "x": "El MSA gobierna la relación, el SOW describe cada encargo y el SLA hace el desempeño medible y exigible."
      },
      "e8b087ac-a0a3-4e18-89d6-a37b2bc46c7a": {
        "a": "Una estrategia de salida probada: exportaciones regulares de datos y un plan de migración documentado",
        "q": "La empresa depende de un SaaS para facturación sin plan de salida. ¿Preparación más defendible?",
        "wrong": [
          "Confiar en la función de exportación del proveedor, que puede usarse si la relación termina algún día",
          "Suponer que las salidas nunca ocurren, porque las salidas de proveedor nunca ocurren en la práctica",
          "Planear quedarse para siempre, ya que hay que planear quedarse con el proveedor para siempre"
        ],
        "x": "La salida es una capacidad, no una esperanza: demuestra que puedes irte antes de deber hacerlo, mientras la relación es buena."
      },
      "ed29b5ca-83d0-4841-9af4-10548db159f0": {
        "a": "Generar el SBOM, evaluar el riesgo del componente y monitorearlo por vulnerabilidades como cualquier proveedor",
        "q": "Una biblioteca crítica en tu producto no tiene entrada SBOM y un mantenedor desconocido. ¿Acción más defendible?",
        "wrong": [
          "Retirar la biblioteca de inmediato del producto, rompa lo que rompa, hasta poder revisarla",
          "El código abierto no tiene riesgo de terceros",
          "Los SBOM son solo para industrias reguladas"
        ],
        "x": "El código abierto es código de terceros: inventaríalo, sigue sus vulnerabilidades y ten un plan de reemplazo."
      },
      "f1a44e4e-deac-4490-8aeb-eddf52b49db2": {
        "a": "Cláusulas de residencia de datos y acceso, con verificación y registro del acceso extranjero",
        "q": "Personal de soporte en el extranjero accederá a datos de clientes. ¿Control más defendible?",
        "wrong": [
          "Confiar en la contratación y verificaciones de antecedentes del proveedor, que ya cubren a su personal extranjero",
          "Dar al personal de soporte acceso sin restricción",
          "Prohibir por completo el soporte extranjero, porque prohibir por completo el soporte extranjero resuelve el problema"
        ],
        "x": "El soporte transfronterizo es una decisión de transferencia de datos: contrata el dónde, el quién y el registro antes de dar acceso."
      }
    },
    "summary": "Evaluación de proveedores, contratos y estrategias de salida que funcionan.",
    "title": "Gobierno de terceros y continuidad: escenarios"
  },
  "cy-web": {
    "title": "Ataques a aplicaciones web",
    "summary": "OWASP Top 10 y laboratorios estilo PortSwigger.",
    "cards": {
      "633f08d0-6d4f-4c10-bd2a-deed4f679cef": {
        "q": "¿Cuál es el riesgo n.º 1 del OWASP Top 10 (2021)?",
        "a": "Control de acceso roto (Broken Access Control)",
        "x": "Por ejemplo, cambiar /account?id=123 por 124 (IDOR). También es el n.º 1 en el OWASP Top 10:2025, que incluye allí el SSRF.",
        "wrong": [
          "Inyección",
          "Fallos criptográficos (Cryptographic Failures)",
          "Configuración de seguridad incorrecta (Security Misconfiguration)"
        ]
      },
      "e17a6cb1-2a58-4bd1-8fb3-f3a941a1097f": {
        "q": "¿Qué es una vulnerabilidad IDOR?",
        "a": "Acceder a objetos de otros cambiando un identificador",
        "x": "Insecure Direct Object Reference: comprueba la autorización en el servidor en cada solicitud.",
        "wrong": [
          "Inyectar SQL en el identificador de un objeto de la solicitud",
          "Un error del navegador al guardar objetos en caché",
          "Un ataque DNS contra el almacenamiento de objetos"
        ]
      },
      "f79b93f0-edb1-459e-bf94-e53e509f4e78": {
        "q": "¿Qué es un ataque SSRF?",
        "a": "Hacer que el servidor envíe solicitudes a destinos internos o no previstos",
        "x": "En la nube, un SSRF puede llegar al servicio de metadatos (169.254.169.254). Usa IMDSv2.",
        "wrong": [
          "Ejecutar un script en el navegador de otros usuarios mediante una carga almacenada",
          "Robar cookies de sesión mediante una falla XSS en una página",
          "Atacar un formulario de inicio de sesión por fuerza bruta"
        ]
      },
      "ed1b4279-9334-4781-98f6-c6eacd7325d8": {
        "q": "¿Qué es el salto de directorio (path traversal)?",
        "a": "Usar secuencias ../ para leer archivos fuera de la carpeta prevista",
        "x": "Normaliza las rutas y usa listas de permitidos.",
        "wrong": [
          "Cambiar la URL para enviar el navegador a otro sitio web distinto",
          "Un bucle de enrutamiento entre dos servidores web",
          "Un DNS rebinding para llegar a hosts internos"
        ]
      },
      "7be2238e-1543-409e-afc8-13556c0486e2": {
        "q": "¿Qué es un XSS almacenado?",
        "a": "Un script malicioso guardado en el servidor y servido a cada visitante",
        "x": "El XSS reflejado rebota en una sola solicitud; el XSS DOM está en el JavaScript del cliente.",
        "wrong": [
          "Un script devuelto por una sola solicitud, que solo afecta a la persona que hace clic",
          "Un procedimiento almacenado SQL que devuelve un script al administrador",
          "Una imagen en caché que contiene un script"
        ]
      },
      "9adac1d4-e78e-4487-a8dd-650f74384c42": {
        "q": "¿Qué atributo de cookie impide que JavaScript lea la cookie?",
        "a": "HttpOnly",
        "x": "Secure = solo HTTPS; SameSite limita el envío entre sitios.",
        "wrong": [
          "Secure",
          "SameSite",
          "Domain"
        ]
      },
      "8619ea4e-e1ea-49c0-bb6a-bcf9a9909757": {
        "q": "¿Qué debilidad de los JWT conviene probar?",
        "a": "Que acepten alg \"none\" o una clave de firma débil",
        "x": "Verifica siempre la firma con un algoritmo esperado y fijo.",
        "wrong": [
          "Un JWT siempre está cifrado, así que sus datos no se pueden leer",
          "Un JWT no puede incluir una fecha de vencimiento",
          "Un JWT consulta directamente la base de datos"
        ]
      },
      "f66a7f12-4b9e-4ad1-a726-707cd8dfff7a": {
        "q": "¿Qué herramienta es el proxy de interceptación estándar para probar aplicaciones web?",
        "a": "Burp Suite (la edición Community es gratuita)",
        "x": "OWASP ZAP es una alternativa totalmente gratuita.",
        "wrong": [
          "Wireshark",
          "Nikto",
          "Metasploit, con sus módulos auxiliares HTTP"
        ]
      },
      "bb805422-d7b7-4fc8-a617-7cf5bb7f3eb8": {
        "q": "¿Qué es la inyección de comandos?",
        "a": "Lograr que el servidor ejecute comandos del sistema mediante una entrada",
        "x": "Por ejemplo, un formulario de ping que acepta \"8.8.8.8; cat /etc/passwd\".",
        "wrong": [
          "Lograr que la base de datos ejecute SQL inyectado",
          "Inyectar CSS para cambiar el aspecto de una página",
          "Cambiar el método HTTP de GET a POST para evadir los filtros del servidor"
        ]
      },
      "a187e1a9-1912-41d2-8eb4-1d65019cade8": {
        "q": "¿Qué significa «Security Misconfiguration»?",
        "a": "Valores predeterminados inseguros, errores demasiado detallados, almacenamiento abierto, funciones innecesarias",
        "x": "Refuerza con configuraciones de referencia y análisis automatizados.",
        "wrong": [
          "Una vulnerabilidad zero-day sin parche en el propio framework web, desconocida para su fabricante",
          "Solo contraseñas débiles de los usuarios",
          "Un único parche faltante"
        ]
      },
      "2cbbab14-addf-476a-977f-4f2042c222ed": {
        "q": "¿Qué es la deserialización insegura?",
        "a": "Convertir en objetos datos serializados no confiables, lo que permite ejecutar código",
        "x": "En 2021 se agrupó en Software and Data Integrity Failures.",
        "wrong": [
          "Cifrar JSON antes de enviarlo",
          "Comprimir el cuerpo de las solicitudes",
          "Analizar en el navegador el HTML que devuelve el servidor"
        ]
      },
      "d9180d74-136f-43a2-af04-ab27023fc50c": {
        "q": "¿Qué hace una Content Security Policy?",
        "a": "Limita las fuentes desde las que una página puede cargar scripts y contenido",
        "x": "Una medida de defensa en profundidad eficaz contra el XSS.",
        "wrong": [
          "Cifra el contenido de la página durante su transporte entre el servidor y el navegador",
          "Bloquea la inyección SQL en los campos de formulario",
          "Activa los atributos HttpOnly y Secure en todas las cookies de la página"
        ]
      }
    }
  },
  "cy-detection": {
    "title": "Ingeniería de detección",
    "summary": "Escritura y ajuste de detecciones: Sigma, YARA y consultas.",
    "cards": {
      "9700d4e1-751b-4d61-9cfc-3c11df6485ca": {
        "q": "¿Qué es Sigma?",
        "a": "Un formato genérico de reglas de detección en registros, independiente del SIEM",
        "x": "Una sola regla Sigma se convierte en consultas de Splunk, Elastic o Sentinel.",
        "wrong": [
          "Una familia de malware",
          "Un formato de captura de paquetes para guardar el tráfico de red de una empresa",
          "Un escáner de vulnerabilidades"
        ]
      },
      "08cee011-79d3-42df-98e6-943f3b319680": {
        "q": "¿Qué es YARA?",
        "a": "Reglas de búsqueda de patrones para identificar archivos maliciosos",
        "x": "Cadenas y condiciones, usadas por escáneres y entornos aislados (sandboxes).",
        "wrong": [
          "Un formato de registro que los agentes de los equipos usan para eventos de procesos",
          "Una lista de hashes de archivos maliciosos conocidos",
          "Una fuente de inteligencia de amenazas"
        ]
      },
      "c9ec0404-b5a3-4f7e-b851-4fe33efb085b": {
        "q": "¿Qué son Snort y Suricata?",
        "a": "Motores IDS/IPS de red de código abierto",
        "x": "Reglas de firmas que se comparan con el tráfico de red.",
        "wrong": [
          "Agentes que envían los eventos a un SIEM",
          "Herramientas para descifrar contraseñas",
          "Agentes EDR instalados en los equipos de usuario"
        ]
      },
      "97aae528-e60e-436e-a071-1812283a2a86": {
        "q": "Detección por firmas o por anomalías: ¿cuál es la diferencia?",
        "a": "Las firmas reconocen patrones maliciosos conocidos; las anomalías señalan desvíos de lo normal",
        "x": "Las firmas no ven ataques nuevos; las anomalías generan más ruido.",
        "wrong": [
          "Las anomalías reconocen patrones maliciosos conocidos; las firmas señalan desvíos de lo normal",
          "La detección por anomalías compara hashes de archivos",
          "La detección por firmas depende solo del aprendizaje automático"
        ]
      },
      "a2657d7c-52b8-44e0-b86a-e44fd80f3f39": {
        "q": "¿Por qué relacionar las detecciones con las técnicas de ATT&CK?",
        "a": "Para medir la cobertura y encontrar brechas",
        "x": "Un mapa de calor muestra tus puntos ciegos.",
        "wrong": [
          "Porque la ley lo exige",
          "Para acelerar las búsquedas en el SIEM",
          "Para no tener que probar las detecciones en un laboratorio"
        ]
      },
      "30e6115b-c78f-4e7e-8af0-edf0cdc40fdc": {
        "q": "¿Qué es la «detection as code»?",
        "a": "Reglas guardadas en git, probadas, revisadas y desplegadas por CI",
        "x": "Aporta la disciplina de la ingeniería de software al contenido del SOC.",
        "wrong": [
          "Mostrar las reglas de detección como gráficos en vivo en un panel del SIEM",
          "Escribir exploits para poner a prueba al SOC",
          "Ocultar la lógica de detección a los atacantes"
        ]
      },
      "2b2473c3-4e61-4881-91a0-fd9f3e18956a": {
        "q": "¿Cuál es un indicador común de abuso de PowerShell?",
        "a": "Comandos codificados (-enc) y descargas que se ejecutan en memoria",
        "x": "Activa Script Block Logging (Event ID 4104).",
        "wrong": [
          "Ejecutar Get-Help en una sesión interactiva de administrador del equipo",
          "Usar PowerShell como usuario normal",
          "Ejecutar scripts firmados por la empresa"
        ]
      },
      "f2fdf2a2-cd83-4cd5-9d16-ba9e6c1542ed": {
        "q": "¿Qué es el beaconing?",
        "a": "Llamadas regulares y periódicas de un malware a su C2",
        "x": "Detéctalo por intervalos y tamaños constantes en los datos de red.",
        "wrong": [
          "Puntos de acceso Wi-Fi que anuncian su SSID con regularidad",
          "El vaciado de una caché DNS",
          "El tráfico normal de las actualizaciones"
        ]
      },
      "c9fd3cb9-b567-4b82-8343-16e61042f90f": {
        "q": "¿Qué es la tunelización DNS?",
        "a": "Ocultar datos o C2 dentro de consultas y respuestas DNS",
        "x": "Busca subdominios largos y muy aleatorios, y un gran volumen de consultas.",
        "wrong": [
          "Guardar en caché las respuestas DNS para acelerar consultas repetidas",
          "Firmar las respuestas DNS con DNSSEC",
          "Usar un DNS distinto para los nombres internos"
        ]
      },
      "863055c2-16a1-49cf-8b29-c64cda1fcd40": {
        "q": "¿Qué significa «living off the land» (LOLBins)?",
        "a": "Abusar de herramientas integradas del sistema, como certutil o rundll32",
        "x": "Es difícil de bloquear; detecta procesos padre/hijo y argumentos inusuales.",
        "wrong": [
          "Instalar un malware nuevo hecho a medida que nunca se ha visto antes",
          "Usar servicios en la nube para el C2",
          "Entrar físicamente en las instalaciones"
        ]
      },
      "8bdf908f-f3b7-42e4-88b1-1cfe2dc6c076": {
        "q": "¿Cómo compruebas que una detección funciona?",
        "a": "Reproducir la técnica de forma segura y confirmar que se activa",
        "x": "Prueba primero en un laboratorio o en un entorno controlado.",
        "wrong": [
          "Esperar un ataque real en producción y ver si la detección se activa",
          "Revisar dos veces la lógica de la regla",
          "Pedir al proveedor que confirme que funciona"
        ]
      },
      "14cfd162-e478-4b10-9d67-cfc1a081721c": {
        "q": "Escaneo de vulnerabilidades con o sin credenciales: ¿cuál es la diferencia?",
        "a": "Con credenciales inicia sesión y encuentra a fondo; sin ellas solo ve lo expuesto a la red",
        "x": "El escaneo con credenciales encuentra parches faltantes y malas configuraciones, pero exige cuentas protegidas y ventanas de mantenimiento.",
        "wrong": [
          "Con credenciales es más rápido pero superficial; sin ellas es más lento pero más profundo",
          "Sin credenciales, el escaneo ve más detalles",
          "Ambos dan resultados idénticos"
        ]
      },
      "97831102-52bd-4271-9752-75fab69bd932": {
        "q": "CVSS 9.8 o CVSS 4.2: ¿qué te dice el número?",
        "a": "La gravedad: 9.8 es crítica, 4.2 es media",
        "x": "Rangos: ninguna 0, baja 0.1–3.9, media 4.0–6.9, alta 7.0–8.9, crítica 9.0–10.",
        "wrong": [
          "Solo lo fácil que es explotar la falla",
          "Si hay un parche disponible",
          "Cuántos sistemas están afectados"
        ]
      },
      "28f33076-eba3-4d28-abd3-53c929456c22": {
        "q": "Un vector CVSS dice AV:N/AC:L/PR:N/UI:N/S:U. ¿Qué describe?",
        "a": "Explotable a distancia, baja complejidad, sin privilegios ni acción del usuario",
        "x": "El peor caso de explotabilidad: atiende estas fallas primero.",
        "wrong": [
          "Un ataque local que exige acceso físico al equipo de la víctima",
          "Una falla explotable solo mediante phishing",
          "Solo una falla de denegación de servicio"
        ]
      },
      "004c83ed-20ff-4110-bba2-3629e6933b8f": {
        "q": "¿Por qué no basta la puntuación base de CVSS para priorizar?",
        "a": "Ignora tu entorno: valor del activo, exposición, explotación activa",
        "x": "Combina CVSS con EPSS, KEV y la criticidad de los activos.",
        "wrong": [
          "Las puntuaciones de CVSS suelen ser erróneas",
          "Las puntuaciones no cambian tras publicarse, así que pronto quedan obsoletas",
          "CVSS solo cubre Linux"
        ]
      },
      "54dd6387-8e1b-4775-a77e-9650534d227e": {
        "q": "Una vulnerabilidad crítica aún no tiene parche. ¿Qué haces mientras tanto?",
        "a": "Reducir la exposición de otra manera",
        "x": "Es un control compensatorio. Documéntalo como aceptación del riesgo o excepción con fecha de vencimiento.",
        "wrong": [
          "Publicar la falla para que todos la conozcan",
          "Desconectar todos los equipos hasta que haya parche",
          "No hacer nada hasta que el fabricante publique el parche"
        ]
      },
      "a7f7f845-b29c-41e2-ae2e-a40f3b2842cb": {
        "q": "¿Qué es una excepción de vulnerabilidad y cuál es su peligro?",
        "a": "Una aceptación formal del riesgo, limitada en el tiempo",
        "x": "Revisa las excepciones en la fecha prevista o se vuelven huecos permanentes.",
        "wrong": [
          "Un sistema que ya recibió su parche",
          "Un hallazgo confirmado como falso positivo",
          "Un escaneo omitido porque falla cada vez que se ejecuta"
        ]
      },
      "9560c405-6e51-470a-84be-2ecd688ad1d9": {
        "q": "Escaneo de vulnerabilidades con agente o por red: ¿cuál es la diferencia?",
        "a": "El agente informa siempre, incluso fuera de la red; el escaneo de red exige un equipo accesible",
        "x": "Los agentes convienen a portátiles y nube; los escaneos de red, a infraestructura fija.",
        "wrong": [
          "El agente siempre encuentra menos fallas que un escaneo de red, porque solo ve el software de su propio equipo",
          "El escaneo de red exige agentes instalados",
          "Ambos ven exactamente los mismos equipos"
        ]
      },
      "7499cfdf-b498-42d6-8f63-e73c98179759": {
        "q": "Escaneo de descubrimiento o de vulnerabilidades: ¿cuál es la diferencia?",
        "a": "El descubrimiento halla equipos y puertos activos; el otro busca debilidades en ellos",
        "x": "Ejecuta primero el descubrimiento para que nada escape al escaneo de vulnerabilidades.",
        "wrong": [
          "El escaneo de vulnerabilidades corrige los equipos que prueba; el descubrimiento solo los enumera",
          "El escaneo de descubrimiento corrige las fallas que halla",
          "El escaneo de vulnerabilidades es el que halla los equipos activos"
        ]
      },
      "464c700a-8cdd-4815-b2ff-9fa2d466e589": {
        "q": "¿Con qué frecuencia se deben ejecutar los escaneos de vulnerabilidades?",
        "a": "De forma continua o regular, y tras cada cambio importante",
        "x": "Prevé también escaneos autenticados periódicos para una cobertura a fondo.",
        "wrong": [
          "Una vez al año, antes de la auditoría",
          "Solo después de cada parche, para confirmar que la corrección funcionó",
          "Nunca en sistemas de producción"
        ]
      },
      "d409b683-5620-4507-87d9-a2ae895a091d": {
        "q": "Un escaneo señala 10 000 hallazgos. ¿Qué haces PRIMERO?",
        "a": "Priorizar según la explotabilidad y la criticidad del activo",
        "x": "KEV, exposición a Internet y activos vitales valen más que una hoja de cálculo gigante.",
        "wrong": [
          "Corregir primero los hallazgos más antiguos",
          "Repetir el escaneo antes de hacer otra cosa",
          "Descartar el informe y hacer un escaneo más limitado el próximo trimestre"
        ]
      },
      "6a890ed5-0786-44fc-baa8-a6fad5746860": {
        "q": "En la gestión de vulnerabilidades, ¿qué es un falso positivo?",
        "a": "Un problema señalado que no es explotable",
        "x": "Valídalo antes de asignar trabajo a los ingenieros, o perderán tiempo.",
        "wrong": [
          "Una vulnerabilidad real que el escaneo no informó",
          "Una falla real señalada correctamente",
          "La misma falla señalada dos veces"
        ]
      },
      "b92d50af-ed76-4c65-b69e-24554de1fbb7": {
        "q": "Gestión de parches: ¿por qué tener ventanas de mantenimiento?",
        "a": "Para aplicar parches en momentos acordados que afecten poco al negocio",
        "x": "Ante un problema crítico, un parche de emergencia puede salirse de la ventana.",
        "wrong": [
          "Porque los parches son opcionales fuera de la ventana",
          "Porque la ventana se reserva para el mantenimiento del hardware, no para parches",
          "Para que los equipos no tengan que probar los parches"
        ]
      },
      "c39840f2-fbf5-4a30-825e-61f662ffb9fa": {
        "q": "En una cadena SIEM, ¿qué hace el recolector (forwarder)?",
        "a": "Reúne los registros en el origen y los envía al SIEM",
        "x": "Splunk Universal Forwarder, Winlogbeat, syslog-ng.",
        "wrong": [
          "Analiza el malware hallado en los registros antes de enviarlos",
          "Bloquea a los atacantes en el origen de los registros",
          "Cifra los discos del equipo de origen"
        ]
      },
      "c517b216-e597-40e8-b61b-a6fa2ecf4ab2": {
        "q": "¿Qué es la normalización de registros (parsing)?",
        "a": "Convertir formatos de registro variados en un esquema común",
        "x": "Así una sola consulta busca en los registros del cortafuegos, de Windows y del proxy.",
        "wrong": [
          "Borrar registros antiguos para acelerar las búsquedas recientes",
          "Comprimir los registros para ahorrar espacio",
          "Cifrar los registros para guardarlos"
        ]
      },
      "a73820b4-328e-44d8-baab-b1d9520dcb75": {
        "q": "Regla de correlación o alerta simple: ¿cuál es la diferencia?",
        "a": "La correlación une eventos: inicios fallidos y LUEGO uno correcto desde un país nuevo",
        "x": "Las alertas de un solo evento hacen más ruido; la correlación añade contexto.",
        "wrong": [
          "La alerta simple une varios eventos; la regla de correlación se activa con un único evento aislado",
          "Las reglas de correlación siempre son más lentas",
          "Las alertas no necesitan ninguna regla para activarse"
        ]
      },
      "d511a95a-767e-4eef-8aec-6450309e7282": {
        "q": "Un analista crea un panel con los dominios más bloqueados. ¿Para qué sirve un panel?",
        "a": "Para ver la situación de un vistazo, con datos siempre actualizados",
        "x": "Un informe es de un momento dado y se distribuye; un panel es en vivo.",
        "wrong": [
          "Para guardar pruebas para un tribunal",
          "Para bloquear los dominios mostrados en cuanto aparecen en el gráfico",
          "Para aplicar parches a los sistemas afectados"
        ]
      },
      "b4ff64e4-a4cf-473b-b058-01ed43b0edf3": {
        "q": "Almacenamiento de registros caliente, templado o frío: ¿cuál es la diferencia?",
        "a": "Caliente: rápido y reciente; templado: más lento, de meses; frío: archivo barato",
        "x": "Ajusta los niveles de retención a las investigaciones y a las obligaciones legales.",
        "wrong": [
          "Niveles que llevan el nombre de la temperatura medida en la sala de servidores",
          "Niveles según la carga de la CPU",
          "Niveles según la velocidad de la red"
        ]
      },
      "a16ed15b-250b-4ef4-8eb4-025ff87041e7": {
        "q": "¿Qué significa EPS y por qué le importa al SOC?",
        "a": "Eventos por segundo: el ritmo de ingesta que permite la licencia del SIEM",
        "x": "Si se supera, se pierden registros: ajusta las fuentes ruidosas.",
        "wrong": [
          "Correos electrónicos por segundo: el ritmo de la pasarela de correo",
          "Errores por escaneo: las comprobaciones fallidas de un informe de vulnerabilidades",
          "Equipos por subred"
        ]
      },
      "b322d269-729c-4af3-9ebd-02a30f8a663a": {
        "q": "Una regla del SIEM se activa 5000 veces al día con 2 verdaderos positivos. ¿Qué falla?",
        "a": "A la regla le faltan filtros: mucho ruido, poca fiabilidad",
        "x": "Añade listas de permitidos, umbrales o correlación antes de desactivarla.",
        "wrong": [
          "El SIEM está averiado y hay que cambiarlo por un producto mejor",
          "Hay atacantes activos por toda la red",
          "Faltan registros en el origen"
        ]
      },
      "413a3433-8044-46da-88cc-f79a3a767696": {
        "q": "¿Por qué revisar los registros aunque no haya alertas?",
        "a": "La búsqueda de amenazas y las auditorías hallan lo que las detecciones no vieron",
        "x": "La revisión programada de registros es un control detectivo.",
        "wrong": [
          "Todos los marcos de cumplimiento lo exigen a diario",
          "Las alertas nunca pasan nada por alto",
          "El cumplimiento prohíbe revisar registros si antes no se ha activado una alerta"
        ]
      },
      "f6f8095e-1fa0-442d-b029-b86cb4b1315f": {
        "q": "Playbook o runbook: ¿cuál es la diferencia?",
        "a": "Playbook: el plan de respuesta general para un tipo de incidente, a menudo automatizado en un SOAR; runbook: el procedimiento detallado, paso a paso",
        "x": "Las definiciones varían según el proveedor; en los SOC, el playbook suele orquestar la respuesta y llamar a runbooks para cada tarea.",
        "wrong": [
          "Son el mismo documento",
          "El playbook es una lista impresa; el runbook es código ejecutable",
          "Runbook: el plan de respuesta general para un tipo de incidente, a menudo automatizado en un SOAR; playbook: un solo paso manual dentro de ese plan general"
        ]
      },
      "0b7c250a-a714-430f-a6b0-80a311c8fe16": {
        "q": "Llega un correo de phishing. ¿Cuál es el playbook SOAR ideal?",
        "a": "Extraer enlaces y adjuntos, probarlos en un sandbox, buscar en los buzones, poner en cuarentena, bloquear los IoC",
        "x": "Minutos en lugar de horas, y siempre de la misma manera.",
        "wrong": [
          "Borrar el correo de todos los buzones y cerrar el ticket",
          "Llamar al destinatario para preguntar si hizo clic",
          "Responder al remitente para confirmar que el enlace es seguro"
        ]
      },
      "64489567-b79a-4ce0-8fe2-52fd304eb3e7": {
        "q": "¿Qué conviene automatizar PRIMERO con un SOAR?",
        "a": "Las tareas frecuentes y sencillas: enriquecimiento, tickets, bloqueo de IoC",
        "x": "Deja a las personas las decisiones nuevas y ambiguas.",
        "wrong": [
          "Las decisiones de mando durante un incidente",
          "Las notificaciones legales y regulatorias, porque sus plazos son estrictos",
          "La sustitución total de los analistas"
        ]
      },
      "036ec8b5-d0ba-4779-b5f6-51cb99e09be2": {
        "q": "¿Cuál es el riesgo de una corrección totalmente automática, sin revisión humana?",
        "a": "Un falso positivo puede causar una interrupción, como aislar el portátil de la dirección",
        "x": "Empieza con validación humana y automatiza poco a poco.",
        "wrong": [
          "Actúa demasiado rápido para que los analistas entiendan qué hizo el sistema y por qué",
          "Cuesta más que la revisión manual",
          "No hay riesgo una vez probadas las reglas"
        ]
      },
      "e22b6209-0d9e-4f07-951d-a638946b156d": {
        "q": "SOAR: «orquestación» o «automatización», ¿cuál es la diferencia?",
        "a": "La orquestación une las herramientas en un solo flujo; la automatización ejecuta los pasos",
        "x": "La orquestación es el director de orquesta; la automatización, los músicos.",
        "wrong": [
          "La automatización une las herramientas en un solo flujo; la orquestación ejecuta los pasos",
          "La orquestación la hacen los analistas a mano",
          "La automatización no necesita herramientas conectadas"
        ]
      },
      "e6869347-6e64-48db-80de-1d89274216e9": {
        "q": "Captura completa de paquetes o NetFlow: ¿cuándo usar cada uno?",
        "a": "PCAP para analizar el contenido a fondo; NetFlow para saber quién habló con quién, a gran escala",
        "x": "PCAP es pesado; NetFlow son metadatos y es barato guardarlo mucho tiempo.",
        "wrong": [
          "PCAP siempre es mejor, por lo que NetFlow es innecesario en una red empresarial moderna",
          "NetFlow incluye el contenido, así que PCAP es redundante",
          "Ninguno ayuda en una investigación"
        ]
      },
      "5b4cd3b4-91b3-49ff-89cf-efaa80b985aa": {
        "q": "¿Qué registra NetFlow/IPFIX?",
        "a": "Metadatos de los flujos: direcciones IP y puertos, protocolo, bytes, horas",
        "x": "Sin contenido, pero suficiente para detectar beaconing y exfiltración.",
        "wrong": [
          "El contenido de los correos electrónicos",
          "Las contraseñas escritas al iniciar sesión y las URL que visitó cada usuario",
          "Capturas de pantalla de los equipos"
        ]
      },
      "a38d1cf9-b93e-49b9-81c7-e17f13b2f1d5": {
        "q": "Syslog: «facility» o «severity», ¿cuál es la diferencia?",
        "a": "Facility nombra el subsistema; severity indica la urgencia de 0 a 7",
        "x": "Ejemplos de facility: auth, kern, mail. Severity: 0 Emergency … 7 Debug. authpriv con inicios fallidos es un clásico de la búsqueda de amenazas.",
        "wrong": [
          "Severity nombra el subsistema; facility indica la urgencia de 0 a 7",
          "Facility es el puerto de red que usa syslog",
          "Severity es la dirección IP del emisor"
        ]
      },
      "d7e42de3-149f-40c1-a751-ed76f6800486": {
        "q": "¿Qué son CEF y LEEF?",
        "a": "Formatos de registro estructurados que facilitan el análisis",
        "x": "Los registros estructurados son mejores que las regex sobre texto sin formato.",
        "wrong": [
          "Algoritmos que cifran los registros durante su transporte",
          "Marcas de cortafuegos",
          "Familias de malware"
        ]
      },
      "b667a07e-5f53-43b0-851f-8621d54ccf91": {
        "q": "Capturar tráfico con un TAP de red o un puerto SPAN: ¿cuál es la diferencia?",
        "a": "TAP: copia pasiva, sin pérdida; SPAN: espejo del conmutador, puede perder paquetes con carga",
        "x": "Usa TAP en los enlaces críticos y para análisis forense.",
        "wrong": [
          "SPAN: copia pasiva, sin pérdida; TAP: espejo del conmutador, puede perder paquetes con mucha carga",
          "Un TAP exige agentes instalados en los equipos",
          "Ambos son igual de fiables"
        ]
      },
      "684b663d-9155-48fb-ab1e-87565506ce91": {
        "q": "¿Por qué conservar los registros DHCP para la respuesta a incidentes?",
        "a": "Relacionan una IP con un nombre de equipo o MAC en un momento dado",
        "x": "Sin ellos no se puede responder «¿qué portátil era 10.4.2.88?».",
        "wrong": [
          "Contienen las contraseñas de los usuarios",
          "Bloquean el malware al negar una dirección a los dispositivos desconocidos",
          "Mejoran el rendimiento del Wi-Fi"
        ]
      },
      "b0371cc4-093e-4608-bca0-6b95770265c9": {
        "q": "¿De qué sirven los metadatos cuando el contenido está cifrado?",
        "a": "TLS oculta el contenido, pero no los extremos, horarios, tamaños ni certificados",
        "x": "Las huellas JA3 y el tamaño de los flujos aún delatan el C2.",
        "wrong": [
          "De nada: el tráfico cifrado no deja ningún rastro útil para una investigación",
          "Para descifrar el contenido",
          "Para sustituir una orden judicial"
        ]
      },
      "935645ac-9425-4d75-8990-1fab10652fd7": {
        "q": "¿Qué aportan al SOC los resultados de un escaneo de vulnerabilidades?",
        "a": "Las debilidades conocidas de cada activo, para dar contexto a las alertas",
        "x": "Una alerta en un equipo con la CVE crítica correspondiente pasa al frente de la cola.",
        "wrong": [
          "La detección en tiempo real de los ataques en curso contra cada uno de los activos",
          "Las contraseñas de los usuarios",
          "El contenido de los correos"
        ]
      },
      "1826259e-bc56-4dd9-b512-5034b7c09df2": {
        "q": "Un analista necesita los bytes exactos de una descarga sospechosa. ¿Qué fuente usa?",
        "a": "La captura completa de paquetes, si se conservó",
        "x": "Si no, quedan los registros del proxy y la telemetría del equipo.",
        "wrong": [
          "Los registros de NetFlow",
          "El syslog del proxy web, que anota cada descarga",
          "Los registros de consultas DNS"
        ]
      },
      "9a45c0fd-58fd-4d86-9155-5ccfa2b89af9": {
        "q": "sFlow o NetFlow: ¿cuál es la diferencia?",
        "a": "sFlow toma muestras de paquetes; NetFlow normalmente registra cada flujo",
        "x": "sFlow es más ligero en enlaces rápidos; NetFlow sin muestreo es más completo (también existe NetFlow con muestreo).",
        "wrong": [
          "sFlow está cifrado y NetFlow no lo está",
          "NetFlow toma muestras de paquetes; sFlow normalmente registra cada flujo",
          "Son el mismo protocolo"
        ]
      }
    }
  },
  "cy-ir-forensics": {
    "title": "Respuesta a incidentes y análisis forense",
    "summary": "Gestión de un incidente, preservación de evidencia y recuperación.",
    "cards": {
      "ac077dff-8885-488a-89da-af753026d957": {
        "q": "¿Por qué hacer una imagen de la memoria antes de apagar el equipo?",
        "a": "La RAM contiene procesos, conexiones de red, claves y malware sin archivos",
        "x": "Herramientas: WinPmem, LiME; analiza con Volatility.",
        "wrong": [
          "La RAM se copia automáticamente al disco cuando el sistema se apaga bien",
          "Los discos pierden sus datos sin corriente",
          "El sistema exige una imagen de la memoria antes de apagarse"
        ]
      },
      "24a54996-34f3-4e2f-9409-c3a5fffdc3a6": {
        "q": "¿Qué es una imagen forense, comparada con una simple copia?",
        "a": "Una copia bit a bit, con el espacio borrado y no asignado",
        "x": "Verifica con un hash antes y después.",
        "wrong": [
          "Una copia comprimida de los archivos del usuario",
          "Una copia solo del sistema de archivos, sin el espacio borrado",
          "Una captura de pantalla del sistema en marcha"
        ]
      },
      "c4de7452-c671-404a-842d-9298a9098dd9": {
        "q": "¿Para qué sirve un bloqueador de escritura (write blocker)?",
        "a": "Para impedir cualquier cambio en el medio de prueba durante la adquisición",
        "x": "Preserva la integridad de la prueba y su admisibilidad.",
        "wrong": [
          "Para cifrar el disco de prueba",
          "Para bloquear todo el tráfico de red hacia el equipo sospechoso durante la adquisición",
          "Para borrar el disco de destino"
        ]
      },
      "c904a8e3-d8be-47c2-be78-0b1ce7401212": {
        "q": "¿Qué es una retención legal (legal hold)?",
        "a": "La orden de no borrar datos relevantes",
        "x": "Tiene prioridad sobre los plazos de retención normales.",
        "wrong": [
          "Retener a un sospechoso en el lugar mientras llega la policía",
          "Cifrar las pruebas para guardarlas",
          "Bloquear la dirección IP del atacante"
        ]
      },
      "8687d305-bce9-4595-9fdb-1799b4038c58": {
        "q": "¿Qué es el análisis de línea de tiempo (timeline analysis)?",
        "a": "Ordenar los rastros por hora para reconstruir las acciones del atacante",
        "x": "Herramientas como Plaso crean superlíneas de tiempo.",
        "wrong": [
          "Programar copias de seguridad en varias zonas horarias",
          "Estimar el objetivo de tiempo de recuperación",
          "Fijar las fechas y horas de la próxima prueba de penetración contra la red"
        ]
      },
      "d7ff7bc4-7372-4881-a782-8c7d0cd02a7e": {
        "q": "Contención o erradicación: ¿cuál es la diferencia?",
        "a": "La contención frena la propagación; la erradicación elimina la causa",
        "x": "Después, recupera los sistemas y vigila si hay una reinfección.",
        "wrong": [
          "Son el mismo paso",
          "La erradicación siempre va antes que la contención en el ciclo del NIST",
          "La contención elimina el malware"
        ]
      },
      "460c4973-2719-4b2a-8a7b-0476c43ee060": {
        "q": "¿Qué es una revisión de lecciones aprendidas (lessons learned)?",
        "a": "Una revisión tras el incidente, sin buscar culpables, para mejorar los controles",
        "x": "Después actualiza los playbooks y las detecciones.",
        "wrong": [
          "Una revisión para decidir a quién despedir",
          "Un proceso judicial contra el atacante",
          "Una reunión para averiguar qué persona del equipo causó el incidente y sancionarla"
        ]
      },
      "7945a1c6-6901-4246-aaba-606ee6e3de48": {
        "q": "¿Por qué comunicarse fuera de banda durante un incidente grave?",
        "a": "El atacante puede estar vigilando el correo y el chat habituales",
        "x": "Usa un canal separado y acordado de antemano.",
        "wrong": [
          "El correo es demasiado lento durante un incidente",
          "La normativa exige llamadas en lugar de correo durante los incidentes",
          "El SOC vigila el correo del personal"
        ]
      },
      "4d6209fa-c4f0-4b95-ba50-952c234bbb86": {
        "q": "¿Qué es un playbook de respuesta a incidentes?",
        "a": "Un procedimiento previsto, paso a paso, para un tipo de incidente",
        "x": "Por ejemplo: phishing, ransomware, cuenta comprometida.",
        "wrong": [
          "Una lista de grupos de atacantes conocidos y de los sectores que atacan",
          "Un informe de prueba de penetración",
          "Un inventario de los activos afectados"
        ]
      },
      "7fe5aa22-bac9-4274-b798-b4148e620845": {
        "q": "¿Quién decide si se avisa a las autoridades y a los clientes?",
        "a": "La dirección con el equipo jurídico, según las leyes y los contratos",
        "x": "Los plazos varían: RGPD 72 horas; SEC 4 días hábiles para incidentes importantes.",
        "wrong": [
          "El analista del SOC que descubrió el incidente, porque es quien mejor lo conoce",
          "El equipo de relaciones públicas, sin consultar al jurídico",
          "El administrador del sistema afectado"
        ]
      },
      "b9cb6b13-eb1c-4e2d-ad4b-199f3625eabf": {
        "q": "¿Qué rastro clave muestra la ejecución de programas en Windows?",
        "a": "Los archivos Prefetch (y también Amcache y ShimCache)",
        "x": "Muestran qué se ejecutó y cuándo.",
        "wrong": [
          "El archivo hosts",
          "El archivo de paginación, que registra todos los programas ejecutados",
          "Los archivos desktop.ini"
        ]
      },
      "28540a25-d4a1-4d7b-a976-28708dd09599": {
        "q": "¿Cuáles son, en orden, las cuatro fases del ciclo clásico de respuesta a incidentes del NIST SP 800-61 (Rev. 2)?",
        "a": "Preparación; detección y análisis; contención, erradicación y recuperación; actividad posterior al incidente",
        "x": "En la preparación se gana o se pierde. SP 800-61 Rev. 3 (2025) ya relaciona la respuesta con las funciones del NIST CSF 2.0, pero este ciclo sigue siendo el modelo común.",
        "wrong": [
          "Identificar; proteger; detectar; responder",
          "Detección; contención; recuperación; lecciones aprendidas",
          "Preparación; identificación; erradicación; informe"
        ]
      },
      "41d295a5-d45d-458b-b40f-cea0b95200e9": {
        "q": "¿Qué incluye la fase de preparación?",
        "a": "Playbooks, herramientas, copias de seguridad, contactos, formación, ejercicios de mesa",
        "x": "No se puede inventar un proceso en medio de un incidente.",
        "wrong": [
          "La compra de un ciberseguro",
          "La contratación de abogados externos",
          "Nada hasta que haya un ataque, para que los planes se ajusten al incidente real"
        ]
      },
      "a147fa52-30d5-41b7-bb18-a9ae607f644b": {
        "q": "Detección y análisis: ¿por qué forman una sola fase?",
        "a": "Una alerta no es un incidente hasta que el análisis confirma su alcance y su impacto",
        "x": "Primero clasifica: valida y luego declara.",
        "wrong": [
          "Son dos fases separadas en el modelo del NIST",
          "El análisis espera a que termine la contención",
          "Una sola alerta basta para declarar un incidente y empezar de inmediato la contención"
        ]
      },
      "d34898ad-120e-4e0e-a79f-d3b339efaa7a": {
        "q": "Contención a corto o a largo plazo: ¿cuál es la diferencia?",
        "a": "Corto plazo: aislar ya; largo plazo: arreglos sólidos sin detener la actividad",
        "x": "Primero desconecta el cable de red; después reconstruye limpiamente.",
        "wrong": [
          "Corto plazo: parchear todos los sistemas; largo plazo: aislar los equipos de la red",
          "Largo plazo: esperar a que el ataque termine",
          "Corto plazo: borrar las pruebas"
        ]
      },
      "62013fee-a1dd-4900-a884-6a52d3bd640b": {
        "q": "Un ransomware se está propagando. ¿Qué estrategia de contención eliges?",
        "a": "Aislar ya los equipos afectados, SIN apagarlos todavía",
        "x": "Apagarlos borra las pruebas en memoria y puede activar cargas destructivas.",
        "wrong": [
          "Apagar de inmediato todos los equipos",
          "Dejarlo correr mientras observas",
          "Contactar al atacante para ganar tiempo mientras se revisan las copias"
        ]
      },
      "f630c6bb-9434-47c9-84de-f215598c5091": {
        "q": "¿Cuándo conviene borrar y reconstruir en vez de limpiar el malware?",
        "a": "Cuando la persistencia es dudosa: reconstruye desde un medio confiable",
        "x": "Limpiar no demuestra que un rootkit haya desaparecido.",
        "wrong": [
          "Siempre que reconstruir sea más rápido que limpiar, sin importar el riesgo",
          "Nunca; siempre hay que limpiar",
          "Solo en servidores, nunca en portátiles"
        ]
      },
      "48914d12-fe3c-4a9a-8df1-9dc21524fd0c": {
        "q": "¿Qué debe ocurrir ANTES de la recuperación (volver a poner en marcha)?",
        "a": "Verificar la erradicación y confirmar una vía de restauración limpia",
        "x": "Recuperar con la misma vulnerabilidad solo te reinfecta.",
        "wrong": [
          "Restaurar primero la copia y después comprobar si el malware desapareció",
          "Avisar a los clientes antes que nada",
          "Pagar el rescate para obtener la clave"
        ]
      },
      "7b3d7c12-c647-4537-af89-618b298b76c3": {
        "q": "¿Cuáles son los dos resultados de la actividad posterior al incidente?",
        "a": "Una revisión de lecciones aprendidas y mejoras concretas de los controles",
        "x": "Lleva los hallazgos a las detecciones y los playbooks.",
        "wrong": [
          "Medidas disciplinarias contra el personal cuyos errores causaron el incidente",
          "Una solicitud de mayor presupuesto",
          "Un comunicado de prensa"
        ]
      },
      "b13f054d-2984-4a82-9cc9-7d9bd1a9d540": {
        "q": "¿Qué es un ejercicio de mesa (tabletop exercise)?",
        "a": "Un repaso conversado de un escenario de incidente con las partes interesadas",
        "x": "Pone a prueba el plan y a las personas sin tocar producción.",
        "wrong": [
          "Un ataque real contra los sistemas de producción con la ayuda del red team",
          "Una simulación de ataque automatizada en un laboratorio",
          "Una revisión de los informes de incidentes del año pasado"
        ]
      },
      "7285f717-fed0-4d85-9ab7-85a49e5aa0cd": {
        "q": "¿Quién debe estar en la sala de crisis de un incidente?",
        "a": "Quien dirige la respuesta, operaciones de TI, comunicación, jurídico y las áreas afectadas",
        "x": "Los roles definidos de antemano son mejores que un grupo improvisado.",
        "wrong": [
          "Solo la dirección general y el CISO",
          "Todo el departamento de TI y todos los proveedores, para que nadie se pierda ninguna novedad",
          "Únicamente el equipo del SOC"
        ]
      },
      "606d2036-807c-4ce9-9fc4-23893e264013": {
        "q": "¿Cuál es el orden de volatilidad (RFC 3227)?",
        "a": "De lo más volátil a lo menos: registros y caché de la CPU, luego memoria, antes que el disco",
        "x": "RFC 3227: registros y caché; tablas de enrutamiento, ARP y procesos, y memoria; archivos temporales; disco; registros remotos; configuración física; medios de archivo.",
        "wrong": [
          "Primero el disco, porque contiene más datos",
          "Primero los registros, porque muestran la cronología",
          "Primero las copias de seguridad, porque son lo más seguro"
        ]
      },
      "44aeae8d-4503-40f3-b2a0-c1202efb99b5": {
        "q": "¿Qué es la cadena de custodia (chain of custody)?",
        "a": "Un registro escrito y continuo de quién manejó la prueba, cuándo y por qué",
        "x": "Una interrupción puede hacer que la prueba no se admita en un juicio.",
        "wrong": [
          "Un candado que protege las bolsas de pruebas dentro de un armario cerrado del SOC",
          "Una serie de reglas de cortafuegos",
          "Una nota de cambio de turno"
        ]
      },
      "4dbc0c16-b116-4252-bca0-70089cc77f2b": {
        "q": "¿Por qué calcular el hash de una prueba al adquirirla?",
        "a": "Para demostrar después que la copia es idéntica al original",
        "x": "SHA-256 antes y después; una diferencia indica una prueba alterada.",
        "wrong": [
          "Para comprimir la prueba y que quepa en un disco más pequeño",
          "Para cifrarla",
          "Para darle un nombre de archivo"
        ]
      },
      "be37e03c-113b-4dd5-87fe-870998837bd9": {
        "q": "Un analista encuentra una memoria USB en el estacionamiento. ¿Por qué no debe conectarla?",
        "a": "Altera los metadatos y puede introducir malware",
        "x": "La curiosidad es el comienzo de muchos incidentes.",
        "wrong": [
          "Anula la garantía del equipo",
          "Esas memorias usan conectores anticuados",
          "Los sistemas actuales ya no admiten memorias USB"
        ]
      },
      "d510d2a0-2814-4c7b-855f-4dc9d0c897d3": {
        "q": "Análisis forense «dead-box» o «live»: ¿cuál es la diferencia?",
        "a": "Dead-box: imagen del disco de un equipo apagado; live: captura de la RAM de un sistema en marcha",
        "x": "Empieza en live por los datos volátiles y luego pasa a dead-box.",
        "wrong": [
          "Live: imagen tomada después de apagar",
          "Dead-box: siempre más rápido, y recoge más datos volátiles que el análisis de un sistema en marcha",
          "El análisis live es ilegal"
        ]
      },
      "b4f390ea-b2a8-40f2-a2c9-7d40582a87f6": {
        "q": "Tras una caída, la empresa puede perder como máximo 1 hora de datos, pero debe volver a estar en línea en 4 horas. ¿Qué valor es el RPO?",
        "a": "El límite de 1 hora de pérdida de datos es el RPO; el plazo de 4 horas es el RTO",
        "x": "El RPO fija la frecuencia de las copias; el RTO fija la velocidad de recuperación.",
        "wrong": [
          "El plazo de 4 horas es el RPO; el límite de 1 hora es el RTO, porque mide la velocidad de recuperación",
          "Los dos valores son RPO; el RTO mide algo totalmente distinto",
          "El límite de 1 hora es el MTD; el plazo de 4 horas es el RPO"
        ]
      },
      "205a598c-7e27-49d9-afcb-e2ae18dd1f02": {
        "q": "¿Qué es la regla de copias de seguridad 3-2-1?",
        "a": "3 copias, 2 medios distintos, 1 fuera del sitio o sin conexión",
        "x": "La copia sin conexión o aislada de la red derrota al ransomware.",
        "wrong": [
          "3 administradores, 2 llaves, 1 caja fuerte",
          "3 sitios, 2 proveedores de nube y 1 biblioteca de cintas, todo sincronizado",
          "3 copias de seguridad al día"
        ]
      },
      "42453706-cfa3-4e6b-9f11-8e460da9816e": {
        "q": "¿Por qué hay que probar las copias de seguridad y no solo hacerlas?",
        "a": "Una restauración sin probar falla justo cuando más la necesitas",
        "x": "Los grupos de ransomware atacan primero las copias de seguridad.",
        "wrong": [
          "Las pruebas toman demasiado tiempo",
          "Las copias de seguridad nunca fallan",
          "La mayoría de los auditores prohíbe probar restauraciones en producción"
        ]
      },
      "229111c6-eb33-497d-8c93-75080b440d95": {
        "q": "Continuidad del negocio o recuperación ante desastres: ¿cuál es la diferencia?",
        "a": "La continuidad mantiene la actividad durante la interrupción; la recuperación restaura luego la TI",
        "x": "BC es el plan del negocio; DR es la recuperación técnica.",
        "wrong": [
          "La recuperación mantiene la actividad durante la interrupción; la continuidad restaura luego la TI",
          "La continuidad solo trata de inundaciones",
          "La recuperación ante desastres sustituye a la continuidad"
        ]
      },
      "623e2c90-4e7b-484c-a59d-b1f142b5bb05": {
        "q": "Sitio caliente (hot site) o sitio frío (cold site): ¿cuál es la diferencia?",
        "a": "Caliente: una réplica lista para funcionar; frío: un espacio vacío por equipar",
        "x": "El sitio templado está en medio. Tu RTO decide cuál pagas.",
        "wrong": [
          "Son zonas climáticas para los centros de datos",
          "El sitio caliente funciona en verano y el frío en invierno, según el contrato",
          "El sitio frío toma el control al instante"
        ]
      },
      "f0418a75-2a2e-43b8-b69e-077ad111b0e2": {
        "q": "¿Qué papel tiene la segmentación de la red en la contención?",
        "a": "Los segmentos ya preparados permiten aislar una VLAN sin detener el negocio",
        "x": "La microsegmentación limita por defecto el movimiento lateral.",
        "wrong": [
          "Acelera el tráfico",
          "Detecta automáticamente el malware en cada uno de los segmentos de la red",
          "No tiene ningún papel en la contención"
        ]
      },
      "3df2fd7b-ce03-4bd1-b7f7-ea21fb1ab43b": {
        "q": "¿Por qué cambiar durante la erradicación todas las credenciales que pudieron quedar expuestas?",
        "a": "Los atacantes roban credenciales; una contraseña reutilizada reabre la puerta",
        "x": "Cambia también las cuentas de servicio y las claves de API, no solo las contraseñas.",
        "wrong": [
          "Muestra a la dirección que el equipo está ocupado",
          "Solo lo exige el cumplimiento",
          "Las contraseñas no pueden filtrarse durante un incidente, así que cambiarlas es opcional"
        ]
      },
      "e50974e8-e01d-4d76-ab7b-def1145b382c": {
        "q": "Un directivo quiere «pagar el rescate en silencio». ¿Cuál es la respuesta correcta?",
        "a": "Elevar el asunto a la dirección y al equipo jurídico",
        "x": "Pagar financia el delito y no garantiza recuperar los datos; pagar a grupos sancionados también puede ser ilegal (consulta las guías de la OFAC de EE. UU.). La decisión es de negocio y jurídica, nunca solo del analista.",
        "wrong": [
          "Pagar en silencio y no contárselo a nadie",
          "Borrar las copias de seguridad antes de pagar",
          "Ocultar el incidente al equipo jurídico hasta terminar el pago"
        ]
      },
      "c7c89a0c-4809-4fdd-b63b-9a6c043e5221": {
        "q": "¿Qué se hace en la primera hora de un incidente grave?",
        "a": "Declararlo, reunir al equipo, abrir un canal de comunicación, evaluar el alcance",
        "x": "Evalúa antes de actuar; los arreglos prematuros destruyen pruebas.",
        "wrong": [
          "Reconstruir los servidores afectados",
          "Enviar un correo a todos los clientes",
          "Esperar más alertas antes de declarar nada o de llamar a ninguna otra persona"
        ]
      },
      "29854d1c-ee73-4fc5-b379-f7b77685a605": {
        "q": "¿Por qué llevar un registro de las comunicaciones durante un incidente?",
        "a": "Para saber quién sabía qué y cuándo, en una revisión jurídica",
        "x": "La memoria falla bajo estrés; las autoridades también pueden preguntar.",
        "wrong": [
          "Para formar al personal nuevo",
          "Para alimentar las redes sociales de la empresa sobre el incidente",
          "Para facturar las horas"
        ]
      },
      "892b4344-f841-4336-9b1c-27a04c6dd7e6": {
        "q": "¿Qué es el análisis de causa raíz en la respuesta a incidentes?",
        "a": "Encontrar la falla de fondo que permitió el incidente",
        "x": "Corrige la causa (una VPN sin parche), no solo el síntoma (el ransomware).",
        "wrong": [
          "Averiguar qué persona hizo clic en el enlace",
          "Enumerar los hechos del incidente en el orden en que ocurrieron",
          "Elegir un nuevo producto de seguridad"
        ]
      },
      "c605351c-31d5-4bda-920a-c39a7892c109": {
        "q": "El mismo ataque vuelve a funcionar tres meses después. ¿Qué falló?",
        "a": "Las correcciones posteriores al incidente nunca se hicieron o no se verificaron",
        "x": "Sigue las acciones hasta cerrarlas, con responsables y fechas.",
        "wrong": [
          "Los atacantes tuvieron suerte",
          "Las herramientas de seguridad no pueden frenar un ataque cuya vía de entrada ya se conoce",
          "El ciclo de parches era demasiado lento"
        ]
      },
      "3dace4df-830b-4a65-b42a-824537351e0c": {
        "q": "¿Cuál es la tensión entre «conservar las pruebas» y «reanudar la actividad»?",
        "a": "El análisis forense quiere congelar los sistemas; el negocio los quiere en línea",
        "x": "Resuélvelo de antemano en el plan, con la aprobación de la dirección.",
        "wrong": [
          "No hay ninguna tensión",
          "Siempre hay que reanudar primero la actividad",
          "Siempre hay que congelar los sistemas para el análisis, aunque el negocio pare mucho tiempo"
        ]
      },
      "ce29d613-65da-4fd7-9077-829dab089996": {
        "q": "¿Por qué involucrar pronto al equipo jurídico ante una posible brecha?",
        "a": "El secreto profesional, los avisos y las pruebas tienen consecuencias legales",
        "x": "Un paso en falso puede generar responsabilidad legal.",
        "wrong": [
          "Los abogados eliminan el malware y restauran los sistemas más rápido que el equipo de TI",
          "Es la tradición",
          "Para hacer más lenta la respuesta"
        ]
      },
      "d7a173be-25ce-40e8-b71e-3c96bf80c037": {
        "q": "¿Qué métrica muestra que la respuesta a incidentes mejora con el tiempo?",
        "a": "El tiempo medio de detección y respuesta baja, y las causas repetidas disminuyen",
        "x": "Mide, no adivines.",
        "wrong": [
          "El número de alertas al día, que debe subir a medida que mejora la respuesta",
          "El presupuesto gastado en herramientas",
          "El número de analistas"
        ]
      }
    }
  }
};
