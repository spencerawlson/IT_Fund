// Traducción al español neutro, registro « tú », de los mazos Cyber
// Cyber (cy-frameworks … cy-malware, luego cy-threat-intel,
// cy-detection-labs y cy-vulns: 9 mazos, 242 tarjetas,
// 1 rompecabezas) — cuarta entrega de contenido de tarjetas
// (2026-12-17), tras los mazos gratuitos, Security+ y CISSP, más
// el tramo del 2026-12-21 (60 tarjetas; cy-threat-actors y
// cy-malware ya estaban traducidos). Opciones equilibradas en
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
  }
};
