// Traducción al español neutro, registro « tú », de los mazos Cyber
// Cyber (cy-frameworks … cy-malware, luego cy-threat-intel,
// cy-detection-labs y cy-vulns, luego cy-cloud-arch, cy-net-arch,
// cy-secure-proto, cy-risk, cy-governance y
// secplus-soc-scenarios: 15 mazos, 455 tarjetas,
// 1 rompecabezas) — cuarta entrega de contenido de tarjetas
// (2026-12-17), tras los mazos gratuitos, Security+ y CISSP, más
// los tramos del 2026-12-21 (60 y luego 213 tarjetas;
// cy-threat-actors/cy-malware y cy-crypto/cy-concepts ya estaban
// traducidos). Opciones equilibradas en
// longitud: la correcta nunca es la más larga y la más corta es
// al menos el 80 % de la más larga.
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
          "Reconnaissance"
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
          "Initial Access",
          "Reconnaissance"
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
          "Planificar, hacer, verificar, actuar",
          "Identificar, proteger, detectar, responder, recuperar, sin ninguna función nueva agregada",
          "Prevenir, detectar, corregir"
        ]
      },
      "dd377f4c-474d-424e-bb4f-795616d5a063": {
        "q": "¿Qué conecta el modelo Diamond?",
        "a": "El adversario, la capacidad, la infraestructura, la víctima",
        "x": "Se usa en el análisis de inteligencia de amenazas.",
        "wrong": [
          "Las personas, los procesos y la tecnología",
          "El actor de amenaza, la vulnerabilidad, el impacto y la probabilidad",
          "La amenaza, la vulnerabilidad y el impacto"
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
          "Un lenguaje de consulta para buscar en los datos de un SIEM",
          "Un par de fuentes de amenazas de código abierto",
          "Un protocolo para enviar reglas de bloqueo desde un SIEM a los cortafuegos"
        ]
      },
      "8549766d-750e-4530-b04f-663b56330d5e": {
        "q": "¿Qué es un equipo morado (purple team)?",
        "a": "Los equipos rojo y azul trabajando juntos para mejorar la detección",
        "x": "Atacar, observar la detección, ajustar, repetir.",
        "wrong": [
          "Un equipo interno que audita las reglas de detección contra la política escrita",
          "Un equipo rojo externo contratado una vez al año",
          "El equipo de comunicaciones durante una brecha"
        ]
      },
      "590d95c6-336c-4adc-8ca1-230cc868984f": {
        "q": "¿Qué es OSINT?",
        "a": "Inteligencia de fuentes disponibles públicamente",
        "x": "Buscadores, redes sociales, DNS, registros de transparencia de certificados.",
        "wrong": [
          "Inteligencia obtenida de fuentes clasificadas",
          "Inteligencia comprada en mercados de la dark web",
          "Inteligencia de personas internas del objetivo"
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
          "Proteger servicios a los que se llega por dirección IP",
          "Firmar versiones de software"
        ]
      },
      "28a40ccd-e9c6-48db-9cf6-49d6dfb32d57": {
        "q": "¿Cuándo es un certificado SAN mejor que uno comodín?",
        "a": "Varios nombres de dominio distintos en un solo certificado",
        "x": "SAN enumera cada nombre explícitamente; el comodín solo cubre los subdominios de un dominio.",
        "wrong": [
          "Cuando necesitas cubrir todos los subdominios de un solo nombre de dominio",
          "Cuando necesitas cifrar correo electrónico",
          "Cuando necesitas cifrar un disco"
        ]
      },
      "0cb1f08e-645e-482b-b7a0-b8364f590717": {
        "q": "¿Cuál es el riesgo de un certificado autofirmado en producción?",
        "a": "Ningún tercero de confianza lo avala",
        "x": "Está bien para pruebas; producción necesita una cadena de CA de confianza.",
        "wrong": [
          "No puede cifrar el tráfico",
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
          "El hashing usa una clave pública para firmar; el cifrado usa una privada para ocultar",
          "Ambos son reversibles con la clave correcta",
          "El cifrado es unidireccional; el hashing es reversible"
        ]
      },
      "3b6ce132-71ff-40d6-bd7b-da4f6a622000": {
        "q": "¿Cuáles son los pasos para crear una firma digital?",
        "a": "Calcular el hash del mensaje y luego firmar el hash con la clave privada del remitente",
        "x": "Con RSA esto suele describirse como cifrar el hash. La verificación usa la clave pública del remitente, vuelve a calcular el hash del mensaje y compara.",
        "wrong": [
          "Cifrar el mensaje con la clave pública del destinatario y luego calcular el hash del texto cifrado",
          "Calcular el hash del mensaje dos veces con algoritmos distintos",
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
          "Nada, mientras los intermedios sigan siendo válidos"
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
          "La longitud en bits no afecta la fortaleza"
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
          "Copiar una clave a un HSM de respaldo",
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
          "Nunca vencen durante la sesión",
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
          "Las aplicaciones móviles no tienen permitido cifrar datos"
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
          "La autenticación"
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
          "La autenticación"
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
          "Otorgar permisos, probar la identidad, registrar acciones",
          "Probar la identidad, registrar acciones, otorgar permisos",
          "Registrar acciones, probar la identidad, otorgar permisos"
        ]
      },
      "28930d6f-50d0-426e-8afe-14fa575424a4": {
        "q": "¿Qué permite la parte de registro de AAA?",
        "a": "Pistas de auditoría, facturación y reconstrucción forense",
        "x": "Sin registro no puedes probar quién hizo qué.",
        "wrong": [
          "Inicios de sesión más rápidos, porque las sesiones pueden guardarse en caché y reproducirse de forma segura",
          "Una aplicación más estricta de contraseñas",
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
          "Confiar en los equipos de la LAN; verificar los remotos",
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
          "Fusionar subredes para simplificar la política"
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
          "Los ataques de red remotos",
          "La infección por malware",
          "El seguimiento pegado de alguien que entra tras el personal a la oficina"
        ]
      },
      "4e3744e9-aba9-4556-b0eb-ca1663a170d5": {
        "q": "¿Dónde deben ir primero las cámaras de videovigilancia?",
        "a": "En entradas, salidas, salas de servidores y otros puntos de paso obligado",
        "x": "Cubrir las zonas de alto valor supera cubrir uniformemente los pasillos.",
        "wrong": [
          "Solo en los estacionamientos",
          "En cada pasillo y escalera, espaciadas uniformemente por todo el edificio",
          "En salas de descanso y cocinas"
        ]
      },
      "767b6680-5823-443e-a8ab-dc6eaa30feda": {
        "q": "Los registros de visitantes y las políticas de acompañamiento imponen ¿qué?",
        "a": "La rendición de cuentas de los no empleados dentro de zonas seguras",
        "x": "Saber quién estuvo dónde y cuándo, y nunca dejar visitantes sin acompañamiento cerca de zonas sensibles.",
        "wrong": [
          "Un registro de visitantes más rápido",
          "El acceso al Wi-Fi de invitados",
          "Los límites de ocupación del edificio fijados por las normas contra incendios"
        ]
      },
      "0313a8e5-26ba-4714-9db6-d0b4878f66c7": {
        "q": "Huella dactilar, iris, rostro, voz: ¿qué son?",
        "a": "Factores de autenticación biométricos (algo que eres)",
        "x": "Autentican la identidad; no reemplazan la autorización.",
        "wrong": [
          "Factores de conocimiento (algo que sabes)",
          "Factores de posesión (algo que tienes), guardados en el equipo",
          "Factores de ubicación (un lugar donde estás)"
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
          "El punto donde FAR es más bajo",
          "La tasa a la que falla la inscripción",
          "El promedio de FAR y FRR"
        ]
      },
      "756e94fa-9f4b-4de8-a461-121a3897e41e": {
        "q": "¿Por qué no puedes revocar una huella dactilar comprometida?",
        "a": "La biometría es permanente: no puedes emitir una huella dactilar nueva",
        "x": "Usa la biometría por comodidad y combínala con un factor revocable para alta seguridad.",
        "wrong": [
          "Sí puedes: se emite una plantilla de huella nueva, igual que una contraseña nueva",
          "Las huellas dactilares cambian cada pocos años",
          "Puedes revocarla volviendo a inscribir el mismo dedo"
        ]
      },
      "b4351fec-2e29-4619-9d93-fc894a565d74": {
        "q": "Tarjeta inteligente o token de hardware: ¿qué prueban?",
        "a": "La posesión: algo que tienes",
        "x": "Combínalos con un PIN (conocimiento) para un verdadero multifactor.",
        "wrong": [
          "El conocimiento: algo que sabes",
          "La inherencia: algo que eres",
          "La ubicación: un lugar donde estás"
        ]
      },
      "139970a6-8180-4c57-aa9b-e2ce7e83a722": {
        "q": "¿Qué es la defensa en profundidad?",
        "a": "Controles en capas, de modo que una sola falla no significa una brecha",
        "x": "Si el phishing vence la capacitación, MFA y EDR aún se interponen.",
        "wrong": [
          "Un solo cortafuegos perimetral fuerte",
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
          "Un solo administrador de confianza para todos los sistemas",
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
          "Para cubrir las vacaciones del personal",
          "Para reducir los costos de capacitación",
          "Para mantener motivados a los empleados dándoles trabajo variado"
        ]
      },
      "90a0aab3-c77e-4748-8f7d-8f3950c85297": {
        "q": "¿Por qué exigir vacaciones obligatorias?",
        "a": "Un fraude que necesita encubrimiento constante se desmorona cuando la persona está ausente",
        "x": "Un control antifraude clásico en roles financieros.",
        "wrong": [
          "Para evitar que el personal acumule saldos grandes de vacaciones que la empresa debe pagar",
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
          "Un control detectivo que registra las sesiones inactivas",
          "Un control físico aplicado por el personal de instalaciones",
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
          "Hacer ingeniería inversa de muestras de malware",
          "Liderar cacerías de amenazas e incidentes mayores"
        ]
      },
      "8a7071b3-ce78-422f-9325-268aa92640b8": {
        "q": "El Event ID 4625 de Windows significa…",
        "a": "Un inicio de sesión fallido",
        "x": "4624 = inicio de sesión exitoso; 4672 = privilegios especiales asignados.",
        "wrong": [
          "Un inicio de sesión exitoso",
          "Se instaló un nuevo servicio",
          "Una cuenta fue bloqueada"
        ]
      },
      "4f64c37b-a6c0-4d14-9ac8-e9ead5f6a7c1": {
        "q": "El Event ID 4624 de Windows significa…",
        "a": "Un inicio de sesión exitoso",
        "x": "El tipo de inicio de sesión 10 es RemoteInteractive (RDP).",
        "wrong": [
          "Un inicio de sesión fallido",
          "Una cuenta fue bloqueada",
          "Se creó una cuenta de usuario"
        ]
      },
      "bd80d88d-6c30-4acc-a908-02cee6dae6fa": {
        "q": "El Event ID 1102 de Windows significa…",
        "a": "El registro de auditoría de seguridad fue borrado",
        "x": "Un indicador fuerte de anti-forense.",
        "wrong": [
          "Un usuario cerró sesión",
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
        "a": "Received",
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
          "Escanean los adjuntos en busca de malware conocido"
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
          "Una copia de datos de producción para pruebas",
          "Un sistema señuelo que atrae atacantes"
        ]
      },
      "9d9d7c50-7cf0-4e53-a244-88a260a1a2e8": {
        "q": "¿Qué te dice una búsqueda por hash de archivo (p. ej. VirusTotal)?",
        "a": "Si ese archivo exacto es conocido como malicioso",
        "x": "Un solo byte cambiado cambia el hash, así que su ausencia prueba poco.",
        "wrong": [
          "Quién escribió el archivo y cuándo se compiló",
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
          "Cambiar la contraseña de cada cuenta del servidor",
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
          "Cortafuegos de host para cada sistema operativo",
          "Clientes VPN integrados en cada sistema operativo",
          "Escáneres de malware integrados en Windows, macOS y Linux"
        ]
      },
      "ec892784-1891-4c09-a06c-c3c0d3bfc8e5": {
        "q": "EDR frente a antivirus tradicional: ¿cuál es la diferencia clave?",
        "a": "El EDR registra el comportamiento y permite responder; el antivirus sobre todo coincide con firmas",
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
        "a": "Imagen de línea base que se restaura al reiniciar o protegida contra escritura",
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
          "Una herramienta que bloquea malware en los endpoints",
          "Un sistema que cifra las copias de seguridad"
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
          "Una política de nombres de zonas del cortafuegos",
          "Un calendario de retención que dice cuánto se guarda cada tipo de documento"
        ]
      },
      "0a944bab-7d78-4504-bef7-59193e3432ed": {
        "q": "Un disco dado de baja contenía PII de clientes. ¿Cómo debe desecharse?",
        "a": "Sanitizado (purgado o destruido) según NIST SP 800-88",
        "x": "Clear, Purge o Destroy según el medio y su sensibilidad; borrar o un formateo rápido no basta para PII.",
        "wrong": [
          "Formateado rápido una vez y luego revendido",
          "Borrado archivo por archivo y luego donado",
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
          "Hace que los escaneos vayan más rápido por Wi-Fi"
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
          "El DLP de red es más rápido, así que el de endpoint es innecesario",
          "Entran en conflicto y no pueden funcionar juntos"
        ]
      },
      "057a141a-f27a-4c87-a601-7f269b61f28d": {
        "q": "Un ingeniero envía por correo 500 SSN a una dirección personal. ¿Qué control debería detectarlo?",
        "a": "DLP con patrones de PII en el correo saliente",
        "x": "Ajusta los patrones para no bloquear el trabajo legítimo.",
        "wrong": [
          "El antivirus del servidor de correo",
          "El sistema de archivo de correo",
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
          "Las URL no pueden filtrarse sobre HTTPS",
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
          "El lunes por la mañana, cuando TI regrese",
          "Después de 30 días, cuando la entrega y la transferencia de conocimiento estén completas",
          "Nunca; déjalo abierto para análisis forense"
        ]
      },
      "71cbcecb-74ec-475d-bb68-8fefa795e21f": {
        "q": "Ordena por resistencia al phishing: códigos SMS, app de autenticación, llave de hardware",
        "a": "Llave de hardware > app de autenticación > SMS",
        "x": "El SMS cae ante el intercambio de SIM; el push solo sufre fatiga MFA.",
        "wrong": [
          "SMS > app de autenticación > llave de hardware",
          "Los tres resisten igual al phishing",
          "App de autenticación > llave de hardware > SMS"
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
          "Para cancelar licencias de software sin uso",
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
        "a": "Los APT tienen recursos, paciencia y objetivos definidos; los actores oportunistas disparan a lo amplio",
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
          "Ganancia financiera rápida",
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
          "Insiders administrador, usuario e invitado",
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
          "Un miembro junior del equipo de seguridad",
          "Un atacante que escribe exploits originales para nuevas vulnerabilidades"
        ]
      },
      "f1fa61fb-4495-42cb-a67e-47d8a2cf8c7f": {
        "q": "¿Qué es el espionaje corporativo en términos cibernéticos?",
        "a": "Robar secretos comerciales para ventaja empresarial",
        "x": "Tanto insiders como APT hacen este trabajo.",
        "wrong": [
          "Robar equipo físico de oficina",
          "Reunir evidencia para una demanda",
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
          "Un insider malicioso en el equipo de limpieza",
          "Un ataque al Wi-Fi de un hotel desde el vestíbulo"
        ]
      },
      "da585db0-a1fd-4d25-8283-e97ab0056148": {
        "q": "¿Qué es un ataque a la cadena de suministro?",
        "a": "Comprometer a un proveedor o canal de actualización para llegar a sus clientes",
        "x": "SolarWinds: una actualización envenenada, miles de víctimas.",
        "wrong": [
          "Robo de envíos de hardware en tránsito",
          "Un DDoS contra el sitio web de un proveedor",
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
          "Los tres son masivos; solo cambia el señuelo"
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
          "Phishing por correo electrónico",
          "Phishing por redes sociales",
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
          "Probar software antes de su lanzamiento",
          "Abrir tickets para solicitudes de acceso"
        ]
      },
      "d3a7b719-1f84-498b-82ef-57e33aa4c927": {
        "q": "¿Qué es el baiting?",
        "a": "Atraer a las víctimas con algo tentador",
        "x": "La USB abandonada en el estacionamiento es el clásico.",
        "wrong": [
          "Inundar un buzón con spam",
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
          "Buscar en documentos desechados"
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
          "Un DDoS coordinado contra sitios de noticias",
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
          "Un bloqueador de ventanas emergentes para navegadores",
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
          "Escanear una red en busca de puertos abiertos",
          "Recuperar archivos borrados de un disco"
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
          "Intercambiar datos robados por criptomoneda",
          "Un contrato que obliga a un proveedor a compartir datos con un cliente",
          "Intercambiar cintas de copia de seguridad con otra empresa"
        ]
      },
      "8c7ef068-a140-451a-ae9f-76b6a3484298": {
        "q": "Finanzas recibe una factura de proveedor con nuevos datos bancarios. ¿Cuál es la jugada?",
        "a": "Verificar el cambio mediante un número de teléfono conocido y confiable",
        "x": "La suplantación de proveedores es una variante principal del BEC.",
        "wrong": [
          "Pagarla rápido para mantener contento al proveedor",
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
          "Un cambiador de voz usado en llamadas de broma"
        ]
      },
      "2d3665f2-ee3e-4e75-85dc-fc6948f6188e": {
        "q": "¿Qué es la elicitación?",
        "a": "Sacar información mediante conversación casual",
        "x": "Los atacantes hábiles nunca piden secretos directamente.",
        "wrong": [
          "Un proceso legal formal para obtener registros de una empresa",
          "Una orden judicial que exige información",
          "Borrar datos para cubrir huellas"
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
          "Dejar dos notas de rescate en cada carpeta",
          "Exigir dos pagos por un descifrador"
        ]
      },
      "d350f196-9603-40b3-9939-34ae716d4501": {
        "q": "¿Qué es un troyano?",
        "a": "Malware disfrazado de software legítimo",
        "x": "Nombrado por el caballo de Troya: el usuario lo instala voluntariamente.",
        "wrong": [
          "Un gusano que se propaga por redes sin ayuda",
          "Un virus que se adjunta a ejecutables",
          "Un rootkit que se esconde dentro del núcleo"
        ]
      },
      "372d4648-6671-4301-9e22-a881038680f6": {
        "q": "¿Qué es un RAT?",
        "a": "Remote Access Trojan: da control remoto total de la máquina",
        "x": "Le entrega al atacante un teclado dentro de tu red.",
        "wrong": [
          "Remote Administration Tool: un producto legítimo de soporte para ayudar a usuarios",
          "Un gusano que se propaga por exploit remoto",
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
          "Los virus siempre se propagan más rápido que los gusanos"
        ]
      },
      "0ad4d464-3c70-405a-bfba-258c44b103ba": {
        "q": "¿Qué es el malware sin archivos (fileless)?",
        "a": "Se ejecuta en memoria mediante herramientas legítimas, sin binario en disco",
        "x": "PowerShell más WMI más registro: difícil para el antivirus, visible para EDR y Sysmon.",
        "wrong": [
          "Malware que borra su propio instalador pero deja un binario en disco para persistencia",
          "Malware que se guarda cifrado en disco",
          "Una fuga de memoria que colapsa un sistema lentamente"
        ]
      },
      "3b6a9cca-5666-4fac-a442-29577d7bf7a5": {
        "q": "¿Qué es un rootkit?",
        "a": "Malware que se esconde subvirtiendo el propio sistema operativo",
        "x": "Los rootkits en modo núcleo vencen la mayoría de la detección; reconstruye desde medios conocidos como buenos.",
        "wrong": [
          "Un archivo oculto en la carpeta de perfil de un usuario que lanza malware al iniciar sesión",
          "Un parche oficial del núcleo del proveedor",
          "Una cuenta de administrador oculta"
        ]
      },
      "3bf9996d-df19-4206-b8db-efff57c9aea9": {
        "q": "¿Qué es un bootkit?",
        "a": "Un rootkit que infecta el proceso de arranque, antes de que cargue el SO",
        "x": "Sobrevive a reinstalaciones del SO; Secure Boot lo mitiga.",
        "wrong": [
          "Un programa en la carpeta de Inicio que se ejecuta cada vez que un usuario inicia sesión",
          "Una actualización firmada del cargador de arranque del proveedor",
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
          "Una macro que repite texto tecleado"
        ]
      },
      "68cc8a90-5cd1-4756-94c9-fb4f46924648": {
        "q": "¿Qué es el spyware?",
        "a": "Monitorea la actividad en secreto y exfiltra datos",
        "x": "A menudo viene incluido con software «gratuito».",
        "wrong": [
          "Un grabador de pantalla instalado abiertamente para capacitación del personal",
          "Una extensión del navegador que bloquea anuncios",
          "Una aplicación de ejercicio que sigue la ubicación"
        ]
      },
      "5e469ce9-5911-43f0-b369-939bebd461fa": {
        "q": "¿Qué es una bomba lógica?",
        "a": "Código malicioso que se activa por una condición o fecha",
        "x": "La venganza del administrador descontento: se activa cuando borran su cuenta.",
        "wrong": [
          "Una tarea programada que ejecuta mantenimiento a medianoche cada noche",
          "Un trabajo de copia de seguridad programado",
          "Un script de prueba dejado en producción"
        ]
      },
      "a8c22dfd-4e8b-47a3-97b6-dac59e28954e": {
        "q": "¿Qué es una puerta trasera (backdoor)?",
        "a": "Un método de acceso oculto que evita la autenticación normal",
        "x": "Plantada por atacantes, o dejada por proveedores.",
        "wrong": [
          "Un puerto de cortafuegos abierto deliberadamente para administración remota de TI",
          "Una entrada de repuesto guardada para recuperación ante desastres",
          "La VPN de soporte de un proveedor que requiere MFA"
        ]
      },
      "51d9087c-7c40-4905-bcb7-f365d6f89e25": {
        "q": "¿Qué es un dropper?",
        "a": "Malware cuyo único trabajo es instalar la carga útil real",
        "x": "Pequeño y evasivo; la carga útil llega después.",
        "wrong": [
          "Un asistente legítimo de instalación que guía a los usuarios en la configuración",
          "Un enlace de descarga del navegador",
          "Un gestor de archivos que organiza descargas"
        ]
      },
      "834c54f5-9b24-4715-9db4-ad82fca648d5": {
        "q": "¿Downloader frente a dropper?",
        "a": "Un downloader trae la carga útil de forma remota; un dropper la lleva incrustada",
        "x": "Ambos son malware de primera etapa.",
        "wrong": [
          "Un dropper trae la carga útil de forma remota; un downloader la lleva incrustada",
          "Los downloaders son inofensivos; solo los droppers son malware",
          "Los droppers siempre necesitan acceso a internet para funcionar"
        ]
      },
      "5de71d64-b4cd-49e5-8e53-965cf1fae32d": {
        "q": "¿Qué es una botnet?",
        "a": "Una red de máquinas comprometidas controladas como una sola",
        "x": "Se alquila para DDoS, spam y minería de criptomonedas.",
        "wrong": [
          "Un clúster de cortafuegos que comparten una política y conmutan juntos",
          "Un conjunto de servidores detrás de un balanceador de carga",
          "Una red de intercambio de archivos entre pares"
        ]
      },
      "e890529d-8f3c-4da3-be38-a91c651e1eda": {
        "q": "¿Qué es el cryptojacking?",
        "a": "Robar capacidad de cómputo para minar criptomoneda",
        "x": "Busca picos de CPU inexplicables, sobre todo en navegadores y en la nube.",
        "wrong": [
          "Un grupo de minería compartido que reparte justamente las recompensas de bloque entre miembros",
          "Secuestrar las claves privadas de una billetera de criptomoneda",
          "Alquilar máquinas infectadas por hora"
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
        "a": "El scareware finge una infección; el ransomware sí cifra",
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
          "Software con licencia que prueba defensas contra ransomware por una tarifa mensual",
          "Un servicio de copia de seguridad en la nube que protege contra ransomware",
          "Un programa gubernamental que descifra archivos gratis"
        ]
      },
      "f0463a1c-05b0-44ab-baeb-33cbdf554391": {
        "q": "¿Qué es el process hollowing?",
        "a": "Reemplazar la memoria de un proceso legítimo con código malicioso",
        "x": "svchost.exe ejecutando ransomware: el EDR detecta la anomalía.",
        "wrong": [
          "Vaciar la papelera de reciclaje para destruir evidencia",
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
          "Una actualización de firmas para antivirus",
          "Una herramienta para respaldar binarios"
        ]
      },
      "cabeca1d-fa68-4550-8b1b-971b0561917d": {
        "q": "¿Malware polimórfico frente a metamórfico?",
        "a": "El polimórfico vuelve a cifrar cada copia; el metamórfico reescribe su propio código",
        "x": "Ambos vencen la detección basada en hash.",
        "wrong": [
          "El metamórfico vuelve a cifrar cada copia; el polimórfico reescribe su propio código",
          "Ambos son gusanos que se propagan solos",
          "Ninguno cambia; solo difieren en la carga útil"
        ]
      },
      "6c2fe1c3-8384-4d28-a625-2d6c8e518f2a": {
        "q": "¿Qué es la esteganografía en el malware?",
        "a": "Ocultar cargas útiles dentro de imágenes u otros archivos inocentes",
        "x": "Un meme.png que suelta un RAT.",
        "wrong": [
          "Un archivo zip protegido con contraseña que contiene los archivos de la carga útil",
          "Una marca de agua visible en una imagen",
          "Una carpeta oculta cuyo nombre empieza con un punto"
        ]
      },
      "b074eb83-e7cc-47c2-b5c4-444ad91b1142": {
        "q": "¿Por qué el malware de macros sigue siendo un vector inicial principal?",
        "a": "Las macros maliciosas de Office llegan como adjuntos que parecen confiables",
        "x": "Deshabilita las macros por defecto; capacita a los usuarios sobre la trampa de habilitar contenido.",
        "wrong": [
          "Las macros están firmadas por Microsoft, así que usuarios y antivirus confían en ellas",
          "Office ya no se usa ampliamente",
          "El antivirus nunca escanea documentos de Office"
        ]
      },
      "6a3b5a8d-5f77-4ae9-96dc-1afb9b1d31ef": {
        "q": "¿Qué es el malvertising?",
        "a": "Anuncios maliciosos servidos por redes publicitarias legítimas",
        "x": "Incluso sitios reputados pueden servirlos, de ahí los bloqueadores de anuncios empresariales.",
        "wrong": [
          "Una ventana emergente que vende un producto falso directamente al visitante",
          "Correo spam que anuncia productos falsos",
          "Anuncios de televisión de antivirus falsos"
        ]
      },
      "68078e62-c180-47fd-bb8c-fc85ee907826": {
        "q": "¿Cuál es el principal vector de malware en celulares?",
        "a": "Aplicaciones troyanizadas y enlaces de smishing",
        "x": "Quédate con las tiendas oficiales y revisa los permisos de las aplicaciones.",
        "wrong": [
          "Solicitudes de emparejamiento Bluetooth de equipos cercanos",
          "Terminales de pago NFC",
          "Llamadas de voz de números desconocidos"
        ]
      },
      "0462d81d-1c7e-4c1f-9b24-b9cc023ef1d8": {
        "q": "¿Qué es el malware de firmware/UEFI?",
        "a": "Infecta por debajo del SO y sobrevive a borrados de disco",
        "x": "El arranque medido y las actualizaciones de firmware lo mitigan.",
        "wrong": [
          "Una actualización de BIOS del proveedor que corrige un error de la placa base",
          "Malware común guardado en la carpeta de Windows",
          "Un controlador de hardware defectuoso"
        ]
      },
      "f85cf99e-b306-43bb-8f18-92ac7d66d2a3": {
        "q": "Adware: ¿molestia o amenaza?",
        "a": "Ambas: anuncios agresivos, y a menudo spyware incluido",
        "x": "Trata el adware inesperado como indicador de compromiso.",
        "wrong": [
          "Solo una molestia, nunca un problema de seguridad",
          "Siempre inofensivo una vez que el usuario cierra los anuncios",
          "Un error del navegador, nunca software instalado"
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
          "Fuentes internas frente a fuentes externas de inteligencia bruta",
          "Son exactamente lo mismo para los equipos de defensa aquí mismo"
        ],
        "x": "La inteligencia operacional cubre campañas específicas."
      },
      "cc73fe96-bf1b-429a-992d-3a183ceedcc2": {
        "a": "Dirección, recopilación, procesamiento, análisis, difusión, retroalimentación",
        "q": "¿Qué es el ciclo de vida de la inteligencia?",
        "wrong": [
          "Planificar, atacar, reportar y repetir el ciclo cada trimestre en la práctica en el día a día",
          "Detectar, contener, recuperar los sistemas tras un incidente en el día a día",
          "Escanear, parchear, verificar vulnerabilidades de los sistemas en este contexto"
        ],
        "x": "Empieza por los requisitos, no por los feeds."
      },
      "6e59a3ef-2482-46e5-9b14-00a5bcd1ebbb": {
        "a": "Una hipótesis de caza es una afirmación comprobable sobre el comportamiento atacante en tu entorno: sin verificar en registros, nada que probar",
        "q": "¿Por qué una hipótesis de caza debe ser comprobable contra la telemetría, en lugar de una sospecha vaga?",
        "wrong": [
          "Porque una hipótesis es una firma de detección del proveedor: su regla ya dice qué buscar, probarla solo confirma la regla del proveedor en la práctica",
          "Porque una hipótesis debe nombrar una sola vulnerabilidad de un equipo en el día a día en este contexto para los equipos sobre el terreno",
          "Porque una hipótesis es una alerta que ya se disparó antes aquí en este contexto para los equipos sobre el terreno en un entorno real"
        ],
        "x": "P. ej. «Los atacantes usan tareas programadas para persistencia en servidores»."
      },
      "e6b5cc6b-45f4-4673-9ea5-c32f7c3bd489": {
        "a": "Listar vulnerabilidades conocidas explotadas en el mundo real",
        "q": "¿Para qué sirve el catálogo KEV de CISA?",
        "wrong": [
          "Listar cada CVE publicado con su puntuación CVSS y aviso aquí",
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
          "Bloquea cada ataque antes de los sistemas reales de producción",
          "Bloquea cada ataque antes de los sistemas de producción reales",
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
          "connflood usa solo datagramas UDP sin conexión establecida en el día a día",
          "El tráfico volumétrico nunca completa un handshake completo en este contexto"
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
          "Una consulta DNS al dominio de la tarea programada creada aquí",
          "Una regla de permiso de cortafuegos para el tráfico saliente"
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
          "Una falla conocida esperando su parche programado aquí mismo en el día a día",
          "Una falla con código de exploit público disponible en línea en este contexto"
        ],
        "x": "Aún no existe parche: mitiga con aislamiento y monitoreo."
      },
      "a4d944fa-f25d-4d39-99e5-0661795776f8": {
        "a": "Reportar una falla en privado y dar al proveedor tiempo de corregir",
        "q": "¿Qué es la divulgación responsable?",
        "wrong": [
          "Vender el exploit a un intermediario que promete pasarlo al proveedor",
          "Guardar silencio completo sobre la falla descubierta por azar",
          "Publicar la falla el mismo día de su descubrimiento público"
        ],
        "x": "Frente a divulgación completa: publicar de inmediato."
      },
      "009f8312-947a-4c7f-b1e5-e91263f76ca6": {
        "a": "Escribir más allá de los límites de un búfer para corromper memoria o secuestrar la ejecución",
        "q": "¿Qué es un desbordamiento de búfer?",
        "wrong": [
          "Un disco que se llena hasta que el programa ya no puede escribir sus archivos temporales en la práctica",
          "Demasiadas conexiones simultáneas a un servidor web expuesto en el día a día en este contexto",
          "Una función recursiva agotando la pila de llamadas del programa en este contexto para los equipos"
        ],
        "x": "Mitigado por lenguajes seguros, ASLR, DEP/NX y canarios de pila."
      },
      "c7785ef2-439b-47ba-891e-2e221748760f": {
        "a": "Aleatoriza la disposición de memoria para que los exploits no encuentren sus objetivos",
        "q": "¿Qué es ASLR?",
        "wrong": [
          "Un valor secreto colocado en la pila que detecta sobrescrituras antes de que una función retorne",
          "Borrar la memoria al apagar para que nada se filtre del sistema en el día a día",
          "Un límite de cuánta memoria puede usar un proceso aquí mismo en este contexto"
        ],
        "x": "Address Space Layout Randomization; evadido mediante fugas de información."
      },
      "2cd9854a-2990-4107-ae00-3ed01113b3b4": {
        "a": "Explotar la brecha entre una comprobación de seguridad y su uso",
        "q": "¿Qué es una condición de carrera (TOCTOU)?",
        "wrong": [
          "Dos paquetes de red llegando desordenados y corrompiendo una sesión",
          "Una CPU demasiado lenta para terminar una tarea a tiempo aquí",
          "Dos usuarios editando el mismo documento al mismo tiempo aquí"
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
          "Inyección SQL transportada dentro de parámetros cifrados aquí",
          "Una consulta programada para ejecutarse después de medianoche"
        ],
        "x": "Más lenta que la SQLi clásica pero igual de peligrosa."
      },
      "e12a5037-bc44-4379-b661-2ccea5508d75": {
        "a": "Inyectar scripts que se ejecutan en los navegadores de las víctimas",
        "q": "¿Qué es el cross-site scripting (XSS)?",
        "wrong": [
          "Un complemento del navegador que inyecta anuncios en cada página visitada",
          "Una falla del lado del servidor que ejecuta comandos del SO",
          "Una falla que forja solicitudes desde una víctima con sesión"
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
          "Plantar un token de sesión forjado en el navegador víctima en el día a día",
          "Hacer phishing de la contraseña del usuario con un formulario falso"
        ],
        "x": "Los tokens anti-CSRF y las cookies SameSite lo mitigan."
      },
      "b623e7d1-1dd2-4139-9416-177fc4dcbe40": {
        "a": "Analizadores XML que resuelven entidades externas para leer archivos o disparar SSRF",
        "q": "¿Qué es XXE?",
        "wrong": [
          "Un esquema XML que define qué etiquetas puede contener un documento en la práctica en el día a día",
          "Esconder código malicioso en comentarios XML del archivo aquí en el día a día en este contexto",
          "Un sitemap XML que lista cada página del sitio web en cuestión en este contexto"
        ],
        "x": "Desactiva la resolución de entidades externas; prefiere JSON."
      },
      "bbbbdf7c-518f-4a3e-b0d4-b978908c3148": {
        "a": "Capturar datos válidos — como un token de autenticación — y reenviarlos",
        "q": "¿Qué es un ataque de repetición?",
        "wrong": [
          "Restaurar una copia antigua sobre los datos actuales, perdiendo los cambios",
          "Reenviar un correo de restablecimiento de contraseña aquí mismo",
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
          "Un número demasiado grande para mostrarse en la pantalla aquí"
        ],
        "x": "Una primitiva clásica de corrupción de memoria."
      },
      "47d212ae-faf4-44c8-8381-6a68e0b862d8": {
        "a": "Usar memoria después de liberarla, dejando que atacantes la controlen",
        "q": "¿Qué es use-after-free?",
        "wrong": [
          "Un programa que nunca devuelve memoria innecesaria, usando lentamente toda la RAM",
          "Un bloque liberado devuelto al pool de memoria del sistema operativo",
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
          "Inyectar SQL mediante un objeto JavaScript de la aplicación web en el día a día",
          "Una fuga de memoria en un motor JavaScript del navegador aquí en este contexto"
        ],
        "x": "Congela prototipos y valida claves de fusión."
      },
      "e44614ac-3a6b-41b1-96db-9cff60e5b26a": {
        "a": "Una app que redirige a una URL del atacante mediante un parámetro",
        "q": "¿Qué es una redirección abierta?",
        "wrong": [
          "Un acortador de URL que convierte enlaces largos en diminutos",
          "Devolver a los usuarios a la página de donde vinieron tras iniciar sesión",
          "Una redirección de HTTP a HTTPS por seguridad del sitio aquí"
        ],
        "x": "Combustible de phishing: lista de destinos de redirección permitidos."
      },
      "dab723d0-37fc-4b5b-9911-288febdb5a4d": {
        "a": "Una capa transparente que engaña clics hacia acciones ocultas para los equipos",
        "q": "¿Qué es clickjacking?",
        "wrong": [
          "Una ventana emergente que se abre sobre la página cuando el usuario hace clic en cualquier parte",
          "Un botón que la página mantiene invisible hasta pasar el ratón en el día a día",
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
          "Suplantar una dirección MAC para evadir seguridad de puerto en el día a día",
          "Inundar la tabla MAC de un conmutador de la red local aquí en este contexto"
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
          "Cifrar la salida antes de enviarla al navegador del cliente"
        ],
        "x": "La corrección XSS: codifica para HTML, JS o URL según corresponda."
      },
      "9fca8864-ff15-423a-92ef-de1aa1fe6964": {
        "a": "Separar el código SQL de los datos para que la entrada nunca se vuelva código",
        "q": "¿Qué son las consultas parametrizadas?",
        "wrong": [
          "Almacenar resultados en caché para que la base nunca sea tocada por la entrada",
          "Escapar comillas en la entrada del usuario del formulario aquí en el día a día",
          "Un procedimiento almacenado construido con cadenas concatenadas"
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
          "Añadir más sensores de monitoreo en la red interna aquí mismo",
          "Añadir más software de seguridad en los equipos de la flota"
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
          "Parchear una vez al año con un horario fijo y rígido aquí mismo en el día a día",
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
          "Restaurar desde una copia anterior a la falla descubierta aquí"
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
          "SaaS: alojas el software en tus propios servidores",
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
          "Devolver las cargas desde la nube",
          "Retirar servidores en vez de migrarlos"
        ]
      },
      "14a3a859-5c09-4d22-b532-9385301a5fd1": {
        "q": "Nube frente a local: ¿la compensación de seguridad?",
        "a": "La nube aporta escala y controles gestionados, pero destino compartido y riesgo de configuración",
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
          "El tipo 2 siempre supera al tipo 1",
          "Los hipervisores tipo 2 solo ejecutan contenedores"
        ]
      },
      "4a7ac221-f385-487e-894a-071218d28b95": {
        "q": "¿Qué es la proliferación de VM?",
        "a": "VM sin seguimiento que se acumulan sin propietarios ni parches",
        "x": "Las VM desconocidas son VM sin parchear.",
        "wrong": [
          "VM que crecen hasta consumir todo el disco y la memoria del anfitrión",
          "VM ajustadas para máximo rendimiento",
          "Tomar demasiadas instantáneas de una VM"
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
          "Las VM comparten un kernel entre invitados"
        ]
      },
      "277c3982-5232-44e1-a8a2-810445656f6b": {
        "q": "¿Por qué importan las imágenes de contenedor infladas?",
        "a": "Entregan CVE conocidos en paquetes sin usar",
        "x": "Usa imágenes mínimas o distroless y analiza en CI.",
        "wrong": [
          "Fallan al construirse en el despliegue",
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
          "No hay ninguna razón de seguridad",
          "Los contenedores no root arrancan más rápido"
        ]
      },
      "ffd4f2b5-47b7-4737-8761-f9d4bcf1ce7c": {
        "q": "¿Para qué sirve el RBAC de Kubernetes?",
        "a": "Acceso de privilegio mínimo a los recursos del clúster",
        "x": "Nada de cluster-admin para bots de CI.",
        "wrong": [
          "Limitar cuántos pods puede ejecutar cada nodo para que un inquilino no deje sin recursos a otros",
          "Cifrar el tráfico entre pods",
          "Acelerar los despliegues"
        ]
      },
      "2aab81b4-0237-458f-a1fd-ec81fd18d6e9": {
        "q": "¿Qué es una malla de servicios?",
        "a": "mTLS y política entre microservicios, p. ej. Istio o Linkerd",
        "x": "Cifra el tráfico este-oeste por defecto.",
        "wrong": [
          "Una cola de mensajes que almacena trabajos entre servicios",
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
          "Una AZ es una subred en una región"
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
          "La imagen predeterminada del mercado del proveedor",
          "Una copia de seguridad de los datos de producción"
        ]
      },
      "fb7fe9f8-0cdc-4ed8-a9c9-cd93b7d539ac": {
        "q": "¿Qué es la infraestructura inmutable?",
        "a": "Nunca parchear sistemas en marcha: reemplazarlos con imágenes nuevas",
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
          "Puertos abiertos solo en servidores en marcha"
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
          "Confiar en todo dentro de la red",
          "Un cortafuegos de nueva generación",
          "Un perímetro más fuerte"
        ]
      },
      "639b7c32-269e-4e77-bdf7-2dbc0efe4128": {
        "q": "¿Confianza cero frente a VPN tradicional?",
        "a": "La VPN confía en la red; la confianza cero verifica cada solicitud",
        "x": "ZTNA reemplaza el acceso VPN plano.",
        "wrong": [
          "Una VPN verifica cada solicitud; la confianza cero confía en la red",
          "Una VPN ya es confianza cero",
          "La confianza cero necesita una VPN para cada solicitud"
        ]
      },
      "623250b1-a4f7-4c18-b075-f167a45d104b": {
        "q": "¿Qué es la microsegmentación en la nube?",
        "a": "Políticas de red por carga de trabajo que limitan el movimiento lateral",
        "x": "Un nivel web comprometido no puede alcanzar el nivel de base de datos.",
        "wrong": [
          "Dividir la VPC en unas pocas subredes grandes para web, app y base de datos",
          "Ejecutar cargas en instancias muy pequeñas",
          "Ejecutar un proceso por VM"
        ]
      },
      "fe267f7c-05a0-44ff-8130-4e0d0daeba0b": {
        "q": "¿Por qué limitar los roles IAM por función en serverless?",
        "a": "Una función comprometida sostiene entonces permisos mínimos",
        "x": "Control del radio de impacto para código efímero.",
        "wrong": [
          "Hace que las funciones se ejecuten más rápido",
          "Baja la factura de la nube",
          "Hace cada función imposible de comprometer en primer lugar"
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
        "a": "Una red intermedia entre Internet no confiable y la LAN interna",
        "x": "Protegida por cortafuegos en ambos lados.",
        "wrong": [
          "Un túnel cifrado que deja al personal remoto alcanzar la LAN",
          "Una red Wi-Fi de invitados para visitantes",
          "La red interna detrás del cortafuegos"
        ]
      },
      "9379c41b-9155-4a9d-808b-6734d1e81051": {
        "q": "¿Qué pertenece a una DMZ y qué nunca?",
        "a": "Servidores web, relés de correo, concentradores VPN dentro; bases de datos nunca",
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
          "Ocultar servidores de cada escáner",
          "Mejorar el ancho de banda entre edificios"
        ]
      },
      "a554d7c7-69a0-4395-bba0-b56af52a6558": {
        "q": "¿Qué es la microsegmentación?",
        "a": "Políticas por carga de trabajo, hasta hosts individuales",
        "x": "Red de confianza cero: cada flujo necesita una regla explícita.",
        "wrong": [
          "Dividir la red en unas pocas VLAN grandes",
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
          "Es la forma normal en que trabajan los admins",
          "RDP está cifrado de extremo a extremo, así que exponerlo a VLAN de usuarios es seguro",
          "Es demasiado lento sobre VLAN de usuarios"
        ]
      },
      "5e73a41c-136d-44a6-9880-37e6ed114775": {
        "q": "¿Qué es un honeypot?",
        "a": "Un sistema señuelo que alerta en cuanto se toca",
        "x": "Ningún usuario legítimo lo toca jamás: las alertas son de alta fidelidad.",
        "wrong": [
          "Un entorno aislado para ejecutar archivos sospechosos lejos de producción",
          "Un archivo falso que llama a casa al abrirse",
          "Un servidor de producción con registro extra"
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
          "Una credencial real guardada en una bóveda",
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
          "Una VLAN separada sin ruta a Internet"
        ]
      },
      "a02aee1a-4b5d-4021-a655-4c253f8f634a": {
        "q": "¿Qué es un diodo de datos?",
        "a": "Hardware que permite el flujo de datos en una sola dirección",
        "x": "La OT envía telemetría fuera; nada vuelve dentro.",
        "wrong": [
          "Un cortafuegos configurado con reglas unidireccionales solo para tráfico saliente",
          "Un túnel VPN unidireccional",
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
          "Un enlace congestionado que ralentiza el tráfico",
          "El conmutador de núcleo más grande"
        ]
      },
      "414dbed8-faf2-4719-b21a-f7ba32fc9952": {
        "q": "¿Qué es la seguridad de puertos de conmutador?",
        "a": "Limitar las direcciones MAC por puerto contra dispositivos no autorizados",
        "x": "MAC persistentes más apagado por violación.",
        "wrong": [
          "Escanear regularmente los puertos del conmutador para ver cuáles responden",
          "Un armario cerrado alrededor del conmutador",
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
          "Extender los arrendamientos DHCP"
        ]
      },
      "07990756-45f1-47fd-897c-9c0042731406": {
        "q": "¿Qué es la Inspección Dinámica de ARP?",
        "a": "Valida ARP contra la tabla de vigilancia DHCP",
        "x": "Detiene la falsificación ARP y el intermediario en la LAN.",
        "wrong": [
          "Una regla de cortafuegos para paquetes ARP",
          "Una copia de seguridad de la tabla ARP",
          "Una auditoría que compara configuraciones de conmutadores con una línea base"
        ]
      },
      "422233b1-f657-4fec-be62-0832caa4ea9a": {
        "q": "¿Qué es una VLAN privada?",
        "a": "Aísla los hosts entre sí dentro de la misma VLAN",
        "x": "Para hosts DMZ que nunca deberían hablarse.",
        "wrong": [
          "Una red Wi-Fi que oculta su SSID",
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
          "El IPS solo alerta; el IDS bloquea en línea",
          "Ambos bloquean tráfico en línea",
          "El IDS bloquea ataques; el IPS los registra"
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
          "Una subred sin ruta a Internet",
          "Un solo host bastión"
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
          "TLS 1.3 duplica el tiempo de saludo por seguridad extra"
        ]
      },
      "2719de8e-d25c-4788-becd-63d0efa25140": {
        "q": "¿Qué proporciona realmente TLS?",
        "a": "Confidencialidad, integridad y autenticación del servidor",
        "x": "Los certificados de cliente añaden autenticación mutua.",
        "wrong": [
          "Anonimato: oculta qué sitios visita un usuario a todos en el camino",
          "Autenticación del cliente en cada conexión",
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
        "a": "Sin confianza de terceros: los usuarios aprenden a hacer clic a través de advertencias",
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
          "Una redirección del servidor que envía visitantes HTTP a HTTPS en cada solicitud",
          "Una bandera de cookie que envía cookies solo por HTTPS",
          "Una cabecera que bloquea contenido mixto"
        ]
      },
      "12a56802-cc10-4564-ae80-00dcde182336": {
        "q": "¿Qué es S/MIME?",
        "a": "Cifrado y firma de correo mediante certificados",
        "x": "Protege el contenido del mensaje de extremo a extremo.",
        "wrong": [
          "Una puerta que califica el correo entrante por spam y phishing",
          "TLS entre servidores de correo",
          "Una política de remitente publicada en DNS"
        ]
      },
      "e90174a6-bf38-4323-8a35-5ffac9043596": {
        "q": "¿Qué es STARTTLS?",
        "a": "Eleva una conexión en texto claro como SMTP a TLS",
        "x": "Vulnerable a eliminación si no se impone.",
        "wrong": [
          "Un puerto dedicado que solo habla SMTP cifrado desde el primer byte",
          "Un relé que reenvía el correo a su destino",
          "Una extensión que firma cada mensaje"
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
          "Son el mismo protocolo",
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
          "Una sola consulta de búsqueda LDAP",
          "LDAP solo con firma, en el puerto 389"
        ]
      },
      "6a7d03f2-95f9-46ea-b3ab-84bc8f5aa149": {
        "q": "¿Qué es DNSSEC?",
        "a": "Firmas criptográficas que validan las respuestas DNS",
        "x": "Detiene el envenenamiento de caché, no la escucha (eso es DoT/DoH).",
        "wrong": [
          "Cifrar consultas DNS para que nadie en el camino pueda leerlas",
          "Un cortafuegos para tráfico DNS",
          "Una caché que acelera las consultas"
        ]
      },
      "36f3d040-a578-4242-93ed-f45da8436a5c": {
        "q": "¿DoT frente a DoH?",
        "a": "DoT: puerto 853; DoH: puerto 443",
        "x": "DoH se mezcla con el tráfico web, complicando la supervisión.",
        "wrong": [
          "Son el mismo protocolo en puertos distintos",
          "DoH usa el puerto 853; DoT usa 443",
          "Ambos usan el puerto 443"
        ]
      },
      "3010b47f-2959-4244-9a84-018cf1acde30": {
        "q": "¿Modo transporte frente a túnel IPSec?",
        "a": "Transporte cifra solo la carga útil; túnel cifra el paquete entero",
        "x": "El modo túnel es para VPN sitio a sitio.",
        "wrong": [
          "Transporte cifra el paquete entero; túnel cifra solo la carga útil",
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
          "Ambos cifran y autentican",
          "ESP solo autentica y nunca cifra"
        ]
      },
      "97f6c5a1-ae06-4277-9588-ced4d0704be3": {
        "q": "¿Qué es SRTP?",
        "a": "Protocolo seguro de transporte en tiempo real: voz y video cifrados",
        "x": "ZRTP añade acuerdo de claves para VoIP.",
        "wrong": [
          "Un códec de voz que comprime el habla para que las llamadas usen menos ancho de banda",
          "Un protocolo de señalización que establece llamadas",
          "Un protocolo para enviar correo"
        ]
      },
      "6f09caa2-a86e-411a-b704-a831dcc231c0": {
        "q": "¿VPN de túnel dividido frente a túnel completo?",
        "a": "Dividido envía solo tráfico corporativo por VPN; completo envía todo",
        "x": "Dividido es más rápido; completo da inspección y control.",
        "wrong": [
          "Dividido envía todo el tráfico por la VPN; completo envía solo tráfico corporativo",
          "El túnel dividido no envía nada por la VPN",
          "Difieren solo en fuerza de cifrado"
        ]
      },
      "fcdb3b60-e8bc-4185-b7ea-bdac03ae12ed": {
        "q": "¿VPN sitio a sitio frente a acceso remoto?",
        "a": "Sitio a sitio enlaza redes; acceso remoto enlaza usuarios individuales",
        "x": "IPSec normalmente sitio a sitio; la VPN SSL conviene a usuarios itinerantes.",
        "wrong": [
          "Sitio a sitio conecta un portátil itinerante; acceso remoto une sucursales",
          "Sitio a sitio usa líneas conmutadas",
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
          "Una VPN que nunca se desconecta una vez iniciada manualmente"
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
          "Un enrutador que sigue reiniciándose",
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
          "Un punto de acceso de respaldo para conmutación"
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
          "Una cuenta bloqueada tras inicios fallidos"
        ]
      },
      "7ca31c66-adb1-4263-bde7-9b66adea6fba": {
        "q": "¿Riesgos de seguridad NFC?",
        "a": "Escucha y ataques de retransmisión a corta distancia",
        "x": "La tokenización de pagos limita el daño.",
        "wrong": [
          "Ninguno, porque el alcance es solo unos centímetros",
          "Clonar tarjetas desde decenas de metros",
          "Leer tarjetas desde el otro lado de la calle"
        ]
      },
      "56225012-ae57-4f03-a04b-1eb3ff801089": {
        "q": "¿Superficie de ataque Bluetooth?",
        "a": "Bluejacking, Bluesnarfing e intercepción de emparejamiento",
        "x": "Mantén apagado el modo detectable y parchea el firmware.",
        "wrong": [
          "Ninguna una vez emparejados los dispositivos",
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
          "Desactiva el cifrado WPA",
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
          "Las radios de 5 GHz son más baratas"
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
          "La cuantitativa usa calificaciones; la cualitativa usa números",
          "La cualitativa usa valores en dólares",
          "La cuantitativa es adivinanza sin datos"
        ]
      },
      "fcdfff1b-7062-4dd0-ac9b-21c7aa9373a0": {
        "q": "¿Una matriz de riesgos traza qué contra qué?",
        "a": "La probabilidad contra el impacto",
        "x": "Un riesgo de «probabilidad alta × impacto alto» cae en la esquina roja que exige acción.",
        "wrong": [
          "El costo contra el tiempo de arreglo",
          "Las amenazas contra los activos",
          "Los controles contra los marcos"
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
          "Cortafuegos y segmentación",
          "Formación de concienciación del personal y reglas de contraseñas más fuertes"
        ]
      },
      "d7769b4f-35e3-4fb3-9a53-2a7490e9d1e4": {
        "q": "¿Cuándo es evitar el riesgo la decisión correcta?",
        "a": "Cuando el riesgo de la actividad supera su valor y los controles no pueden arreglarlo",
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
          "Solo después de que una auditoría externa haya pedido una versión actualizada",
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
        "a": "BCP: dirección del negocio para la continuidad de toda la organización; DRP: TI para la recuperación de sistemas",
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
          "Reemplazar líderes tras un incidente con gente de fuera de la empresa",
          "Una escalera de ascensos para el personal"
        ]
      },
      "8d4cb2a9-b1a7-49ae-a959-b59190edcb19": {
        "q": "¿Copia completa frente a incremental frente a diferencial?",
        "a": "Completa: todo; incremental: cambios desde la última copia de cualquier tipo; diferencial: cambios desde la última completa",
        "x": "La incremental es más rápida a diario pero más lenta de restaurar; la diferencial equilibra ambas.",
        "wrong": [
          "Completa: todo; diferencial: cambios desde la última copia de cualquier tipo; incremental: cambios desde la última completa",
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
          "Lo que recomiende el asegurador"
        ]
      },
      "b3bc0cbb-6cc0-416a-a7a9-8af5486340de": {
        "q": "¿MTBF frente a MTTR?",
        "a": "Tiempo medio entre fallos frente a tiempo medio de reparación",
        "x": "Disponibilidad ≈ MTBF / (MTBF + MTTR).",
        "wrong": [
          "MTBF mide el tiempo de reparación; MTTR mide el tiempo activo",
          "Ambos miden el costo de los fallos",
          "Ambos miden el tiempo activo total"
        ]
      },
      "4d4e8f39-55a6-495a-9c43-025677bd28e1": {
        "q": "¿Qué es un punto único de fallo y cómo los encuentras?",
        "a": "Un componente cuya pérdida mata el servicio",
        "x": "Elimínalo con redundancia o acéptalo formalmente.",
        "wrong": [
          "Tener dos servidores en vez de uno",
          "Un par redundante de servidores que comparten la carga",
          "Un servidor de repuesto que toma el relevo"
        ]
      },
      "5798b405-f8fe-4744-b8bf-9b05da847b24": {
        "q": "¿Por qué separar geográficamente los sitios principal y de recuperación?",
        "a": "Un desastre regional no debe llevarse ambos",
        "x": "Considera redes eléctricas, llanuras de inundación y caminos de red, no solo el kilometraje.",
        "wrong": [
          "Es más barato ejecutar dos sitios distantes que dos sitios cercanos",
          "Por razones fiscales",
          "Hace la conmutación más rápida"
        ]
      },
      "239d0140-9dc8-4a16-b007-1e36d8002589": {
        "q": "Generadores de respaldo: ¿por qué probar bajo carga cada mes?",
        "a": "Los generadores sin probar fallan cuando se necesitan",
        "x": "Un generador que nunca ha cargado el edificio es una esperanza, no un control.",
        "wrong": [
          "Las pruebas de carga desgastan los generadores más rápido de lo que los prueban",
          "La prueba anual es suficiente",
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
          "Los simulacros mejoran la moral",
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
          "El RTO es demasiado largo para el negocio",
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
          "Para mantener el papeleo ordenado",
          "Porque los auditores lo exigen",
          "Para limitar la responsabilidad del asegurador si el riesgo se materializa"
        ]
      },
      "dfd4c70e-cb0e-4d14-8133-ec31e391c415": {
        "q": "¿Cuál es la diferencia entre un actor de amenaza y un vector de amenaza?",
        "a": "Actor: quién ataca; vector: cómo llega el ataque",
        "x": "Correo de phishing (vector) enviado por un grupo criminal (actor).",
        "wrong": [
          "El vector es quién ataca; el actor es cómo llega",
          "Los vectores siempre son personas",
          "Los actores son herramientas de software"
        ]
      },
      "7d4f51d1-a12c-45a3-befc-d8c3d6673ccd": {
        "q": "Aparece una nueva regulación a mitad de año. ¿Cuál es el proceso de riesgo?",
        "a": "Evaluar aplicabilidad, analizar brechas de controles actuales, planificar remediación, actualizar el registro",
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
          "Parchear todo de inmediato",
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
          "A los auditores les gustan los gráficos"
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
        "a": "Los propietarios de los riesgos, con la alta dirección donde compromete presupuesto o acepta riesgo residual significativo",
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
          "Datos de tarjetas de pago en manos de proveedores de salud"
        ]
      },
      "35144cf4-960a-40d2-9219-2fc8c74c6a89": {
        "q": "Notificación de brecha HIPAA: ¿cuáles son los plazos?",
        "a": "Los individuos sin demora irrazonable y en 60 días; el HHS en 60 días para 500 o más personas",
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
          "Cifrado de cada correo que mencione resultados o previsiones financieras",
          "Prohibición de dispositivos personales para el personal de finanzas",
          "Una prueba de penetración anual de los sistemas financieros"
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
          "Identificar, Proteger, Detectar, Responder, Recuperar, Gobernar, Mejorar",
          "Planificar, Hacer, Verificar, Actuar, Revisar, Informar, Repetir",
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
          "Por costo de implementación",
          "Por el proveedor que suministra la herramienta",
          "Por sector industrial"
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
          "Un examen de certificación para auditores en la nube",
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
        "a": "Contexto organizacional, estrategia de riesgo y supervisión de la cadena de suministro como función de alto nivel",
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
          "El código de vestimenta del personal"
        ]
      },
      "42298cd4-3dac-456c-9163-bf3b275f5d32": {
        "q": "¿Política de contraseñas en la era NIST 800-63B?",
        "a": "Frases de paso largas, sin rotación forzada sin causa, comprobación contra listas filtradas",
        "x": "El teatro de la complejidad se acabó; la longitud y la unicidad están dentro.",
        "wrong": [
          "Cambiar contraseñas mensualmente y exigir símbolos, números y mayúsculas en cada contraseña",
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
          "Qué reglas de cortafuegos mantener"
        ]
      },
      "626d2b0f-ac77-454e-a5dd-c57fc7e46a78": {
        "q": "Política BYOD: ¿cuáles son los dos pilares técnicos?",
        "a": "Inscripción MDM y contenedorización que separa datos laborales de personales",
        "x": "Más derechos de borrado remoto que el usuario acepta explícitamente.",
        "wrong": [
          "Un teléfono pagado por la empresa para cada miembro del personal, configurado y propiedad de TI",
          "Sin controles técnicos, solo una política firmada",
          "Un cliente VPN como único control"
        ]
      },
      "8577277e-638f-4d2f-a044-f4042bcd5b40": {
        "q": "¿Qué necesita una política de trabajo remoto más allá de «usar VPN»?",
        "a": "Dispositivos aprobados, almacenamiento cifrado, expectativas de Wi-Fi seguro e informe de incidentes",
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
          "Para hacer crecer el número de seguidores de la empresa"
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
          "Una longitud de clave aprobada para todos los datos",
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
          "Una congelación de todos los cambios de producción",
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
          "Cada sistema de la organización"
        ]
      },
      "1ee00426-30d5-46b5-ab7e-5fb208d63e32": {
        "q": "SSAE 18: ¿qué es?",
        "a": "El estándar de auditoría detrás de los informes SOC 1, 2 y 3",
        "x": "Un auditor opina sobre el diseño y la eficacia operativa de los controles.",
        "wrong": [
          "Un estándar de cifrado que define cómo debe guardarse la evidencia de auditoría",
          "Una ley de EE. UU. sobre protección de datos",
          "Una metodología de pruebas de penetración"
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
        "a": "Hallazgo: el control falló; observación: debilidad anotada; recomendación: cómo arreglarlo",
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
          "Sin límites para uso interno"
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
          "El centro de datos que usa un proveedor"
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
          "El consentimiento es opcional en ambos casos"
        ]
      },
      "50fa4c88-53d8-42c3-8d17-de5d2b945881": {
        "q": "Privacidad por diseño: ¿qué requiere?",
        "a": "Incorporar la privacidad en los sistemas desde el principio",
        "x": "Los siete principios fundacionales de Ann Cavoukian.",
        "wrong": [
          "Añadir controles de privacidad tras el lanzamiento",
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
          "Solo cifrado, sin ningún mecanismo legal de transferencia",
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
          "Aislar físicamente cada sistema que recibe actualizaciones"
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
          "Esperar una segunda alerta para confirmar el patrón",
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
          "Cerrar ambas alertas, ya que el inicio tuvo éxito",
          "Escribir al usuario para preguntar si está viajando",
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
          "Bloquear la base de datos para el departamento del usuario",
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
          "Pedir al contratista que confirme por correo",
          "Elevar el umbral de alerta para contratistas"
        ]
      },
      "da3fb8e2-6af2-4fb2-9230-38a90eff725f": {
        "q": "Tu equipo de tres analistas maneja 400 informes de phishing al mes a mano. El CISO aprobó un proyecto de automatización SOAR este trimestre. ¿Qué debería automatizar primero?",
        "a": "Extracción de URL y adjuntos, detonación en entorno aislado, búsqueda en buzones y bloqueo de IoC para phishing informado",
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
          "Ninguno; las marcas de tiempo están suficientemente cerca",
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
        "a": "Tratarlo como una caída de detección: arreglar el analizador y reprocesar los registros en bruto",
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
          "Dejar terminar la presentación, luego investigar",
          "Matar el proceso malicioso pero dejar la red activa para que la presentación continúe",
          "Pedir al usuario que ejecute antivirus cuando le convenga"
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
  }
};
