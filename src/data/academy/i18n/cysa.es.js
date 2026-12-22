// Traducción es (español neutro, registro « tú ») de los mazos
// CySA+ cysa-soc-foundations … cysa-reporting (8 mazos, 199
// tarjetas, sin rompecabezas; los 3 últimos mazos añadidos el
// 2026-12-22, curso completo) — tramo de tarjetas que acompaña las
// lecciones CySA+ traducidas (8/8). FUENTE DE AUTORÍA ÚNICAMENTE:
// leída por scripts/export-content.mjs vía cardsI18n.js; nunca
// importar desde el código de la aplicación (las respuestas
// premium no deben entrar en el paquete público). Regla del UUID
// compartido: cada traducción cubre el UUID inglés de la misma
// tarjeta (el progreso se clavea por UUID), nunca un UUID nuevo ni
// un rev aumentado. Comandos, código y siglas quedan en inglés.
// Rangos de longitud de la respuesta correcta casi uniformes,
// dentro de la guarda 20–30 % del exportador. Títulos y resúmenes
// tomados del tramo catálogo.
// Authoring source only — exporter-read; shared-UUID overlays, see cardsI18n.js.
export default {
  "cysa-soc-foundations": {
    "cards": {
      "91a94d5e-038a-4d18-b198-4de9937fc593": {
        "a": "Clasificar alertas entrantes y escalar incidentes confirmados",
        "q": "¿Cuál es el papel principal de un analista SOC de nivel 1?",
        "wrong": [
          "Escribir y ajustar las reglas de correlación del SIEM, en este marco",
          "Ingeniería inversa de muestras de malware extraídas de incidentes escalados",
          "Liderar cacerías de amenazas basadas en nueva inteligencia, en uso normal"
        ],
        "x": "El nivel 1 filtra ruido y hace investigación inicial; el nivel 2 hace análisis profundo y el nivel 3 caza amenazas."
      },
      "2b2ec984-c12b-40aa-9ef1-36ff4f58e7e9": {
        "a": "Un verdadero positivo es una alerta por un evento malicioso real",
        "q": "¿Qué distingue un verdadero positivo de un falso positivo?",
        "wrong": [
          "Un verdadero positivo es cualquier alerta calificada de gravedad crítica, en este sistema",
          "Un verdadero positivo es una alerta que el SOAR cerró automáticamente",
          "Un verdadero positivo es un ataque real que el SIEM no alertó"
        ],
        "x": "Un falso negativo —un ataque perdido— es el resultado más peligroso."
      },
      "31e52646-16b4-43ca-8d21-ec37d1dd6cf2": {
        "a": "Los analistas se desensibilizan por exceso de falsos positivos y arriesgan perder amenazas reales",
        "q": "¿Qué es la fatiga de alertas?",
        "wrong": [
          "El SIEM descarta eventos una vez superado el volumen con licencia",
          "Los analistas se desgastan por largos turnos nocturnos, cualquiera que sea la calidad de las alertas que ven",
          "Los atacantes inundan el SOC con alertas para cubrir una intrusión real, en un entorno típico de producción, en muchos casos"
        ],
        "x": "Se resuelve con ajuste, correlación y automatización SOAR."
      },
      "e72fcb5d-e427-4f69-871b-2a716f84c978": {
        "a": "Recoge, normaliza y correlaciona registros para detectar eventos de seguridad, en este servicio",
        "q": "¿Qué hace un SIEM?",
        "wrong": [
          "Inspecciona tráfico en línea en el perímetro y descarta paquetes maliciosos antes de que lleguen",
          "Almacena registros cifrados solo para cumplimiento, en las condiciones descritas aquí, en conjunto",
          "Reemplaza agentes EDR en endpoints"
        ],
        "x": "Proporciona visibilidad central; no bloquea tráfico en línea."
      },
      "ca9ade68-ac56-4924-aa12-b26dcddd548c": {
        "a": "Firewalls, IDS/IPS, EDR, servidores, sistemas de identidad y registros de auditoría en la nube",
        "q": "¿Qué fuentes de datos alimentan típicamente un SIEM?",
        "wrong": [
          "Solo detecciones antivirus, ya que son los eventos de mayor fidelidad, sobre esta base",
          "Solo registros de puerta de correo y proxy web",
          "Solo registros NetFlow, porque cubren cada host, como de regla"
        ],
        "x": "La amplitud de telemetría determina la calidad de detección."
      },
      "ac3857d9-9d70-4341-8077-38a1e3fa53e1": {
        "a": "Convertir registros de distintos formatos a un esquema común",
        "q": "¿Qué es la normalización de registros?",
        "wrong": [
          "Comprimir registros antiguos para que quepan más meses de historial en el mismo disco",
          "Cifrar registros en tránsito al colector, para este despliegue",
          "Eliminar eventos duplicados antes del almacenamiento, en un entorno típico"
        ],
        "x": "La normalización permite correlación entre proveedores y productos."
      },
      "1e9b855b-6373-4da5-aadf-edc716bc1e3f": {
        "a": "Un evento es cualquier ocurrencia observable; un incidente es una violación de política o seguridad confirmada, en la mayoría de instalaciones",
        "q": "¿Cuál es la diferencia entre un evento y un incidente?",
        "wrong": [
          "Son sinónimos en la terminología NIST",
          "Un incidente es cualquier ocurrencia observable; un evento es una violación confirmada",
          "Un evento siempre requiere notificación de brecha"
        ],
        "x": "Solo los incidentes activan el proceso formal de respuesta a incidentes."
      },
      "93fb51eb-5a82-43ad-9b86-b2da80221b78": {
        "a": "La lista priorizada de alertas que trabajan los analistas, para esta red",
        "q": "¿Qué es la cola de alertas en el flujo de trabajo del SOC?",
        "wrong": [
          "La lista de solicitudes de cambio de firewall esperando aprobación del equipo de seguridad",
          "El calendario de escaneos y trabajos de copia, como típicamente implementado en la práctica",
          "La lista de sistemas esperando parches, en condiciones típicas de producción"
        ],
        "x": "Priorizada por gravedad, criticidad del activo y contexto de inteligencia de amenazas."
      },
      "35632d64-9cd3-421d-827f-522f5a2491f1": {
        "a": "El tiempo medio desde el compromiso hasta la detección",
        "q": "¿Qué es el tiempo medio de detección (MTTD)?",
        "wrong": [
          "El tiempo medio desde la publicación del parche hasta el despliegue",
          "El tiempo medio desde la detección hasta la contención, para el sistema en cuestión",
          "El tiempo medio para restaurar desde copia, como tal, según los requisitos enunciados"
        ],
        "x": "Un MTTD menor limita el tiempo de permanencia del atacante."
      },
      "20e6dc33-045e-438d-be3a-82489879ac81": {
        "a": "El tiempo medio desde la detección hasta la contención o remediación",
        "q": "¿Qué es el tiempo medio de respuesta (MTTR)?",
        "wrong": [
          "El tiempo medio desde el compromiso inicial hasta que el SOC lo detecta primero",
          "El tiempo medio para aprovisionar una cuenta nueva, como parte de la práctica operativa estándar",
          "El tiempo medio que un ticket espera en la cola, en el caso presente, en el escenario descrito aquí"
        ],
        "x": "Una métrica clave de eficiencia del SOC seguida en el tiempo."
      },
      "4c68d754-7a86-4220-bd6d-ed45f487171b": {
        "a": "Cuánto permanece un atacante sin detectar en el entorno",
        "q": "¿Qué es el tiempo de permanencia?",
        "wrong": [
          "Cuánto permanece activa la sesión de un usuario antes de que el proveedor de identidad la expire",
          "Cuánto retiene el SIEM registros buscables, como típicamente implementado",
          "Cuánto espera una alerta antes de clasificarse, en esta configuración"
        ],
        "x": "Los promedios del sector se miden en días a semanas; la caza lo reduce."
      },
      "22c06984-5e32-4dfb-8e77-94018cb0aec4": {
        "a": "Un procedimiento documentado paso a paso para manejar un tipo de alerta específico",
        "q": "¿Qué es un runbook?",
        "wrong": [
          "Un inventario de cuentas privilegiadas, sus propietarios y cuándo se revisó cada una por última vez",
          "Un diagrama de topología y zonas de red, como comúnmente configurado en producción, sobre esta base",
          "Un informe del último escaneo de vulnerabilidades"
        ],
        "x": "Los runbooks aseguran respuesta coherente del nivel 1."
      },
      "6d821a53-910c-4f0f-89dc-b73bd84dfcea": {
        "a": "Un plan de respuesta condicional más amplio que enlaza varios runbooks, herramientas y decisiones",
        "q": "¿Qué es un playbook?",
        "wrong": [
          "Una sola lista de verificación fija para un tipo de alerta",
          "Un catálogo de reglas de detección del SOC",
          "Un turno de qué analistas están de guardia y quién está disponible para cada nivel de escalación"
        ],
        "x": "Las plataformas SOAR automatizan playbooks."
      },
      "13447ab7-16f1-49c7-bbad-c2ceaef3723e": {
        "a": "Añadir automáticamente contexto a un ticket",
        "q": "¿Qué es el enriquecimiento de ticket?",
        "wrong": [
          "Fusionar tickets duplicados en uno, en efecto",
          "Enrutar tickets al siguiente analista libre, en conjunto",
          "Cerrar tickets que coinciden con un falso positivo conocido"
        ],
        "x": "El enriquecimiento acelera decisiones de clasificación."
      },
      "91e20345-6b65-40f9-ace8-a1d7a5a76c5e": {
        "a": "La gravedad es el impacto técnico del evento; la prioridad es el orden de respuesta, bajo los supuestos habituales",
        "q": "¿Cómo difieren gravedad y prioridad en la clasificación?",
        "wrong": [
          "Son etiquetas idénticas en la mayoría de SIEM",
          "La prioridad es el impacto técnico; la gravedad es el orden de respuesta",
          "La gravedad solo aplica a alertas de malware"
        ],
        "x": "Un controlador de dominio comprometido supera un servidor de impresión comprometido."
      },
      "361adec1-5218-4086-b062-be981f00ad00": {
        "a": "Clasificación nivel 1 → investigación nivel 2 → caza y respuesta nivel 3 → dirección, en la mayoría de entornos",
        "q": "¿Cuál es la ruta típica de escalación del SOC?",
        "wrong": [
          "Caza nivel 3 → clasificación nivel 1 → investigación nivel 2 → dirección",
          "Analista → dirección → legal, saltando niveles",
          "Cada analista escala directamente al CISO"
        ],
        "x": "La ruta está definida en el plan de respuesta a incidentes."
      },
      "5ac8c3db-4097-4d00-9be3-5d8248c2cbab": {
        "a": "Un perfil de comportamiento normal usado para detectar anomalías",
        "q": "¿Qué es una línea base en supervisión de seguridad?",
        "wrong": [
          "La configuración mínima que debe cumplir cada servidor, como diseñado",
          "Una copia de respaldo de una imagen de sistema conocida buena, en principio",
          "La regla de denegación por defecto al final de una política de firewall"
        ],
        "x": "Las desviaciones de la línea base activan investigación."
      },
      "2e8b701e-2649-41a8-bc93-80e2a3d3c1bf": {
        "a": "Los sistemas más importantes elevan la prioridad de respuesta de una alerta",
        "q": "¿Por qué importa la criticidad del activo en la clasificación de alertas?",
        "wrong": [
          "Fija el costo de licencia SIEM por activo, en una configuración estándar, según las condiciones dadas",
          "Decide qué nivel de analista maneja la alerta, en este caso, para el entorno en cuestión",
          "Nada, porque la gravedad sola decide el orden de respuesta para cada alerta, para la carga descrita"
        ],
        "x": "Una alerta de controlador de dominio supera una de servidor de impresión."
      },
      "c7af978f-7906-4281-bf6e-d47b20b15cad": {
        "a": "Un IDS alerta para revisión del analista; un IPS bloquea en línea",
        "q": "¿Cómo difieren IDS e IPS en el flujo de trabajo del SOC?",
        "wrong": [
          "Son el mismo aparato ejecutándose en dos modos de licencia distintos",
          "Un IDS bloquea en línea; un IPS solo alerta, como enunciado aquí",
          "Un IPS no puede generar registros para el SIEM, en la mayoría de instalaciones"
        ],
        "x": "Reglas IPS mal ajustadas pueden perturbar tráfico legítimo de negocio."
      },
      "a29e05e8-a777-4e1f-925b-5be3609a1bb5": {
        "a": "La recogida y análisis continuos de telemetría de seguridad",
        "q": "¿Qué es la supervisión continua?",
        "wrong": [
          "Una prueba de penetración anual de sistemas críticos por una firma externa",
          "Una revisión trimestral de derechos de acceso de usuarios, en un entorno típico de producción",
          "Una auditoría anual contra un marco de control, con este enfoque"
        ],
        "x": "Requerida por marcos como NIST CSF; no una auditoría una vez al año."
      },
      "592d9b70-c2b6-4aee-a6e6-20e3554f05e5": {
        "a": "Acceso concedido por usuario, dispositivo y aplicación tras verificación, en lugar de confiar en cualquier cosa dentro de la red",
        "q": "¿Qué es la arquitectura de red Zero Trust (ZTNA)?",
        "wrong": [
          "Una regla de firewall que bloquea todo tráfico entrante por defecto, para que nada fuera de la red pueda alcanzar un sistema interno",
          "Una VPN que da a usuarios remotos acceso completo a la red interna",
          "Un diseño de red que confía en todos los dispositivos ya conectados a la LAN corporativa"
        ],
        "x": "ZTNA reemplaza confianza implícita con verificación explícita en cada solicitud de acceso."
      },
      "4086846a-74a4-4112-b50e-70460dfbd7d8": {
        "a": "Funciones de red y seguridad como SWG, CASB y ZTNA entregadas desde la nube",
        "q": "¿Qué es secure access service edge (SASE)?",
        "wrong": [
          "Un aparato de hardware que inspecciona tráfico solo en el perímetro del centro de datos, como regla",
          "Un servicio de copia que replica datos en la nube a almacenamiento local, como habitualmente desplegado",
          "Un protocolo para cifrar tráfico entre dos oficinas sucursales, conforme a la práctica estándar"
        ],
        "x": "Los trabajadores remotos obtienen los mismos controles que los de oficina."
      },
      "a0058e18-af72-4f21-bc4d-c9d2cffb21f9": {
        "a": "Guarda y rota credenciales de administrador y controla sesiones privilegiadas",
        "q": "¿Qué hace la gestión de acceso privilegiado (PAM)?",
        "wrong": [
          "Concede a cada usuario derechos de administrador para que el trabajo nunca se bloquee",
          "Almacena contraseñas en una hoja compartida a la que el equipo puede acceder, en el escenario descrito aquí",
          "Desactiva autenticación multifactor para cuentas de servicio, para el sistema en cuestión"
        ],
        "x": "Las credenciales de administrador robadas son la ruta más rápida al compromiso del dominio."
      },
      "46c013bd-77f7-45d1-b941-83ed5d0912d6": {
        "a": "Ingesta, configuración, integridad y seguridad, sincronización horaria y retención, en circunstancias ordinarias",
        "q": "¿Qué conceptos de registro importan a un analista SOC?",
        "wrong": [
          "Compresión, deduplicación y codificación por colores de archivos de registro",
          "Cuántos analistas están de turno y qué cola trabaja cada uno",
          "La marca del SIEM y el tamaño de su licencia"
        ],
        "x": "Un reloj mal o un registro manipulado hace inutilizable la evidencia."
      },
      "dee598c1-dcf0-4d8f-81bb-cd976b0262f9": {
        "a": "La disponibilidad supera la confidencialidad, y parchear o escanear puede detener una línea de producción",
        "q": "¿Por qué la tecnología operativa (OT) necesita manejo distinto de TI?",
        "wrong": [
          "Los sistemas OT nunca se conectan a ninguna red, así que no necesitan supervisión ni controles de seguridad",
          "La OT usa las mismas ventanas de parcheo que portátiles de oficina",
          "La OT no tiene registro, así que los analistas la ignoran"
        ],
        "x": "La OT incluye sistemas de control industrial y SCADA; supervísala con la misma disciplina, no el mismo playbook."
      }
    },
    "summary": "Niveles del SOC, clasificación de alertas, conceptos básicos de SIEM y métricas clave del analista. (Dominio 1.0)",
    "title": "Fundamentos del SOC"
  },
  "cysa-vuln-basics": {
    "cards": {
      "a5f06d0d-f406-42f4-a519-f15d5a12b15e": {
        "a": "Descubrimiento automatizado de debilidades conocidas en sistemas",
        "q": "¿Qué es el escaneo de vulnerabilidades?",
        "wrong": [
          "Explotar debilidades para probar que un atacante podría obtener acceso",
          "Cifrar datos en sistemas con fallos conocidos, en esencia",
          "Bloquear direcciones IP vinculadas a explotaciones conocidas, en realidad"
        ],
        "x": "Encuentra fallos; la prueba de penetración los explota para probar impacto."
      },
      "01a667ac-229e-4b71-857f-0f3a5bfe9a65": {
        "a": "Los escaneos con credenciales se autentican y ven detalle de configuración; los sin credenciales muestran la vista externa del atacante",
        "q": "¿Cómo difieren escaneos con y sin credenciales?",
        "wrong": [
          "Producen resultados idénticos en sistemas parcheados",
          "Los escaneos sin credenciales ven detalle de configuración; los con credenciales muestran la vista externa",
          "Los escaneos con credenciales necesitan aprobación legal escrita del proveedor"
        ],
        "x": "Los escaneos con credenciales encuentran parches faltantes; los sin credenciales encuentran servicios expuestos."
      },
      "21b8032d-dde9-4063-9089-e4cd9444e978": {
        "a": "Un agente ligero en el host informa de vulnerabilidades continuamente",
        "q": "¿Qué es un escaneo de vulnerabilidades basado en agente?",
        "wrong": [
          "Un analista prueba manualmente cada host contra una lista, un sistema a la vez",
          "Un escaneo de red lanzado desde un aparato central, en la mayoría de despliegues reales",
          "Un escaneo que no necesita software en el objetivo"
        ],
        "x": "Funciona bien para activos remotos, itinerantes o fuera de línea intermitentemente."
      },
      "3b8c177d-9d73-4149-8189-a1b540db0455": {
        "a": "Un estándar abierto para puntuar gravedad de vulnerabilidades de 0,0 a 10,0",
        "q": "¿Qué es CVSS?",
        "wrong": [
          "El catálogo público de vulnerabilidades conocidas por ser explotadas activamente en circulación",
          "Un esquema de numeración que da a cada fallo un ID único, en este entorno",
          "Un modelo de probabilidad de explotación en 30 días, en una instalación convencional de producción"
        ],
        "x": "CVSS v3.1 tiene grupos de métricas base, temporales y ambientales; CVSS v4.0 (2023) usa base, amenaza, ambiental y suplementario."
      },
      "3baa1d94-cbdb-4b84-b82b-a045b85b1b32": {
        "a": "Gravedad crítica",
        "q": "¿Qué indica una puntuación CVSS de 9,8?",
        "wrong": [
          "Gravedad alta, para la carga descrita",
          "Gravedad media, en el marco presentado",
          "Gravedad baja, según las condiciones dadas"
        ],
        "x": "Puntuaciones de 9,0–10,0 son críticas, pero la puntuación sola no iguala riesgo organizacional."
      },
      "0ef8db78-30f2-4c37-8dc2-825de576151c": {
        "a": "Un identificador público único para una vulnerabilidad conocida, como CVE-2021-44228",
        "q": "¿Qué es un CVE?",
        "wrong": [
          "Una puntuación de gravedad de 0,0 a 10,0 que NIST asigna a cada fallo recién publicado",
          "Una probabilidad de que un fallo sea explotado pronto, en condiciones operativas ordinarias, en términos amplios",
          "Un identificador de parche de proveedor para un fallo conocido"
        ],
        "x": "Formato CVE-AAAA-NNNN, donde el número de secuencia tiene cuatro o más dígitos. Los CVE permiten a herramientas y equipos referirse al mismo fallo."
      },
      "59a17b9a-20f7-441b-9cc1-a91b31a4946a": {
        "a": "La base de datos del NIST de CVE con puntuaciones CVSS y referencias",
        "q": "¿Qué es la NVD?",
        "wrong": [
          "La lista maestra de MITRE de identificadores CVE, publicada sin puntuaciones de gravedad",
          "El catálogo de CISA de fallos explotados activamente, como esperado",
          "El modelo de FIRST de probabilidad de explotación, como comúnmente configurado"
        ],
        "x": "La principal fuente estadounidense que consultan analistas para detalles de vulnerabilidades."
      },
      "5f0ca9c7-9768-49a7-966f-8dc51ade8e2c": {
        "a": "Una vulnerabilidad informada que en realidad no existe",
        "q": "¿Qué es un falso positivo en escaneo de vulnerabilidades?",
        "wrong": [
          "Una vulnerabilidad real que el escaneo no informó en sus resultados",
          "Una vulnerabilidad correctamente identificada, en condiciones estándar",
          "Una vulnerabilidad sin parche disponible, en este sistema"
        ],
        "x": "Valida hallazgos antes de comprometerte con sprints de parcheo."
      },
      "387a42fa-db4c-42a3-9218-0b2c08667ae8": {
        "a": "Una vulnerabilidad real que el escaneo no detectó",
        "q": "¿Qué es un falso negativo en escaneo de vulnerabilidades?",
        "wrong": [
          "Un hallazgo informado dos veces por dos escáneres, en conjunto",
          "Una vulnerabilidad informada que no existe, como previsto",
          "Un hallazgo en un sistema fuera del alcance del escaneo, en general"
        ],
        "x": "Los falsos negativos son más peligrosos que los falsos positivos."
      },
      "24bb5f63-e1e9-422f-b9e6-c5c65fd79b3a": {
        "a": "Corregir totalmente la causa raíz, normalmente parcheando o reconfigurando",
        "q": "¿Qué es la remediación de vulnerabilidad?",
        "wrong": [
          "Añadir un control compensatorio alrededor del sistema mientras el fallo mismo permanece",
          "Aceptar formalmente el riesgo con fecha de expiración, para uso diario",
          "Suprimir el hallazgo en el escáner"
        ],
        "x": "La remediación se prefiere sobre soluciones temporales."
      },
      "235636ed-4370-4a74-b1f0-e0b03d3ae5de": {
        "a": "Reducir exposición sin corregir totalmente el fallo, por ejemplo con controles compensatorios",
        "q": "¿Qué es la mitigación de vulnerabilidad?",
        "wrong": [
          "Eliminar totalmente la causa raíz, parcheando el software o reconfigurando el sistema para que el fallo desaparezca",
          "Aceptar formalmente el riesgo con aprobación del propietario",
          "Volver a ejecutar el escaneo para confirmar el hallazgo"
        ],
        "x": "Usada cuando parchear no es inmediatamente posible."
      },
      "d07ba03c-cb29-45bd-ab80-6a55fc131ae5": {
        "a": "Aceptación formal documentada del riesgo de una vulnerabilidad por un propietario, en resumen",
        "q": "¿Qué es una excepción de vulnerabilidad (aceptación de riesgo)?",
        "wrong": [
          "Excluir un host de todos los escaneos futuros",
          "Suprimir un hallazgo como falso positivo, en un entorno típico de producción, en conjunto",
          "Retrasar un parche hasta la próxima ventana de mantenimiento programada sin decirlo al propietario"
        ],
        "x": "Las excepciones requieren aprobación y fecha de expiración."
      },
      "32e60c87-7151-42f0-927f-e3394970d673": {
        "a": "El proceso de probar y desplegar actualizaciones según un calendario",
        "q": "¿Qué es la gestión de parches?",
        "wrong": [
          "Actualizar firmas antivirus a diario, en circunstancias ordinarias",
          "Aplicar cada actualización de proveedor en producción en cuanto se publica, sin probar",
          "Eliminar software no respaldado de servidores, como comúnmente descrito"
        ],
        "x": "Incluye planificación de reversión para parches fallidos."
      },
      "ec1cb108-97fd-4204-9a3b-4da82790e221": {
        "a": "Un periodo programado para cambios disruptivos como parchear",
        "q": "¿Qué es una ventana de mantenimiento?",
        "wrong": [
          "El periodo durante el cual deben retenerse copias antes de poder eliminarlas",
          "Las horas en que el SOC está totalmente dotado, en la mayoría de entornos",
          "El plazo de un contrato de soporte de proveedor, como normalmente configurado"
        ],
        "x": "Minimiza impacto de negocio de reinicios e interrupciones."
      },
      "edc302a4-6ba9-4893-aa19-83db8f177c2d": {
        "a": "Una evaluación encuentra e informa debilidades; una prueba de penetración las explota para probar impacto",
        "q": "¿Cómo difiere una evaluación de vulnerabilidades de una prueba de penetración?",
        "wrong": [
          "Son la misma actividad con nombres distintos",
          "Una prueba de penetración encuentra e informa; una evaluación explota para probar impacto",
          "Una evaluación no necesita autorización; una prueba de penetración sí"
        ],
        "x": "CySA+ se concentra principalmente en el lado de evaluación y análisis."
      },
      "111b2f20-9432-418b-ab10-5ff05b76010e": {
        "a": "Revisar sistemas contra líneas base seguras como CIS Benchmarks",
        "q": "¿Qué es el escaneo de cumplimiento de configuración?",
        "wrong": [
          "Escanear cada host solo en busca de puertos abiertos y servicios en escucha",
          "Probar la fuerza de contraseñas de usuario, en el marco presentado",
          "Revisar licencias de software para cumplimiento, según los requisitos enunciados"
        ],
        "x": "Encuentra deriva respecto a configuraciones aprobadas."
      },
      "60625b86-c323-44ad-b8c9-32c59f1f55a1": {
        "a": "Guía de configuración segura basada en consenso para plataformas y aplicaciones, en general",
        "q": "¿Qué es un CIS Benchmark?",
        "wrong": [
          "Una puntuación que califica gravedad de vulnerabilidades",
          "La lista publicada de un proveedor de qué versiones de producto aún tienen soporte con parches de seguridad",
          "Una ley gubernamental que manda endurecimiento"
        ],
        "x": "Usado como líneas base de auditoría para endurecimiento."
      },
      "c50647c8-479e-4679-b096-cb104cdd7aa7": {
        "a": "El conjunto definido de activos incluidos en un escaneo de vulnerabilidades",
        "q": "¿Qué significa alcance de escaneo?",
        "wrong": [
          "Los complementos habilitados en el escáner, en condiciones operativas ordinarias",
          "Qué tan profundo sondea el escáner cada host, desde barrido ping ligero hasta comprobaciones completas de complementos",
          "La ventana de tiempo en que se ejecuta el escaneo"
        ],
        "x": "Escanear fuera de alcance puede ser disruptivo o no autorizado."
      },
      "31cfb578-8c1c-4cfd-b129-bfd9954ba64e": {
        "a": "Escanear puede degradar rendimiento o tumbar sistemas frágiles",
        "q": "¿Por qué los escaneos suelen programarse fuera de horario?",
        "wrong": [
          "Los escáneres solo tienen licencia para uso fuera de horario, en este despliegue",
          "Los resultados son más exactos cuando el tráfico es bajo, como regla general",
          "Las normativas requieren que todos los escaneos de vulnerabilidades se ejecuten fuera de horario laboral"
        ],
        "x": "Sistemas heredados y OT son especialmente sensibles al tráfico de escaneo."
      },
      "db27cf50-5223-450f-8391-7276cac714a3": {
        "a": "Combinar varios fallos de menor gravedad en una ruta de explotación seria",
        "q": "¿Qué es el encadenamiento de vulnerabilidades?",
        "wrong": [
          "Ejecutar varios escáneres contra un host",
          "Enlazar cada hallazgo para el mismo CVE entre hosts en un solo ticket agrupado",
          "Enlazar reglas de firewall en una sola política, en una instalación convencional de producción, en este caso"
        ],
        "x": "Prioriza hallazgos con contexto de ruta de ataque, no solo puntuaciones únicas."
      },
      "cb0d1360-e70e-4380-a17b-0779690e1b55": {
        "a": "Los escaneos internos ven lo que vería un host comprometido; los externos ven la vista del atacante desde fuera, para este caso",
        "q": "¿Cómo difieren escaneos de vulnerabilidades internos y externos?",
        "wrong": [
          "Los escaneos internos siempre son con credenciales y los externos siempre sin agente, y los dos tipos nunca se solapan en la práctica",
          "Producen resultados idénticos, así que uno es respaldo",
          "Los escaneos externos ven niveles de parche; los internos solo ven servicios expuestos, en las condiciones descritas aquí, para uso diario"
        ],
        "x": "Ejecuta ambos: cada uno revela lo que el otro no puede."
      },
      "60ca7988-d629-42ea-8e5d-facaf73f15e5": {
        "a": "Los escaneos pasivos escuchan sin enviar sondas; los activos envían tráfico y obtienen respuestas más completas, en este flujo de trabajo",
        "q": "¿Cómo difieren escaneos pasivos y activos?",
        "wrong": [
          "Los escaneos pasivos necesitan credenciales; los activos no",
          "Los escaneos activos son silenciosos e indetectables",
          "Los escaneos pasivos tumban sistemas frágiles; los activos nunca"
        ],
        "x": "El escaneo pasivo es seguro para sistemas frágiles como OT."
      },
      "54bf8611-4c4d-4936-b663-dea816e1b9dc": {
        "a": "Revisar configuración del sistema contra un estándar como PCI DSS, CIS Benchmarks o ISO 27000",
        "q": "¿Qué es el escaneo de línea base de seguridad?",
        "wrong": [
          "Escanear solo en busca de CVE conocidos",
          "Probar fuerza de contraseñas en cuentas de usuario",
          "Medir qué tan rápido responde la red al tráfico de escaneo"
        ],
        "x": "Atrapa malas configuraciones que el escaneo CVE pierde."
      },
      "76ae35dc-2103-469e-8ed1-3338d4ca58c9": {
        "a": "Angry IP Scanner y Masscan para descubrimiento, Nmap para sondear y Metasploit para validar explotabilidad, en este entorno",
        "q": "¿Qué herramientas se usan para escaneo y mapeo de red?",
        "wrong": [
          "Burp Suite, ZAP y Nikto, que sondean aplicaciones web en ejecución en busca de fallos de inyección, autenticación rota y malas configuraciones",
          "ScoutSuite, Prowler, Trivy y Checkov",
          "Atomic Red Team y Caldera"
        ],
        "x": "Maltego y Recon-ng añaden análisis de enlaces y reconocimiento OSINT."
      },
      "436f6496-8718-4f70-bf6f-863f8a413dc9": {
        "a": "Burp Suite, ZAP y Nikto para aplicaciones web; ScoutSuite, Prowler, Trivy y Checkov para nube e IaC, como comúnmente entendido",
        "q": "¿Qué herramientas escanean aplicaciones web e infraestructura en la nube?",
        "wrong": [
          "Wireshark, tcpdump y Zeek, que capturan y analizan tráfico de red para encontrar conexiones sospechosas y anomalías de protocolo",
          "MISP, OpenCTI y OTX",
          "Joe Sandbox y Cuckoo Sandbox"
        ],
        "x": "Nessus, Nuclei y OpenVAS son los escáneres generales de vulnerabilidades."
      },
      "0551b384-4f72-4ade-9e44-f0b11e7eb792": {
        "a": "Ejecutar con seguridad técnicas reales de adversario contra tus propias defensas para probar si las detecciones se activan",
        "q": "¿Qué es la simulación de ataque por brecha (BAS)?",
        "wrong": [
          "Una prueba de penetración realizada sin autorización",
          "Un escáner que solo revisa parches faltantes",
          "Una prueba de copia que restaura sistemas desde instantáneas"
        ],
        "x": "Atomic Red Team y Caldera son las herramientas BAS comunes."
      }
    },
    "summary": "Tipos de escaneo, fundamentos de CVSS y conceptos de remediación. (Dominio 2.0)",
    "title": "Conceptos básicos de escaneo de vulnerabilidades"
  },
  "cysa-siem-soar": {
    "cards": {
      "e1dd9939-afd1-4b11-87ec-398afd7912ed": {
        "a": "Enlazar eventos relacionados entre fuentes en una sola vista de incidente",
        "q": "¿Qué es la correlación de eventos en un SIEM?",
        "wrong": [
          "Comprimir eventos relacionados para ahorrar almacenamiento, en una instalación convencional",
          "Eliminar eventos más antiguos que el periodo de retención para que las búsquedas sigan rápidas y baratas",
          "Cifrar eventos antes de indexarlos, en una instalación convencional de producción, en conjunto"
        ],
        "x": "Ejemplo: inicios fallidos seguidos de un inicio exitoso y exfiltración de datos."
      },
      "f4d6637a-f0f8-4c3b-b9ca-bcb8c2731efd": {
        "a": "Lógica que dispara una alerta cuando ocurre un patrón definido de eventos, en principio",
        "q": "¿Qué es una regla de correlación?",
        "wrong": [
          "Una regla de firewall que permite o bloquea tráfico según origen, destino y puerto",
          "Un analizador que mapea registros brutos a campos, en una instalación convencional de producción, en este escenario",
          "Una regla de retención para una fuente de registros"
        ],
        "x": "Ejemplo: cinco inicios fallidos en dos minutos desde un origen."
      },
      "3c031147-602e-4832-b663-25945bfc28e1": {
        "a": "Combinar eventos similares en uno para reducir volumen de alertas",
        "q": "¿Qué es la agregación en el procesamiento SIEM?",
        "wrong": [
          "Dividir una alerta combinada en los eventos brutos separados que la produjeron",
          "Cifrar cargas útiles de eventos en reposo, como parte de la administración rutinaria",
          "Eliminar registros brutos tras analizarlos"
        ],
        "x": "Evita tormentas de alertas de eventos idénticos repetidos."
      },
      "eac2f923-42d4-468e-abc1-4160b707376a": {
        "a": "Un escenario de detección definido mapeado a una amenaza específica",
        "q": "¿Qué es un caso de uso SIEM?",
        "wrong": [
          "Un nivel de licencia que fija cuántos eventos por segundo puede ingerir el SIEM",
          "Un panel que muestra volumen de alertas por fuente, como enunciado aquí",
          "Una fuente de registros incorporada al SIEM, en despliegues típicos"
        ],
        "x": "Ejemplo: detección de viaje imposible para cuentas comprometidas."
      },
      "22698803-3740-4ab1-998e-5ba0c1f2a7b8": {
        "a": "Ajusta umbrales, añade listas de permitidos y exige eventos corroborantes adicionales",
        "q": "¿Cómo ajustas una regla de detección ruidosa?",
        "wrong": [
          "Desactivar la regla hasta que pueda reescribirse",
          "Bajar la gravedad de la regla para que se ignore",
          "Aumentar retención de registros para que la regla tenga más datos históricos con que comparar cada evento"
        ],
        "x": "Mide la tasa de falsos positivos antes y después del ajuste."
      },
      "a4b4853b-638a-4eb0-9e79-6c94ad366ca2": {
        "a": "Orquestación, automatización y respuesta de seguridad: playbooks automatizados que actúan sobre alertas",
        "q": "¿Qué es SOAR?",
        "wrong": [
          "Operaciones y respuesta de seguridad: un SIEM que bloquea tráfico en línea",
          "Una plataforma de inteligencia de amenazas para compartir IOC",
          "Un agente de endpoint que aísla hosts infectados"
        ],
        "x": "Enriquece, contiene y crea tickets sin clics manuales."
      },
      "2fb32442-2e58-45f6-9484-0594c7f60340": {
        "a": "Enriquecimiento, creación de tickets, bloqueo de IP, desactivación de cuentas y recogida de evidencia",
        "q": "¿Qué puede automatizar SOAR durante la clasificación?",
        "wrong": [
          "Decisiones finales sobre si un incidente es una brecha informable según normativas aplicables",
          "Aprobación de presupuestos y herramientas de seguridad",
          "Escribir nuevas reglas de detección desde cero"
        ],
        "x": "Los humanos aún deben aprobar acciones destructivas de alto impacto."
      },
      "52b98e5b-41cc-439f-8580-8a8d084c6b2f": {
        "a": "La condición de alerta que inicia una secuencia de acciones automatizadas",
        "q": "¿Qué es un activador de playbook SOAR?",
        "wrong": [
          "Un analista revisando manualmente la alerta y luego eligiendo qué playbook ejecutar",
          "Un trabajo programado que ejecuta el playbook cada noche, en esta arquitectura",
          "La acción final que cierra el ticket"
        ],
        "x": "Ejemplo: una alerta de phishing activa detonación de URL y búsqueda en buzón."
      },
      "1208fc30-6d8a-48dd-9a80-1745382d09f6": {
        "a": "La contención automatizada puede perturbar actividad legítima de negocio",
        "q": "¿Cuál es el riesgo principal de la respuesta SOAR totalmente automatizada?",
        "wrong": [
          "La automatización es más lenta que la clasificación manual, en condiciones operativas normales",
          "SOAR no puede integrarse con firewalls, EDR y herramientas de tickets ya en su lugar",
          "Las acciones automatizadas nunca se registran"
        ],
        "x": "Usa aprobación humana en el bucle para acciones destructivas como aislamiento de red."
      },
      "118c5b38-c03a-4370-84d2-73f8d89f1e63": {
        "a": "Comparación automática de indicadores observados contra IOC conocidos malos",
        "q": "¿Qué añade la integración de fuentes de inteligencia de amenazas a un SIEM?",
        "wrong": [
          "Línea base conductual de cada usuario y host para que desviaciones levanten una alerta",
          "Más fuentes de registros para que ingiera el SIEM, en las condiciones descritas aquí, en principio",
          "Bloqueo automático de cada IP externa"
        ],
        "x": "Las amenazas conocidas se clasifican más rápido con menos esfuerzo de analista."
      },
      "1bbfa2b8-646a-4063-950b-5d4e909bcef1": {
        "a": "Un IOC es un artefacto de compromiso como un hash o IP; un IOA es un patrón de comportamiento",
        "q": "¿Cuál es la diferencia entre un IOC y un IOA?",
        "wrong": [
          "Son términos idénticos de distintos proveedores",
          "Los IOC son patrones de comportamiento; los IOA son hashes e IP",
          "Los IOA solo aplican a tráfico de red"
        ],
        "x": "Los IOA sobreviven mejor a cambios de infraestructura atacante que los IOC."
      },
      "5b60cd9b-9817-48ed-93ee-5d5aa9bce259": {
        "a": "Estándares para compartir inteligencia de amenazas: STIX es el formato, TAXII el transporte",
        "q": "¿Qué son STIX y TAXII?",
        "wrong": [
          "STIX es el transporte; TAXII es el formato de datos",
          "Dos lenguajes de consulta SIEM",
          "Dos sistemas de puntuación para gravedad de amenazas"
        ],
        "x": "Permiten intercambio de inteligencia legible por máquina entre organizaciones."
      },
      "a286afb9-0732-4f5b-bf9e-89ef0da63db9": {
        "a": "Cuánto se guardan los registros; determina la ventana de revisión forense, en términos amplios",
        "q": "¿Qué es la retención de registros y por qué importa a los analistas?",
        "wrong": [
          "Qué tan rápido indexa el SIEM registros nuevos",
          "Cuántas fuentes de registros puede analizar el SIEM, como típicamente implementado en la práctica, sobre esta base",
          "Cuánto pueden esperar las alertas en la cola de clasificación antes de recogerse"
        ],
        "x": "El cumplimiento a menudo manda un año o más de retención."
      },
      "1e8a687e-63c9-477b-bc5a-e13e2e7723ac": {
        "a": "Eventos por segundo: la tasa de ingesta que debe manejar el SIEM",
        "q": "¿Qué es EPS en dimensionamiento SIEM?",
        "wrong": [
          "Paquetes cifrados por segundo: el volumen de tráfico TLS que debe descifrar el SIEM",
          "Endpoints por sensor en el despliegue, como práctica estándar, según el caso presentado",
          "Errores por búsqueda en el SIEM, en el escenario descrito aquí, para el sistema en cuestión"
        ],
        "x": "Licenciar EPS por debajo causa eventos descartados y puntos ciegos."
      },
      "686df9fa-82dd-490a-8cfc-11530b7ec06f": {
        "a": "Código que extrae campos de registros brutos al esquema del SIEM",
        "q": "¿Qué es un analizador en arquitectura SIEM?",
        "wrong": [
          "Una regla de correlación que enlaza eventos de varias fuentes en una sola alerta",
          "Un agente que reenvía registros desde hosts, en una instalación convencional de producción, en principio",
          "Un panel que grafica campos analizados"
        ],
        "x": "Se necesita un analizador para cada tipo de fuente de registros."
      },
      "1ad61b34-9301-4f49-ace5-6846bafe3668": {
        "a": "Un agente es software en el host que reenvía registros; la recogida sin agente hace que el SIEM tire",
        "q": "¿Cómo difieren recogida de registros con agente y sin agente?",
        "wrong": [
          "Producen telemetría idéntica",
          "La recogida sin agente siempre da datos de endpoint más ricos",
          "Los agentes solo pueden leer registros, nunca reenviarlos"
        ],
        "x": "Los agentes proporcionan telemetría de endpoint más rica."
      },
      "c325c58f-8a35-4d88-8074-672e389ebb33": {
        "a": "Análisis de comportamiento de usuarios y entidades: establecer línea base de comportamiento normal para señalar anomalías",
        "q": "¿Qué es UEBA?",
        "wrong": [
          "Automatización de copias de usuarios y endpoints",
          "Un motor de reglas que compara eventos solo contra firmas de actividad conocida mala, brevemente",
          "Un estándar de intercambio de inteligencia de amenazas"
        ],
        "x": "Eficaz contra amenazas internas y cuentas comprometidas."
      },
      "78385720-adf7-418f-be97-5281877ff50f": {
        "a": "Una lista personalizada de entidades como IP, usuarios o dominios sobre los que alertar",
        "q": "¿Qué es una lista de vigilancia en un SIEM?",
        "wrong": [
          "Una lista de aplicaciones aprobadas que los usuarios pueden ejecutar en dispositivos gestionados",
          "Una lista de alertas suprimidas tratadas como ruido, en una instalación convencional de producción, en conjunto",
          "Un calendario de próximas ventanas de parcheo"
        ],
        "x": "Útil para cuentas VIP e infraestructura conocida mala."
      },
      "b2d92fad-510d-4d42-842d-e8d3914239cc": {
        "a": "Probable toma de cuenta por fuerza bruta; fuerza restablecimiento de contraseña y revisa actividad de sesión, en este servicio",
        "q": "Escenario: el SIEM dispara «múltiples inicios VPN fallidos seguidos de un éxito desde un país nuevo». ¿Cuál es la evaluación probable?",
        "wrong": [
          "Viaje normal: el usuario está en viaje de negocios e inició sesión tras escribir mal la contraseña",
          "Un escáner de vulnerabilidades probando inicios VPN",
          "Una interrupción VPN causando fallos repetidos"
        ],
        "x": "Corrobora con lógica de viaje imposible y registros MFA."
      },
      "cff8def9-30fd-48ab-9f86-11f0661214af": {
        "a": "Aislar automáticamente el host, bloquear la IP en el perímetro, enriquecer el ticket",
        "q": "Escenario: una alerta se dispara por una IP conocida maliciosa comunicándose con una estación. ¿Cuál es la respuesta eficiente impulsada por SOAR?",
        "wrong": [
          "Cerrarla como probable falso positivo",
          "Escribir al usuario para preguntar qué hacía, luego decidir contención cuando responda",
          "Esperar al nivel 2 antes de cualquier acción, como parte de la práctica operativa estándar, en conjunto"
        ],
        "x": "La automatización maneja contención mientras el analista investiga alcance."
      },
      "f343976c-4454-46ec-965e-b41a3794fbf7": {
        "a": "Wireshark y tcpdump capturan y diseccionan tráfico; Snort y Suricata son IDS de firmas; Zeek registra conexiones, DNS y archivos",
        "q": "¿Qué herramientas analizan paquetes de red?",
        "wrong": [
          "Nessus, Nuclei y OpenVAS, que escanean hosts sistemáticamente en busca de CVE conocidos e informan parches faltantes, credenciales débiles y malas configuraciones",
          "Burp Suite, ZAP y Nikto",
          "MISP, OpenCTI y OTX"
        ],
        "x": "CyberChef decodifica y analiza cargas útiles codificadas en el navegador."
      },
      "2d71c301-5d55-45ff-b3c1-866388f39323": {
        "a": "AlienVault OTX, MISP y OpenCTI",
        "q": "¿Qué plataformas agregan inteligencia de amenazas?",
        "wrong": [
          "Wireshark, tcpdump y Zeek (la variante común)",
          "Joe Sandbox y Cuckoo Sandbox, en general",
          "AbuseIPDB, WHOIS y GEO-IP (como típicamente desplegado)"
        ],
        "x": "Alimentan indicadores y contexto al SIEM automáticamente."
      },
      "0fdd471e-38f6-4651-b463-973daddf2102": {
        "a": "Extraer cadenas, comprobar el hash en VirusTotal, comparar reglas YARA o detonarlo en un sandbox como Joe Sandbox o Cuckoo Sandbox",
        "q": "¿Cómo comprueban los analistas si un archivo es malicioso?",
        "wrong": [
          "Ejecutarlo en el portátil del analista y mirar qué pasa",
          "Comprobar solo tamaño y extensión del archivo, porque los archivos maliciosos siempre usan una extensión inusual y un tamaño sospechoso que los delata",
          "Preguntar al usuario que lo recibió si parece seguro"
        ],
        "x": "Nunca detones un archivo sospechoso en una estación de producción."
      },
      "1dd9c649-7ed0-4c3a-a76b-8362febaef83": {
        "a": "JSON y XML para API y registros, YAML para configuración y EVTX para registros de eventos de Windows",
        "q": "¿Qué formatos de archivo debe poder leer un analista SOC?",
        "wrong": [
          "Solo CSV, porque todas las herramientas de seguridad exportan CSV",
          "Solo PDF, porque los informes siempre son PDF",
          "Solo texto plano, porque los registros nunca usan formatos estructurados"
        ],
        "x": "EVTX es el formato de registro de eventos de Windows."
      },
      "2f58df54-9fe5-49c0-b0ee-1cc816451d86": {
        "a": "Una salida de IA segura, plausible y errónea, como un indicador inventado o una línea de registro que nunca existió",
        "q": "¿Qué es una alucinación de IA en operaciones de seguridad?",
        "wrong": [
          "Un modelo que se niega a responder una pregunta, quedándose en silencio en lugar de adivinar cuando no sabe la respuesta",
          "Un modelo que se ejecuta demasiado lento para ser útil en clasificación",
          "Un modelo que marca cada evento como malicioso"
        ],
        "x": "Verifica cada hallazgo asistido por IA contra la evidencia bruta."
      },
      "e2db3a44-233e-4904-be26-83d05e7d6633": {
        "a": "Qué herramientas están aprobadas, qué datos pueden pegarse en ellas y cuándo un humano debe verificar la salida",
        "q": "¿Qué deben cubrir las políticas de uso de IA en un SOC?",
        "wrong": [
          "Qué analistas pueden usar un teclado",
          "Cuántas alertas debe cerrar cada analista por hora",
          "De qué proveedor se compró el SIEM, ya que el contrato del proveedor decide qué puede automatizar el SOC"
        ],
        "x": "El cumplimiento legal o regulatorio limita qué puede enviarse a un modelo."
      },
      "6d7eb6f6-49aa-4cad-a95e-4b619750d189": {
        "a": "Las API conectan el SIEM con firewalls, EDR y tickets; los webhooks empujan eventos en tiempo real; los complementos extienden la plataforma",
        "q": "¿Cómo se integran las plataformas SOAR con otras herramientas?",
        "wrong": [
          "Enviando capturas de pantalla entre herramientas, con analistas copiando detalles de alerta de una consola a otra a mano para cada alerta",
          "No pueden integrarse; cada herramienta trabaja en aislamiento",
          "Reemplazando totalmente el SIEM"
        ],
        "x": "La integración es lo que convierte un playbook en respuesta automatizada."
      }
    },
    "summary": "Reglas de correlación, ajuste, playbooks de automatización e integración de inteligencia de amenazas. (Dominio 1.0)",
    "title": "Correlación SIEM y SOAR"
  },
  "cysa-threat-hunting": {
    "cards": {
      "69090dcc-1688-4799-940f-80a7127f57eb": {
        "a": "Búsqueda proactiva, basada en hipótesis, de amenazas que evadieron la detección automatizada",
        "q": "¿Qué es la caza de amenazas?",
        "wrong": [
          "Clasificar alertas levantadas por el SIEM",
          "Ejecutar escaneos antivirus programados",
          "Aplicar parches de proveedor a hosts vulnerables en cuanto el escaneo semanal los informa"
        ],
        "x": "Asume brecha y caza más allá de alertas existentes."
      },
      "a52b46b7-4872-45f0-8b3e-6665bab86501": {
        "a": "Una conjetura educada sobre comportamiento atacante para probar contra telemetría",
        "q": "¿Qué es una hipótesis de caza?",
        "wrong": [
          "Un incidente confirmado que espera que el equipo de contención aísle los hosts afectados",
          "Un IOC recibido de una fuente de amenazas",
          "Un requisito de cumplimiento de revisar registros, en un entorno típico de producción, en términos simples"
        ],
        "x": "Ejemplo: «los atacantes usan WMI para movimiento lateral en este entorno»."
      },
      "4b0ad78f-56e6-4caa-a8a1-3356876a2beb": {
        "a": "Hipotetizar, investigar, descubrir e informar o mejorar",
        "q": "¿Cuáles son los pasos del bucle de caza de amenazas?",
        "wrong": [
          "Detectar, contener, erradicar, recuperar, como comúnmente entendido",
          "Escanear, priorizar, parchear, verificar",
          "Recoger, normalizar, correlacionar, alertar y luego cerrar el ticket"
        ],
        "x": "Los hallazgos alimentan nuevas detecciones e hipótesis."
      },
      "541808d4-88a1-41c1-8d59-6595e0edd40a": {
        "a": "Partir de informes de amenazas y TTP conocidas de actores",
        "q": "¿Qué es la caza de amenazas impulsada por inteligencia?",
        "wrong": [
          "Buscar en telemetría valores atípicos estadísticos sin ninguna pista",
          "Revisar alertas que el SIEM ya levantó, en este servicio",
          "Escanear hosts en busca de vulnerabilidades conocidas, en este proceso"
        ],
        "x": "Mapea la cacería a técnicas MITRE ATT&CK."
      },
      "a4dd01bf-1bda-46bc-b94a-8e07316bc7d1": {
        "a": "Explorar telemetría en busca de anomalías sin pista específica de inteligencia, en el caso descrito",
        "q": "¿Qué es la caza de amenazas impulsada por datos?",
        "wrong": [
          "Partir de un informe de amenazas publicado sobre un actor nombrado y buscar las TTP conocidas de ese actor",
          "Seguir un IOC de una fuente de amenazas",
          "Revisar alertas cerradas como falsos positivos, en condiciones típicas de producción, para uso general"
        ],
        "x": "Usa agrupamiento y análisis de valores atípicos en grandes conjuntos de datos."
      },
      "5ce63b49-4083-4116-bda0-d3bd9a7b2fb8": {
        "a": "Devoluciones regulares de bajo volumen a intervalos fijos, a menudo con ligero jitter",
        "q": "¿Qué evidencia de red indica balizamiento C2?",
        "wrong": [
          "Descargas ocasionales muy grandes desde muchos hosts externos distintos en momentos aleatorios",
          "Cargas de página lentas en muchos hosts internos",
          "Ráfagas de tráfico durante ventanas de copia"
        ],
        "x": "Busca periodicidad en registros NetFlow y DNS."
      },
      "6209fb29-243c-412c-8f8c-cc28b8139fd6": {
        "a": "Subdominios largos codificados con alto volumen de consultas a dominios rara vez vistos",
        "q": "¿Cómo se ve el tunneling DNS en registros?",
        "wrong": [
          "Muchas consultas a dominios populares bien conocidos como CDN y servicios de actualización de software",
          "Solicitudes DHCP repetidas de un host",
          "Una sola consulta que devuelve NXDOMAIN"
        ],
        "x": "Los datos se exfiltran dentro de consultas DNS."
      },
      "583b2797-2fbb-4da6-894a-263b493e08bb": {
        "a": "Determinar quién habló con quién, cuándo y cuánto, sin contenido de carga útil",
        "q": "¿Para qué se usa el análisis NetFlow?",
        "wrong": [
          "Leer la carga útil completa de cada sesión para ver exactamente qué datos se enviaron y recibieron",
          "Descifrar tráfico TLS para inspección",
          "Bloquear tráfico de direcciones conocidas malas"
        ],
        "x": "Revela patrones de movimiento lateral y exfiltración."
      },
      "bb1eb4ee-8bf3-445d-94f5-e7f91c55699b": {
        "a": "Relaciones padre-hijo inesperadas, como Word generando PowerShell",
        "q": "¿Qué artefactos de endpoint sugieren inyección de procesos?",
        "wrong": [
          "Un proceso ejecutándose desde C:\\Windows\\System32, en el marco presentado",
          "Una actualización programada por el actualizador del proveedor, según los requisitos enunciados",
          "Un usuario abriendo varias hojas de cálculo a la vez, cada una iniciando una nueva instancia de Excel"
        ],
        "x": "La telemetría EDR es la fuente principal para este análisis."
      },
      "a34f854a-aa41-4870-b2af-d47cc5f82124": {
        "a": "Atacantes usando herramientas legítimas del sistema como PowerShell, WMI y PsExec para evadir detección",
        "q": "¿Qué es living-off-the-land (LotL)?",
        "wrong": [
          "Atacantes confiando solo en malware personalizado que compilaron",
          "Atacantes trabajando desde redes domésticas comprometidas",
          "Atacantes escondiéndose en regiones en la nube sin usar"
        ],
        "x": "Requiere detección basada en comportamiento en lugar de comparación de firmas."
      },
      "8d1a9322-f8ce-4825-8aeb-1e7d232bb798": {
        "a": "Return-Path, la cadena Received y resultados SPF, DKIM y DMARC",
        "q": "¿Qué encabezados de correo ayudan a investigar phishing?",
        "wrong": [
          "La línea de asunto y el nombre visible",
          "El tamaño del mensaje, los nombres de adjuntos y el encabezado Importance, en resumen",
          "Los encabezados X-Priority e Importance, como comúnmente configurado en producción, en la mayoría de instalaciones"
        ],
        "x": "Revelan suplantación y la verdadera infraestructura de envío."
      },
      "808970d0-91dc-4fca-866b-f93952f1d491": {
        "a": "Abrir con seguridad un enlace sospechoso en un sandbox para observar su comportamiento",
        "q": "¿Qué es la detonación de URL?",
        "wrong": [
          "Bloquear la URL en el proxy sin análisis, en la mayoría de despliegues reales, según el caso presentado",
          "Reescribir el enlace para que cada clic se enrute primero por el filtro del proxy web, para el entorno en cuestión",
          "Comprobar la URL solo contra una lista de reputación, como parte de operaciones diarias"
        ],
        "x": "Un paso estándar en clasificación de correo de phishing."
      },
      "c1eb11ce-845b-494f-a265-a32e07ed493a": {
        "a": "Entrada de credenciales en un dominio parecido, seguida de viaje imposible o nuevas reglas de buzón",
        "q": "¿Qué indica un compromiso de phishing exitoso?",
        "wrong": [
          "El usuario informando el correo al equipo de seguridad tras abrir la vista previa del adjunto",
          "El mensaje cayendo en la carpeta de correo no deseado",
          "Un mensaje de rebote para un destinatario"
        ],
        "x": "Revisa reglas de reenvío automático creadas por el atacante."
      },
      "ad0680d5-5ce0-4533-9c28-897fb3ee3575": {
        "a": "Creando reglas de reenvío automático o reglas que eliminan alertas de seguridad",
        "q": "¿Cómo abusan los atacantes de reglas de buzón para persistencia?",
        "wrong": [
          "Cambiando el idioma visible y la zona horaria del buzón para que las alertas lleguen a horas extrañas",
          "Añadiendo una nueva firma de correo",
          "Archivando mensajes de más de un año, como comúnmente configurado en producción, en este contexto"
        ],
        "x": "Caza reglas de bandeja recientemente creadas o modificadas tras phishing."
      },
      "5be7c40d-4bbb-42fb-bd56-b57dc1367099": {
        "a": "Encontrar malware sin archivos, código inyectado y claves de cifrado en RAM",
        "q": "¿Para qué se usa la forense de memoria?",
        "wrong": [
          "Recuperar correos eliminados del servidor de correo para que investigadores puedan leerlos",
          "Recuperar datos de cintas de copia antiguas, como típicamente implementado en la práctica, para esta red",
          "Revisar cambios de reglas de firewall"
        ],
        "x": "La memoria es volátil: captúrala antes de reiniciar."
      },
      "48546a67-8e7c-470f-85d3-104bff45ee36": {
        "a": "Recoge primero la evidencia más volátil: caché de CPU y RAM antes que disco",
        "q": "¿Qué es el orden de volatilidad?",
        "wrong": [
          "Disco primero, luego RAM, luego estado de red",
          "Copias archivadas primero, luego sistemas en vivo",
          "Cualquier orden, siempre que cada elemento se hashee"
        ],
        "x": "Reiniciar destruye la evidencia forense más valiosa."
      },
      "ba1aee99-28f3-4eba-83ff-ffbdf2f07f66": {
        "a": "Ordenar artefactos por marca de tiempo para reconstruir la secuencia de ataque",
        "q": "¿Qué es el análisis de línea de tiempo en forense?",
        "wrong": [
          "Dibujar un diagrama de red que muestra cada host que tocó el atacante",
          "Clasificar hallazgos por puntuación CVSS",
          "Listar hosts afectados alfabéticamente, como comúnmente configurado en producción, en términos simples"
        ],
        "x": "Las superlíneas de tiempo combinan marcas de disco, registro y registro del sistema."
      },
      "29939645-fe27-4049-8e5e-cda522aceb6d": {
        "a": "Recuperar archivos eliminados del espacio de disco no asignado",
        "q": "¿Qué es el tallado de archivos?",
        "wrong": [
          "Dividir una imagen de disco grande en archivos más pequeños para facilitar transferencia",
          "Cifrar una imagen de disco para transporte, para este servicio",
          "Hashear cada archivo en un disco incautado, en el caso descrito"
        ],
        "x": "Útil cuando atacantes eliminan registros o herramientas."
      },
      "906187cb-4858-4b06-a173-e4bc5c17a56a": {
        "a": "Altamente sospechoso; rundll32 es un cargador living-off-the-land común",
        "q": "Escenario: EDR muestra rundll32.exe sin línea de comando haciendo conexiones externas. ¿Cuál es la evaluación?",
        "wrong": [
          "Normal; rundll32 a menudo se ejecuta sin argumentos, en un entorno típico de producción",
          "Una actualización de controlador firmada obteniendo archivos de servidores de descarga del proveedor",
          "Un falso positivo causado por brechas de telemetría EDR, en operación diaria"
        ],
        "x": "El uso legítimo de rundll32 casi siempre tiene una línea de comando visible."
      },
      "45a1a229-d2e4-422a-827f-b76db9855d53": {
        "a": "Probable tunneling DNS o exfiltración: bloquea el dominio e inspecciona el host origen",
        "q": "Escenario: registros DNS muestran 10.000 consultas a subdominios de aspecto aleatorio de un solo dominio en una hora. ¿Cuál es la evaluación?",
        "wrong": [
          "Comportamiento CDN normal para un sitio ocupado",
          "Una impresora mal configurada reintentando búsquedas fallidas contra un dominio que ya no puede alcanzar",
          "Telemetría de Windows comprobando actualizaciones"
        ],
        "x": "El patrón de entropía y volumen es el indicador clave."
      },
      "4f34576c-5020-4d02-a55f-ddf0292a883b": {
        "a": "Sus tácticas, técnicas y procedimientos (TTP)",
        "q": "Un atacante rota dominios e IP más rápido de lo que puedes bloquearlos. Según la Pirámide del Dolor, ¿a qué debes pivotar la detección?",
        "wrong": [
          "Los hashes de archivo de su malware, ya que un hash permanece igual cada vez que se usa el mismo archivo",
          "Las direcciones de correo desde las que envían phishing, porque los atacantes rara vez cambian sus cuentas de envío",
          "Los países donde están sus servidores, ya que la infraestructura se mueve lento entre regiones"
        ],
        "x": "Las TTP cuestan mucho más al atacante cambiar que un hash o una IP, así que las detecciones construidas sobre ellas duran más."
      },
      "1f083261-0505-4ddb-8153-52ed3d1cbdd0": {
        "a": "Actualidad, relevancia y exactitud",
        "q": "¿Qué tres factores determinan la confianza en un informe de inteligencia de amenazas?",
        "wrong": [
          "Costo, proveedor y tipo de licencia, como regla",
          "Gravedad, valor del activo y disponibilidad de parche",
          "Longitud, formato y número de indicadores listados"
        ],
        "x": "Baja confianza no significa descartarlo: significa verificar antes de actuar."
      },
      "0b99526f-eb17-4723-9a5d-7db1af56d0ae": {
        "a": "Un IoC atómico es un solo hecho como un hash o IP; un IoC conductual es un patrón de actividad, a efectos prácticos",
        "q": "¿Cuál es la diferencia entre un indicador de compromiso atómico y conductual?",
        "wrong": [
          "Los IoC atómicos describen comportamiento; los IoC conductuales son hashes e IP",
          "Son lo mismo con nombres distintos",
          "Los IoC atómicos solo aplican a correo; los IoC conductuales solo a tráfico de red"
        ],
        "x": "Los indicadores atómicos expiran rápido; los conductuales duran."
      },
      "c3d54997-a3f7-474a-bd2d-2c428f1253c6": {
        "a": "Suplantación, manipulación, repudio, divulgación de información, denegación de servicio y elevación de privilegios",
        "q": "¿Qué es STRIDE en modelado de amenazas?",
        "wrong": [
          "Un lenguaje de consulta SIEM para caza de amenazas",
          "Un sistema de puntuación para gravedad de vulnerabilidades, calificando cada fallo de cero a diez como CVSS para CVE publicados",
          "Un marco para clasificar reglas de firewall"
        ],
        "x": "Recorre cada componente por las seis categorías."
      },
      "6f724b02-6b9e-44da-9bc1-ab19209084f2": {
        "a": "Compromiso de correo empresarial: verifícalo primero por un segundo canal",
        "q": "Un oficial de finanzas recibe una solicitud urgente de transferencia que parece venir del CEO, pero el reply-to es un dominio parecido. ¿Qué es esto y cuál es la comprobación clave?",
        "wrong": [
          "Un ataque de credential stuffing: el atacante prueba contraseñas robadas de otra brecha",
          "Un ataque watering-hole: el atacante comprometió un sitio web que el equipo de finanzas visita a diario",
          "Un ataque de envenenamiento de caché DNS: el atacante alteró registros DNS para que el correo del CEO vaya a él"
        ],
        "x": "El nombre visible coincide con el ejecutivo, pero el dominio reply-to lo delata."
      },
      "937c30a3-e408-4a19-9c02-ff2564e07e47": {
        "a": "Registra defensivamente los dominios parecidos obvios y supervisa los recién registrados",
        "q": "Dominios parecidos a tu marca siguen apareciendo, como rnicrosoft.com. ¿Qué práctica defensiva contrarresta el typosquatting?",
        "wrong": [
          "Bloquear todas las consultas DNS externas para que ningún empleado pueda alcanzar un dominio parecido por error",
          "Rotar el nombre de dominio real de la empresa cada trimestre para que los parecidos queden obsoletos rápido, en lo principal",
          "Desactivar acortadores de URL en correo, ya que ocultan el destino real tras un enlace confiable"
        ],
        "x": "No puedes impedir que otros registren dominios, pero puedes poseer las variantes obvias."
      }
    },
    "summary": "Hipótesis de caza y técnicas de análisis de red, endpoints y correo electrónico. (Dominio 1.0)",
    "title": "Caza de amenazas y análisis de telemetría"
  },
  "cysa-vuln-management": {
    "cards": {
      "f598948a-be45-4d8c-8412-d828e1196a8a": {
        "a": "El Sistema de Puntuación de Predicción de Explotación: la probabilidad estimada de que una vulnerabilidad sea explotada en los próximos 30 días, como regla general",
        "q": "¿Qué es EPSS?",
        "wrong": [
          "Una puntuación de gravedad de 0,0 a 10,0 que NIST asigna a cada CVE según su impacto y vector de ataque",
          "El catálogo de CISA de fallos explotados activamente",
          "Un estándar para compartir código de explotación entre proveedores"
        ],
        "x": "Prioriza fallos con EPSS alto sobre fallos con CVSS alto sin actividad de explotación."
      },
      "a8445ec3-1452-4570-9617-0a8da884b7d7": {
        "a": "Mide gravedad, no probabilidad de explotación ni contexto del activo",
        "q": "¿Por qué CVSS solo es insuficiente para priorización?",
        "wrong": [
          "Las puntuaciones CVSS las asignan proveedores y son demasiado a menudo erróneas para confiar",
          "CVSS solo cubre fallos de sistema operativo",
          "CVSS no puede calcularse sin proveedor, en una instalación convencional de producción, para este diseño"
        ],
        "x": "Combina CVSS con EPSS, estado KEV y criticidad del activo."
      },
      "3fc62439-96a4-4c28-9f54-e2e248f329ae": {
        "a": "La lista de vulnerabilidades conocidas por ser explotadas activamente en circulación, en una instalación típica",
        "q": "¿Qué es el catálogo KEV de CISA?",
        "wrong": [
          "Una lista de productos certificados seguros por CISA, en una instalación convencional de producción, en este caso",
          "La base completa del NIST de CVE con puntuaciones",
          "Una lista de fallos con mayor probabilidad predicha de explotación en los próximos 30 días"
        ],
        "x": "Las agencias federales de EE. UU. deben remediar entradas KEV en plazos vinculantes."
      },
      "cd67e524-95f3-4f73-b521-ac06a2f1449c": {
        "a": "Remedia primero el fallo listado en KEV: explotación conocida supera gravedad teórica",
        "q": "¿Cómo priorizas un CVSS 9,8 sin explotación conocida frente a un CVSS 7,5 listado en KEV?",
        "wrong": [
          "El 9,8 primero: mayor gravedad siempre gana",
          "El CVE publicado primero",
          "Ambos juntos en la próxima ventana de mantenimiento programada, ya que cualquiera podría explotarse"
        ],
        "x": "Riesgo iguala probabilidad por impacto, no solo puntuación."
      },
      "17b08e55-acbe-474a-8ffe-11a7a8a7cb7f": {
        "a": "La remediación corrige la causa raíz; la mitigación reduce exposición; la aceptación documenta formalmente el riesgo",
        "q": "¿Cómo difieren remediación, mitigación y aceptación?",
        "wrong": [
          "Son sinónimos de corregir el fallo",
          "La mitigación corrige la causa raíz; la remediación reduce exposición",
          "Aceptación significa cerrar el hallazgo sin registro"
        ],
        "x": "La elección depende de viabilidad, costo y apetito de riesgo."
      },
      "3f16851c-58f5-43ec-938c-26512f5eb272": {
        "a": "Cuando no existe parche o el sistema aún no puede parchearse, como equipo heredado",
        "q": "¿Cuándo se prefiere mitigación sobre remediación?",
        "wrong": [
          "Cada vez que la puntuación CVSS está bajo 7,0",
          "Cada vez que un parche está disponible pero sin probar",
          "Cada vez que el propietario del activo preferiría no reiniciar el servidor en horario laboral"
        ],
        "x": "Despliega controles compensatorios hasta que la remediación sea posible."
      },
      "d63d0e52-b96b-4ea7-ba15-2a84c345f51c": {
        "a": "Segmentación de red, firmas IPS o acceso restringido alrededor del sistema vulnerable",
        "q": "¿Qué es un control compensatorio para un servidor imposible de parchear?",
        "wrong": [
          "Elevar la prioridad del hallazgo en el escáner para que el propietario del servidor lo parchee antes",
          "Ejecutar el escáner más a menudo en ese servidor",
          "Marcar el hallazgo como falso positivo"
        ],
        "x": "Documéntalo en la excepción de riesgo con fecha de expiración."
      },
      "813b21c1-39fb-41f8-92ae-a0f4f4d684fd": {
        "a": "Confirmar que un hallazgo del escáner es real y explotable antes de actuar",
        "q": "¿Qué es la validación de vulnerabilidad?",
        "wrong": [
          "Ejecutar el mismo escaneo una segunda vez",
          "Pedir al proveedor que confirme si el fallo existe antes de cualquier trabajo adicional",
          "Comprobar la puntuación CVSS en la NVD"
        ],
        "x": "La validación elimina falsos positivos antes de que empiece el trabajo de remediación."
      },
      "3c05a582-3145-4dd8-9008-423aca430296": {
        "a": "Valida explotabilidad y encuentra puntos ciegos del escáner",
        "q": "¿Qué papel desempeña la prueba de penetración en gestión de vulnerabilidades?",
        "wrong": [
          "Reemplaza el escaneo de vulnerabilidades para sistemas orientados a internet",
          "Solo se necesita para auditorías de cumplimiento, para este despliegue",
          "Produce puntuaciones CVSS para cada hallazgo, en una instalación típica"
        ],
        "x": "La prueba de penetración complementa el escaneo; no lo reemplaza."
      },
      "c0a6e818-8594-45ad-ae24-16847898df05": {
        "a": "Ciclos continuos de descubrimiento, priorización y remediación",
        "q": "¿Qué es la gestión continua de vulnerabilidades?",
        "wrong": [
          "Un escaneo completo al año antes de la auditoría, como parte de la práctica operativa estándar",
          "Escanear solo servidores recién desplegados",
          "Una prueba de penetración anual de sistemas clave, seguida de un sprint de remediación"
        ],
        "x": "Los programas modernos escanean continuamente, no anualmente."
      },
      "c0c20574-e090-4620-a5ca-6caf0a2665db": {
        "a": "Ponderar vulnerabilidades por inteligencia activa de amenazas relevante para tu sector",
        "q": "¿Qué es la priorización informada por amenazas?",
        "wrong": [
          "Clasificar hallazgos solo por puntuación base CVSS",
          "Parchear primero los CVE más antiguos",
          "Parchear solo fallos que el propio proveedor califica críticos, en orden de publicación"
        ],
        "x": "Ejemplo: priorizar CVE que grupos de ransomware están explotando actualmente."
      },
      "fa3ff5e4-c5f8-425e-8d7e-efd6bbd34774": {
        "a": "Un plazo para corregir vulnerabilidades basado en gravedad, como críticos en 15 días",
        "q": "¿Qué es un SLA de remediación?",
        "wrong": [
          "Un acuerdo de proveedor para tiempos de respuesta de soporte y disponibilidad de la herramienta de escaneo",
          "Una garantía de disponibilidad para el servicio de escaneo",
          "Una póliza de ciberseguro que cubre vulnerabilidades"
        ],
        "x": "El cumplimiento de SLA se sigue como métrica central de seguridad."
      },
      "16af055b-580f-41e1-876e-965ddf1d6894": {
        "a": "Solicitud, evaluación de riesgo, aprobación del propietario, fecha de expiración y revisión periódica",
        "q": "¿Qué es un flujo de excepción de vulnerabilidad?",
        "wrong": [
          "Marcar un hallazgo como falso positivo en el escáner para que ya no aparezca en informes",
          "Mover el host fuera del alcance del escaneo",
          "Levantar una solicitud de cambio para parchear el host, en una instalación convencional de producción, como regla general"
        ],
        "x": "Las excepciones deben expirar; si no, el riesgo aceptado se acumula en silencio."
      },
      "8006e601-5c17-4321-99f4-5d29f97aa8a6": {
        "a": "El riesgo aceptado se acumula hasta convertirse en material de brecha",
        "q": "¿Cuál es el riesgo de excepciones de vulnerabilidad indefinidas?",
        "wrong": [
          "Los escáneres dejan de informar hosts exceptuados, en esta plataforma",
          "Los auditores rechazan cualquier excepción de más de un año, para este diseño",
          "Los proveedores dejan de publicar parches para sistemas con excepción aceptada"
        ],
        "x": "Revisa excepciones al menos trimestralmente."
      },
      "abdf364c-f9fd-458d-a695-e65d82254e9c": {
        "a": "Sistemas que divergen gradualmente de sus líneas base seguras con el tiempo",
        "q": "¿Qué es la deriva de configuración?",
        "wrong": [
          "Latencia de red creciente entre sitios",
          "Malware que cambia ajustes del sistema al azar, en operación rutinaria",
          "Desfase de reloj entre servidores y controlador de dominio que rompe autenticación Kerberos"
        ],
        "x": "El escaneo de cumplimiento detecta deriva entre auditorías."
      },
      "d3565e6a-91b6-486d-a9bc-f76420400e5f": {
        "a": "Los escaneos autenticados encuentran parches faltantes y malas configuraciones; los no autenticados encuentran servicios expuestos, en condiciones operativas ordinarias",
        "q": "¿Por qué ejecutar escaneos autenticados y no autenticados?",
        "wrong": [
          "Los escaneos no autenticados son requeridos por ley; los autenticados son opcionales",
          "Producen resultados idénticos, así que uno es respaldo",
          "Los escaneos autenticados encuentran servicios expuestos; los no autenticados encuentran parches faltantes"
        ],
        "x": "Cada uno muestra una vista distinta de la superficie de ataque."
      },
      "7764e23d-11f7-4c02-8df3-46545fa7eea1": {
        "a": "Parchea primero hosts orientados a internet, luego hosts internos ordenados por EPSS, estado KEV y criticidad del activo",
        "q": "Escenario: un escáner marca Log4Shell en 200 hosts, la inteligencia de amenazas muestra explotación activa y 10 hosts están orientados a internet. ¿Cuál es el orden de prioridad?",
        "wrong": [
          "Los 200 hosts simultáneamente en una ventana de cambio",
          "Hosts internos primero, porque guardan datos sensibles, luego los orientados a internet",
          "Hosts ordenados alfabéticamente por nombre"
        ],
        "x": "Exposición más explotabilidad impulsa el orden, no listas alfabéticas."
      },
      "a479d4cb-f1aa-48f0-985f-7a2f4df036d2": {
        "a": "Un canal oficial para que investigadores informen fallos al proveedor",
        "q": "¿Qué es un programa de divulgación de vulnerabilidades?",
        "wrong": [
          "Un programa que paga a investigadores por cada informe válido, para esta red",
          "Una lista pública de vulnerabilidades que el proveedor ya parcheó en versiones publicadas",
          "El calendario de un proveedor para actualizaciones mensuales de seguridad, para esta plataforma"
        ],
        "x": "Es distinto de una recompensa por errores, que paga por informes."
      },
      "c34b8c5c-30cf-465e-8bdf-da7b23b4d2d3": {
        "a": "El informante y el proveedor acuerdan el momento, para que una corrección pueda salir antes de que los detalles sean públicos",
        "q": "¿Qué es la divulgación coordinada de vulnerabilidades?",
        "wrong": [
          "El investigador publica el fallo y una explotación funcional inmediatamente para que usuarios puedan protegerse",
          "El proveedor mantiene el fallo secreto indefinidamente",
          "Los detalles van solo a agencias gubernamentales, nunca al público, en las condiciones descritas aquí, en este proceso"
        ],
        "x": "Protege usuarios durante la ventana entre descubrimiento y parcheo."
      },
      "4b328754-cbf9-4b6d-8bfd-94a08f35aeb9": {
        "a": "Tiempo medio de remediación por gravedad, porcentaje de críticos pasado SLA y cobertura de escaneo",
        "q": "¿Qué métricas muestran salud del programa de vulnerabilidades?",
        "wrong": [
          "El número de herramientas de escaneo con licencia y el número de complementos que cada una tiene habilitados, en este contexto",
          "El número total de hallazgos por escaneo",
          "El número de analistas en el equipo"
        ],
        "x": "Informa tendencias en el tiempo, no solo conteos brutos."
      },
      "7a815e77-753e-4e41-9774-31bb15d0e5c7": {
        "a": "Administrativos (políticas, procedimientos, formación), técnicos (firewalls, cifrado, controles de acceso) y físicos (cerraduras, insignias, guardias), en la práctica",
        "q": "¿Cuáles son los tres tipos de controles de seguridad?",
        "wrong": [
          "Preventivos, detectivos y correctivos solamente, que describen qué hace un control en lugar de qué tipo de control es, así que pierden la distinción de tipo",
          "Hardware, software y red solamente",
          "Interno, externo y nube solamente"
        ],
        "x": "Un programa de vulnerabilidades usa los tres tipos."
      },
      "513fb92b-e9f0-4092-a3cd-11da4d188496": {
        "a": "Preventiva, detectiva, reactiva y correctiva",
        "q": "¿Cuáles son las cuatro funciones de control?",
        "wrong": [
          "Aceptar, transferir, evitar y mitigar, en este escenario",
          "Escanear, priorizar, parchear y verificar, para la mayoría de cargas",
          "Identificar, proteger, detectar y responder, en uso normal"
        ],
        "x": "El parche es preventivo, el escaneo es detectivo, la firma IPS es reactiva, la reconstrucción es correctiva."
      },
      "adadb1f6-3fb0-403d-99db-d70d1336ea0d": {
        "a": "El riesgo inherente es el riesgo antes de controles; el riesgo residual es lo que queda después de controles",
        "q": "¿Cuál es la diferencia entre riesgo inherente y riesgo residual?",
        "wrong": [
          "Son la misma medida, solo calculada en distintos momentos del ciclo de auditoría, en realidad",
          "El riesgo inherente es el riesgo después de controles; el riesgo residual es el riesgo antes de ellos, en resumen",
          "El riesgo residual siempre es cero una vez que un control está en su lugar"
        ],
        "x": "El apetito de riesgo es cuánto riesgo está dispuesta a aceptar la organización."
      },
      "b9748228-ffc7-43da-9855-030a0b3bc076": {
        "a": "Aceptar, transferir, evitar y mitigar",
        "q": "¿Cuáles son las cuatro estrategias de gestión de riesgo?",
        "wrong": [
          "Escanear, parchear, verificar e informar, en conjunto",
          "Prevenir, detectar, responder y recuperar, por este medio",
          "Identificar, evaluar, tratar e ignorar, en efecto"
        ],
        "x": "Aceptar significa tomar el riesgo a sabiendas, con propietario y expiración."
      },
      "b4d07b16-4bfb-45df-b637-e54ac46b0854": {
        "a": "SAST lee código fuente en busca de fallos antes de ejecutarse; DAST sondea la aplicación en ejecución",
        "q": "¿Cómo difieren SAST y DAST?",
        "wrong": [
          "SAST sondea la aplicación en ejecución por la red mientras DAST lee el código fuente en busca de fallos antes de ejecutarse",
          "SAST es para redes; DAST es para endpoints",
          "Son la misma técnica con dos nombres"
        ],
        "x": "Ambos alimentan gestión de vulnerabilidades desde el lado de aplicación."
      },
      "f6e0c903-d1ad-4476-bdc3-cc65a9a89db0": {
        "a": "Una lista de cada componente y versión en un software, construida por análisis de composición de software (SCA)",
        "q": "¿Qué es una lista de materiales de software (SBOM)?",
        "wrong": [
          "Una factura de proveedor por licencias de software",
          "Una lista de vulnerabilidades en una sola entrada CVE",
          "Un informe de cuántas líneas de código tiene una aplicación"
        ],
        "x": "Cuando llegue el próximo Log4Shell, una SBOM responde en minutos si estás afectado."
      }
    },
    "summary": "EPSS, KEV, priorización basada en riesgo y flujos de remediación. (Dominio 2.0)",
    "title": "Priorización y respuesta a vulnerabilidades"
  },
  "cysa-incident-response": {
    "cards": {
      "7ab6c1c8-3561-4d7d-b7c6-3cc8a0aae513": {
        "a": "Preparación; Detección y análisis; Contención, erradicación y recuperación; Actividad posterior al incidente, en esta configuración",
        "q": "¿Cuáles son las fases clásicas de respuesta a incidentes del NIST SP 800-61 Rev. 2?",
        "wrong": [
          "Identificar; Proteger; Detectar; Responder; Recuperar",
          "Preparación; Identificación; Contención; Erradicación; Recuperación; Lecciones",
          "Detección; Respuesta; Mitigación; Informes; Recuperación; Remediación; Lecciones"
        ],
        "x": "El ciclo de la Rev. 2 sigue siendo el modelo que siguen la mayoría de los planes de respuesta. El SP 800-61 Rev. 3 (abril de 2025) lo sustituyó y mapea la respuesta a incidentes a las funciones del NIST CSF 2.0."
      },
      "b89b0b75-d89a-4331-8fab-ffba822e6ff5": {
        "a": "Construir el equipo de respuesta, herramientas, playbooks y planes de comunicación, en uso normal",
        "q": "¿Qué ocurre durante la fase de preparación?",
        "wrong": [
          "Aislar el primer equipo comprometido y tomar una imagen de memoria antes que nada, siguiendo el proceso documentado para este tipo de alerta",
          "Escribir el informe posterior al incidente",
          "Notificar a los reguladores de la brecha, en condiciones operativas ordinarias, con este enfoque, en las condiciones operativas habituales del servicio"
        ],
        "x": "Los ejercicios de mesa validan la preparación antes de un incidente real."
      },
      "03295e1d-f7c2-487c-a6e5-18e65978ac14": {
        "a": "Contenerlo: aislar el equipo de la red de inmediato",
        "q": "¿Cuál es la primera prioridad cuando se confirma ransomware en un equipo?",
        "wrong": [
          "Restaurar el equipo desde la última copia buena conocida enseguida",
          "Apagar el equipo para detener el cifrado, como se describe comúnmente",
          "Ejecutar un escaneo antivirus completo en el equipo, en despliegues típicos"
        ],
        "x": "Detén la propagación lateral antes de empezar el análisis detallado."
      },
      "c9ddad72-24ee-4979-ab95-980c43306ca7": {
        "a": "La contención a corto plazo aísla la amenaza ahora; la de largo plazo ofrece sistemas temporales limpios",
        "q": "¿Cuál es la diferencia entre contención a corto y largo plazo?",
        "wrong": [
          "La de corto plazo restaura desde copia; la de largo plazo reconstruye la red, en la configuración descrita aquí",
          "La de corto plazo es para malware; la de largo plazo para amenazas internas, según el procedimiento vigente en el equipo",
          "La de corto plazo espera la evidencia; la de largo plazo aísla el equipo, en el marco del programa de seguridad vigente"
        ],
        "x": "Equilibra detener la propagación frente a la interrupción del negocio."
      },
      "aa51bdd0-6fac-4fc1-9ee6-8b984a843c00": {
        "a": "Eliminar toda presencia del atacante: malware, puertas traseras y mecanismos de persistencia",
        "q": "¿Qué es la erradicación en respuesta a incidentes?",
        "wrong": [
          "Aislar el equipo de la red, siguiendo el proceso documentado para este tipo de alerta, en el entorno de producción afectado por el incidente",
          "Restaurar datos y sistemas desde copias buenas conocidas para que el negocio opere de nuevo, como prevé el plan de respuesta de la organización",
          "Reiniciar el servidor para limpiar la memoria, en las condiciones operativas habituales del servicio"
        ],
        "x": "Verifica la erradicación con escaneos limpios antes de la recuperación."
      },
      "91d93a0c-819b-4240-bb39-88a425b6e7dd": {
        "a": "Restaurar los sistemas a la operación normal desde copias o imágenes buenas conocidas",
        "q": "¿Qué es la recuperación en respuesta a incidentes?",
        "wrong": [
          "Eliminar todo malware, puertas traseras y mecanismos de persistencia que dejó el atacante",
          "Aislar los sistemas afectados",
          "Revisar qué salió mal y por qué"
        ],
        "x": "Monitorea de cerca la reinfección después de la recuperación."
      },
      "804e6e5c-3dcf-4bc3-8ca2-2add1c571b7c": {
        "a": "Análisis sin culpas de qué ocurrió y cómo mejorar personas, proceso y tecnología",
        "q": "¿Cuál es el propósito de la revisión de lecciones aprendidas posterior al incidente?",
        "wrong": [
          "Identificar qué empleado causó el incidente",
          "Decidir si notificar a los clientes",
          "Calcular el costo del incidente para refacturarlo a la unidad de negocio responsable"
        ],
        "x": "Los hallazgos alimentan actualizaciones de playbooks y controles."
      },
      "7e162b04-cce9-4d46-845e-925ec25b99f6": {
        "a": "La recopilación y el análisis científicos de evidencia digital",
        "q": "¿Qué es el análisis forense digital?",
        "wrong": [
          "Restaurar sistemas comprometidos al servicio, en operación rutinaria",
          "Buscar en la telemetría amenazas que evadieron la detección automatizada",
          "Probar sistemas en busca de fallos explotables, en condiciones operativas ordinarias"
        ],
        "x": "La metodología preserva la admisibilidad de la evidencia."
      },
      "6fee8c08-7e54-4eaa-9afc-49c88cbbcb2d": {
        "a": "La cadena de custodia: el registro documentado de quién manipuló la evidencia, cuándo y cómo; los huecos pueden hacer la evidencia inadmisible en tribunales",
        "q": "La evidencia cambia de manos tres veces durante una investigación, pero nadie registra las transferencias. ¿Qué se rompe y cuál es la consecuencia?",
        "wrong": [
          "La ruta que el atacante tomó por la red",
          "El orden en que debe recopilarse la evidencia: la RAM volátil primero y el disco al final, así que el registro de transferencia importa menos que el orden de recopilación",
          "La lista de sistemas en el alcance de la investigación y quién es dueño de cada uno"
        ],
        "x": "Se requiere una cadena ininterrumpida para que la evidencia sea admisible."
      },
      "1b1e31d9-7c34-434d-b726-8b2b9d25a9e6": {
        "a": "Una copia bit a bit del medio de almacenamiento usada para análisis",
        "q": "¿Qué es una imagen forense?",
        "wrong": [
          "Una copia completa del sistema tomada por la herramienta de copia en su horario normal",
          "Una copia lógica solo de los archivos del usuario, para este sistema",
          "Una captura de pantalla del sistema en marcha, para esta aplicación"
        ],
        "x": "El medio original permanece intacto y con hash."
      },
      "6eea01da-c02e-4044-97f1-c211585d357d": {
        "a": "Hardware o software que impide cualquier escritura en el medio de evidencia",
        "q": "¿Qué hace el bloqueo de escritura en forense?",
        "wrong": [
          "Un ajuste que acelera la creación de imagen saltando el paso de verificación de hash",
          "Cifra la copia de evidencia para transporte, como parte de la administración rutinaria",
          "Borra el disco destino antes de la imagen, en condiciones normales"
        ],
        "x": "Preserva la integridad del hash de la evidencia original."
      },
      "195ebbdb-c9e4-4643-8c44-fd2310f19a53": {
        "a": "Proteger el privilegio, gestionar obligaciones de notificación de brechas y servir de enlace con las fuerzas del orden",
        "q": "¿Cuál es el papel del asesor legal en respuesta a incidentes?",
        "wrong": [
          "Escribir las reglas de cortafuegos que bloquean al atacante",
          "Analizar la muestra de malware",
          "Liderar la contención técnica"
        ],
        "x": "Involucra a legal temprano en incidentes significativos."
      },
      "9a6e4551-1b54-4251-aa62-d96c6da51b62": {
        "a": "El análisis forense quiere sistemas congelados; el negocio los quiere restaurados rápidamente",
        "q": "¿Cuál es la tensión entre preservar evidencia y continuidad del negocio?",
        "wrong": [
          "No hay ninguna una vez que existen copias de seguridad",
          "El análisis forense siempre tiene prioridad sobre las operaciones, sin importar cuánto estén caídos los sistemas",
          "El negocio siempre decide sin el plan de respuesta, en las condiciones descritas aquí, en este caso"
        ],
        "x": "Criterios predefinidos en el plan de respuesta resuelven el conflicto."
      },
      "5369d830-237c-4ae2-90e8-46a3081b414c": {
        "a": "Revocar sesiones y claves de acceso, bloquear acceso API e instantánea de recursos para forense, como se despliega normalmente",
        "q": "¿Cómo contienes una cuenta en la nube comprometida?",
        "wrong": [
          "Eliminar la cuenta y cada recurso en ella para que el atacante pierda acceso de inmediato",
          "Restablecer solo la contraseña de consola",
          "Esperar a que el proveedor detecte el abuso"
        ],
        "x": "La contención en la nube suele ser más rápida que en sitio."
      },
      "0bd897ee-6a1b-4da3-994e-d12f2e4a10f5": {
        "a": "Una brecha es la adquisición no autorizada confirmada de datos",
        "q": "¿Cuál es la diferencia entre un incidente y una brecha?",
        "wrong": [
          "Son el mismo término",
          "Cualquier incidente con malware es una brecha, en esta red, en la configuración descrita aquí",
          "Un incidente siempre requiere notificación; una brecha no, según el procedimiento vigente en el equipo"
        ],
        "x": "La determinación de brecha activa las leyes de notificación."
      },
      "dafd25a6-97b1-439c-bb91-d470743dfb0c": {
        "a": "Generalmente evitar la atribución definitiva; concentrarse en TTP y remediación",
        "q": "¿Deben los analistas hacer atribución de ataques?",
        "wrong": [
          "Siempre atribuir primero, porque quién es el atacante decide los pasos de contención",
          "Siempre nombrar el país sospechado en el informe, para fines prácticos, en el entorno de producción afectado por el incidente",
          "Solo las fuerzas del orden pueden mirar las TTP, conforme a las prácticas establecidas para este tipo de situación"
        ],
        "x": "La atribución es difícil y rara vez cambia la respuesta."
      },
      "81984ebc-0421-4f1f-a651-b7c105495bc4": {
        "a": "Un espacio o canal de coordinación centralizado con roles definidos durante incidentes mayores, como se entiende comúnmente",
        "q": "¿Qué es una sala de guerra (war room) en respuesta a incidentes?",
        "wrong": [
          "El piso normal de monitoreo diario del SOC donde los analistas de nivel 1 trabajan la cola",
          "El centro de datos donde están los servidores afectados",
          "Un sandbox para detonar muestras de malware"
        ],
        "x": "Mantiene las comunicaciones estructuradas bajo presión."
      },
      "a4729dba-b8c9-48e2-a6dc-74b24159de71": {
        "a": "Una firma externa de respuesta a incidentes precontratada para apoyo de refuerzo",
        "q": "¿Qué es un contrato de respuesta a incidentes (IR retainer)?",
        "wrong": [
          "Una tarifa anual pagada a asesoría legal externa, como se configura comúnmente en producción",
          "Un deducible de seguro cibernético",
          "Una suscripción a un feed comercial de inteligencia de amenazas para el SOC"
        ],
        "x": "Es mucho más rápido que procurar ayuda en plena crisis."
      },
      "6f6e647c-5458-46ba-a7b4-6c902e1fb21f": {
        "a": "Tratar como posible BEC más compromiso: aislar el equipo, revisar reglas del buzón",
        "q": "Escenario: el EDR pone en cuarentena malware en una estación de finanzas, y el usuario reporta instrucciones extrañas de transferencia. ¿Cuáles son los próximos pasos?",
        "wrong": [
          "Recrear la imagen de la estación, ya que el EDR puso el malware en cuarentena, y cerrar el ticket",
          "Tratar la solicitud de transferencia como no relacionada",
          "Aprobar la transferencia y monitorear la cuenta"
        ],
        "x": "Correlaciona telemetría de endpoint y correo antes de decidir el alcance."
      },
      "3f3cea2a-f9db-4d6e-9cd7-19958b3e05e0": {
        "a": "Probable exfiltración en curso: contener el equipo y preservar el archivo como evidencia",
        "q": "Escenario: los registros muestran datos preparados en un zip en un servidor con una gran transferencia saliente a las 2 a. m. ¿Cuál es la fase y la acción?",
        "wrong": [
          "Eliminar el zip para que los datos no puedan salir",
          "Esperar al horario laboral para que TI confirme si la transferencia era una tarea de copia programada",
          "Reiniciar el servidor para detener la transferencia"
        ],
        "x": "No elimines los datos preparados; son evidencia."
      },
      "6bd7827e-b37f-469b-ae1e-9671f4e4cf6c": {
        "a": "Un ejercicio de mesa conversa un escenario alrededor de una mesa; una simulación hace que el equipo trabaje realmente el incidente en un entorno controlado",
        "q": "¿Cómo difieren los ejercicios de mesa y las simulaciones?",
        "wrong": [
          "Un ejercicio de mesa es un incidente real; una simulación es un plan escrito",
          "Las simulaciones son solo para ejecutivos; los de mesa solo para analistas",
          "Son el mismo ejercicio con dos nombres"
        ],
        "x": "Ambos prueban quién decide, quién comunica y si los playbooks se sostienen."
      },
      "3bab63f9-76ae-43e1-bd2e-976c6816ab05": {
        "a": "Preservar datos relevantes cuando un litigio o acción regulatoria es posible, deteniendo borrado, rotación o sobrescritura normales, en principio",
        "q": "¿Qué es una retención legal (legal hold) en respuesta a incidentes?",
        "wrong": [
          "Una orden judicial que detiene el trabajo del equipo de respuesta",
          "Un horario de copias que guarda datos 90 días, que preserva copias pero no detiene el borrado y rotación normales de la evidencia original",
          "Una política que borra registros tras 30 días"
        ],
        "x": "La validación de integridad por hash prueba que nada cambió en el medio."
      },
      "b83b3f82-f184-4c68-a001-37ffa8c98b2d": {
        "a": "Solo tras verificar que la amenaza desapareció",
        "q": "¿Cuándo puede liberarse un sistema del aislamiento?",
        "wrong": [
          "En cuanto empieza la contención, para no interrumpir el negocio",
          "Tras 24 horas, sin importar la verificación, en esencia",
          "Solo tras publicarse el informe posterior al incidente"
        ],
        "x": "Un equipo liberado demasiado pronto es una reinfección esperando ocurrir."
      },
      "a0390064-4074-4e4e-aa8e-51a19a763052": {
        "a": "Preguntar por qué ocurrió el incidente, no solo qué ocurrió",
        "q": "¿Qué es el análisis de causa raíz (RCA) en respuesta a incidentes?",
        "wrong": [
          "Listar cada equipo que el atacante tocó, conforme a las prácticas establecidas para este tipo de situación",
          "Calcular el costo del incidente",
          "Escribir el comunicado de prensa sobre la brecha, en el entorno de producción afectado por el incidente"
        ],
        "x": "El desarrollo de acciones correctivas convierte la respuesta en cambios con responsables y plazos."
      }
    },
    "summary": "Fases de respuesta a incidentes, contención y recuperación, forense digital y consideraciones legales. (Dominio 3.0)",
    "title": "Respuesta a incidentes y forense"
  },
  "cysa-attack-frameworks": {
    "cards": {
      "7a3682e2-a67f-4c6e-827a-b152c155a1b9": {
        "a": "Una base de conocimiento de tácticas, técnicas y procedimientos de adversarios",
        "q": "¿Qué es MITRE ATT&CK?",
        "wrong": [
          "Un sistema de puntuación que califica la gravedad de vulnerabilidades de 0 a 10",
          "Una lista de los riesgos de aplicaciones web más críticos, en una configuración de producción convencional, en principio",
          "Un catálogo de contramedidas defensivas"
        ],
        "x": "Los analistas mapean detecciones e incidentes a sus ID de técnicas."
      },
      "4efb7109-dbdc-4380-a785-9042cf17107e": {
        "a": "Táctica = objetivo del adversario; técnica = cómo se logra; procedimiento = implementación de un actor específico (la forma convencional)",
        "q": "¿Cuál es la diferencia entre táctica, técnica y procedimiento en ATT&CK?",
        "wrong": [
          "Son sinónimos usados indistintamente",
          "Una táctica es una herramienta; una técnica es un objetivo; un procedimiento es una política",
          "Una táctica es un comando único; un procedimiento es toda una campaña"
        ],
        "x": "Ejemplo: Persistencia (táctica) vía claves Run del registro (técnica)."
      },
      "86c716eb-7e03-4978-acc6-33b02f25fc7e": {
        "a": "Reconocimiento, weaponization, entrega, explotación, instalación, comando y control, y acciones sobre los objetivos, en el caso presente",
        "q": "¿Cuáles son las fases de la cyber kill chain?",
        "wrong": [
          "Reconocimiento, acceso inicial, ejecución, persistencia, exfiltración",
          "Identificar, proteger, detectar, responder, recuperar",
          "Preparación, detección, contención, erradicación, recuperación"
        ],
        "x": "Romper cualquier eslabón detiene el ataque."
      },
      "dbe02f13-d6b2-4366-b544-0ff23b497f0e": {
        "a": "Es no lineal y mucho más granular",
        "q": "¿Cómo mejora ATT&CK la kill chain para los analistas?",
        "wrong": [
          "Es más simple, con menos etapas que aprender",
          "Reemplaza todo otro modelo, incluida la kill chain",
          "Cubre solo malware, no operadores humanos"
        ],
        "x": "La kill chain es un modelo útil pero demasiado rígido sola."
      },
      "1c2be9a5-c2c5-4f7f-ad8d-7f01dceede80": {
        "a": "Un marco que vincula adversario, capacidad, infraestructura y víctima con pivoteo analítico",
        "q": "¿Qué es el modelo diamante de análisis de intrusiones?",
        "wrong": [
          "Un modelo que descompone cada intrusión en tácticas, técnicas y procedimientos, con un ID para cada uno",
          "Un modelo lineal de siete etapas de una intrusión",
          "Un modelo de puntuación de confianza de inteligencia"
        ],
        "x": "Pivotar entre vértices enriquece las investigaciones."
      },
      "ec5e42e5-0415-447b-bc66-bf28b5306461": {
        "a": "Acceso a credenciales (Credential Access)",
        "q": "¿Qué táctica ATT&CK cubre el volcado de credenciales como el acceso a LSASS?",
        "wrong": [
          "Escalación de privilegios",
          "Descubrimiento",
          "Evasión de defensas (como se usa comúnmente)"
        ],
        "x": "La técnica T1003 cubre el volcado de credenciales del sistema operativo."
      },
      "db15b4a2-d4f2-44af-ae87-1ce84ea27882": {
        "a": "Persistencia",
        "q": "¿Qué táctica ATT&CK cubre las tareas programadas usadas para persistencia?",
        "wrong": [
          "Descubrimiento (la forma estándar)",
          "Recopilación (la forma habitual)",
          "Comando y control"
        ],
        "x": "La técnica T1053 (Scheduled Task/Job) aparece bajo Ejecución, Persistencia y Escalación de privilegios; usada para sobrevivir reinicios, es Persistencia."
      },
      "5168e634-2f79-40c2-8858-4b638e9c3d56": {
        "a": "Técnicas que los adversarios usan para moverse por el entorno, como PsExec, RDP y WMI",
        "q": "¿Qué es el movimiento lateral en ATT&CK?",
        "wrong": [
          "Técnicas para obtener el primer punto de apoyo",
          "Técnicas para elevar privilegios en un solo equipo, como explotar un controlador vulnerable",
          "Técnicas para mantener acceso tras un reinicio"
        ],
        "x": "Detéctalo vía uso anómalo de protocolos de administración."
      },
      "55d10221-8c6e-4cd1-a7dc-3923a2c8668c": {
        "a": "Técnicas que los adversarios usan para evitar detección, como ofuscación y desactivar herramientas de seguridad",
        "q": "¿Qué es la evasión de defensas en ATT&CK?",
        "wrong": [
          "Técnicas para mantener acceso entre reinicios",
          "Técnicas para mapear el entorno",
          "Técnicas para sacar datos recopilados de la red, como transferencia a almacenamiento en la nube"
        ],
        "x": "Los ataques sin archivos viven principalmente en esta táctica."
      },
      "b79f411c-5597-4d15-aafe-aef8f6d0600a": {
        "a": "Técnicas para robar datos, como transferencia automatizada, exfiltración sobre C2",
        "q": "¿Qué es la exfiltración en ATT&CK?",
        "wrong": [
          "Técnicas para reunir y preparar datos antes de moverlos, como archivar archivos, siguiendo el proceso documentado para este tipo de alerta",
          "Técnicas para cifrar datos por rescate, conforme a las prácticas establecidas para este tipo de situación",
          "Técnicas para moverse entre equipos internos, en el entorno de producción afectado por el incidente"
        ],
        "x": "DLP y monitoreo de salida la contrarrestan."
      },
      "4cfd06f9-6fe0-495d-9ce6-0fb1ef806eab": {
        "a": "Las técnicas usadas para obtener el primer punto de apoyo, como phishing, exploits o cuentas válidas, en la práctica",
        "q": "¿Qué es el acceso inicial en ATT&CK?",
        "wrong": [
          "La primera técnica observada en cualquier alerta",
          "Técnicas para escanear y perfilar a la víctima desde fuera antes de cualquier compromiso, en este caso",
          "Técnicas para mantener acceso tras el descubrimiento"
        ],
        "x": "Endurecer el correo y parchear sistemas expuestos a internet lo cortan."
      },
      "a2037aab-89a6-44c7-8462-d2cd488153d8": {
        "a": "Técnicas para obtener permisos de nivel superior, como explotación o manipulación de tokens",
        "q": "¿Qué es la escalación de privilegios en ATT&CK?",
        "wrong": [
          "Técnicas para moverse a otro equipo",
          "Técnicas para evitar detección",
          "Técnicas para leer credenciales guardadas, como volcar LSASS o almacenes de contraseñas del navegador, de esta forma"
        ],
        "x": "El privilegio mínimo limita el radio de impacto."
      },
      "3c0ce9e3-c4f1-44c4-8478-a436eb8390c9": {
        "a": "Vincula cada detección a ID específicos de táctica y técnica",
        "q": "¿Cómo mapeas un caso de uso SIEM a ATT&CK?",
        "wrong": [
          "Mapea solo por nombre de producto del proveedor, en la situación descrita",
          "Mapea cada regla a un CVE en su lugar",
          "El mapeo ocurre automáticamente en cada SIEM una vez habilitadas las detecciones"
        ],
        "x": "El mapeo revela brechas de cobertura en el programa de detección."
      },
      "80d4fcb5-f181-4500-b4dd-a051bc87af92": {
        "a": "Visualizar cobertura de técnicas entre defensas como mapas de calor",
        "q": "¿Para qué se usa ATT&CK Navigator?",
        "wrong": [
          "Buscar en el sitio de ATT&CK un ID de técnica y su descripción, siguiendo el proceso documentado para este tipo de alerta",
          "Ejecutar simulaciones de ataque contra equipos, en este despliegue, en las condiciones operativas habituales del servicio",
          "Generar reglas de detección automáticamente, en una configuración de producción convencional"
        ],
        "x": "Muestra madurez de detección por técnica."
      },
      "ddf6bf9f-d4ca-4d31-b059-4dab50da7f6f": {
        "a": "Priorizar controles contra las TTP más relevantes para tu sector y panorama de amenazas",
        "q": "¿Qué es la defensa informada por amenazas?",
        "wrong": [
          "Comprar una herramienta para cada técnica ATT&CK",
          "Parchear cada CVE crítico primero",
          "Seguir una lista de cumplimiento control por control, en el orden en que el marco los lista"
        ],
        "x": "Combina inteligencia de amenazas con mapeo ATT&CK."
      },
      "fce47c0e-849e-476d-bb02-c723c78b8361": {
        "a": "Las TTP describen comportamiento del atacante, que cambia lentamente; los IOC son artefactos que los atacantes rotan rápido, como se implementa típicamente en la práctica",
        "q": "¿Por qué las detecciones basadas en TTP son más duraderas que las basadas en IOC?",
        "wrong": [
          "Los IOC nunca cambian, así que son menos confiables",
          "Los IOC describen comportamiento, que cambia lentamente; las TTP son artefactos que los atacantes rotan rápido",
          "No hay diferencia en la práctica"
        ],
        "x": "Las detecciones conductuales envejecen mucho mejor que listas de bloqueo de hash o IP."
      },
      "6204abdc-81f6-4d77-804b-9ffd6b66a26b": {
        "a": "Las cuentas válidas colapsan entrega y explotación; el movimiento WMI y la preparación pertenecen a acciones sobre los objetivos, como se implementa típicamente",
        "q": "Escenario: un atacante usó credenciales VPN válidas, se movió vía WMI, luego preparó datos para robo. ¿Qué fases de kill chain aplican?",
        "wrong": [
          "Solo reconocimiento",
          "Solo weaponization e instalación, porque el atacante trajo herramientas e instaló persistencia",
          "Ninguna, porque credenciales válidas no son un ataque"
        ],
        "x": "La kill chain lineal encaja mal: las credenciales válidas saltan weaponization e instalación. ATT&CK lo describe más precisamente como Acceso inicial (T1078 Valid Accounts), Movimiento lateral y Recopilación (T1074 Data Staged)."
      },
      "4628102f-83dc-4694-8f05-3c6170496e2a": {
        "a": "Una base de conocimiento de técnicas defensivas mapeadas contra TTP ofensivas",
        "q": "¿Qué es MITRE D3FEND en relación con ATT&CK?",
        "wrong": [
          "Un conjunto ofensivo que ejecuta automáticamente técnicas ATT&CK contra una red de prueba",
          "Un marco de cumplimiento para auditorías SOC",
          "Un sistema de puntuación de cobertura de detección, como se configura comúnmente en producción, en esta red"
        ],
        "x": "Guía la selección de contramedidas para técnicas observadas."
      },
      "01deda82-5b82-4c99-8151-44960733ad49": {
        "a": "Simular las TTP de un actor de amenaza específico para probar controles defensivos",
        "q": "¿Qué es un ejercicio de emulación de adversarios?",
        "wrong": [
          "Un ataque real de un adversario desconocido, como parte de la práctica operativa estándar, en este contexto",
          "Una auditoría anual de cumplimiento que comprueba si los controles están documentados",
          "Una prueba de restauración de sistemas de copia"
        ],
        "x": "Una actividad de equipo morado que une equipos rojo y azul."
      },
      "b759d6fa-6ade-4d63-93d9-8f6a33c77e3a": {
        "a": "Estandariza informes y revela brechas sistémicas de detección",
        "q": "¿Por qué mapear incidentes a ATT&CK después de la respuesta?",
        "wrong": [
          "Es un requisito legal tras una brecha, por regla general",
          "Reemplaza el informe escrito del incidente, como se configura comúnmente",
          "Asigna responsabilidad al equipo cuya detección perdió el ataque"
        ],
        "x": "El mapeo alimenta mejoras de ingeniería de detección."
      }
    },
    "summary": "MITRE ATT&CK, la cadena de destrucción cibernética y el modelo de diamante. (Dominio 3.0)",
    "title": "Marcos de ataque y defensa informada por amenazas"
  },
  "cysa-reporting": {
    "cards": {
      "fd4bab56-6837-4ffe-a2f3-80cadb4ec2a9": {
        "a": "Impacto de negocio, alcance, acciones tomadas y próximos pasos, sin jerga técnica",
        "q": "¿Qué pertenece a un resumen ejecutivo de incidente?",
        "wrong": [
          "Extractos completos de registros y listas de indicadores",
          "Hashes de archivos y el análisis de malware",
          "El registro de turno del analista y la lista completa de indicadores de compromiso, con hashes, en términos simples"
        ],
        "x": "Los ejecutivos necesitan decisiones, no capturas de paquetes."
      },
      "23a44ce3-9fa5-4b4b-bb36-fa1ebe6e16d9": {
        "a": "Como métricas de tendencia que muestran eficiencia de detección y respuesta en el tiempo",
        "q": "¿Cómo se usan MTTD y MTTR en informes?",
        "wrong": [
          "Como instantáneas únicas en el informe anual, nunca con tendencia mes a mes",
          "Solo en la auditoría anual",
          "Como medidas de velocidad de copia"
        ],
        "x": "Tendencias que mejoran demuestran valor del programa a la dirección."
      },
      "5a82b637-e2dc-4c05-a0d6-6265cfe56336": {
        "a": "Cuánto tiempo permanecen abiertas las vulnerabilidades más allá de su SLA de remediación, en términos simples",
        "q": "¿Qué es una métrica de envejecimiento de vulnerabilidades?",
        "wrong": [
          "Qué edad tienen los complementos del escáner, en una configuración de producción convencional, bajo este modelo",
          "Cuánto tiempo lleva cada activo en servicio desde su primer despliegue en producción",
          "Cuánto desde el último escaneo completo"
        ],
        "x": "Muestra disciplina de remediación, no solo conteos de escaneo."
      },
      "dbc946f1-639b-41a2-a470-4d205f3e0c09": {
        "a": "El porcentaje de activos escaneados durante el período",
        "q": "¿Qué es la cobertura de escaneo como métrica?",
        "wrong": [
          "El número de hallazgos por activo escaneado, en la práctica",
          "La proporción de hallazgos corregidos dentro del SLA, como se diseñó",
          "La parte de escaneos programados completados sin errores ni tiempos de espera"
        ],
        "x": "Los activos sin escanear son puntos ciegos del programa."
      },
      "006b78fc-1532-4f35-8299-af3a8a41c4ca": {
        "a": "Las métricas miden actividad; los KPI vinculan mediciones a objetivos de negocio, en términos generales",
        "q": "¿Cómo difieren las métricas de los KPI?",
        "wrong": [
          "Son idénticos, ambos miden actividad",
          "Los KPI miden actividad; las métricas la vinculan a objetivos de negocio",
          "Las métricas son solo para ingenieros; los KPI solo para auditores"
        ],
        "x": "«Vulnerabilidades críticas remediadas dentro del SLA» es un KPI."
      },
      "54e21ce0-cb53-4ba8-8ed9-851e89b1a487": {
        "a": "Ejecutivos, legal, relaciones públicas, TI, RR. HH., clientes y reguladores",
        "q": "¿Quiénes son las partes interesadas en respuesta a incidentes?",
        "wrong": [
          "El SOC, operaciones TI y el proveedor de seguridad, conforme a las prácticas establecidas para este tipo de situación",
          "Solo ejecutivos y la junta, en la configuración descrita aquí, según el procedimiento vigente en el equipo",
          "Solo legal y el regulador, en el marco del programa de seguridad vigente, como prevé el plan de respuesta de la organización"
        ],
        "x": "Un plan de comunicaciones predefinido cubre cada audiencia."
      },
      "9b8a72cc-515e-4de6-b114-e149aff7c647": {
        "a": "Un plan que define quién se entera de qué, cuándo y por quién durante un incidente",
        "q": "¿Qué es una matriz de comunicación a partes interesadas?",
        "wrong": [
          "Un organigrama del equipo de seguridad",
          "Una tabla RACI que muestra quién es responsable de cada paso del programa de vulnerabilidades",
          "Una lista de contactos en el ISP del atacante"
        ],
        "x": "Evita filtraciones, rumores y mensajes confusos."
      },
      "5e746969-c56c-4974-9522-ad6e8f3497aa": {
        "a": "Qué ocurrió, los tipos de datos afectados, pasos tomados e información de contacto",
        "q": "¿Qué debe incluir una notificación de brecha?",
        "wrong": [
          "La identidad, ubicación y motivo sospechados del atacante, según determinó la investigación",
          "Los registros técnicos completos de la intrusión",
          "Los nombres de los analistas que respondieron"
        ],
        "x": "Plazos y requisitos de contenido varían según la regulación."
      },
      "9bb52791-c189-4178-ab9f-5b9e827ffc36": {
        "a": "Las autoridades de control deben notificarse dentro de las 72 horas de conocer una brecha, en condiciones estándar",
        "q": "¿Qué es la regla de 72 horas del GDPR?",
        "wrong": [
          "Las personas afectadas deben ser informadas dentro de 72 horas en cada caso",
          "Las brechas deben resolverse por completo dentro de 72 horas",
          "Los registros deben guardarse 72 horas tras una brecha"
        ],
        "x": "Las personas afectadas se notifican cuando hay alto riesgo para ellas."
      },
      "6a9f330d-08e5-4f32-b624-4daf5b2986c0": {
        "a": "El asesor legal dirigiendo la investigación para que los hallazgos estén protegidos",
        "q": "¿Qué es el privilegio abogado-cliente en respuesta a incidentes?",
        "wrong": [
          "Cifrar el informe del incidente",
          "Un acuerdo de confidencialidad firmado por cada respondedor",
          "Una política de RR. HH. sobre cómo los empleados deben manejar hallazgos confidenciales de investigación"
        ],
        "x": "Involucra al asesor temprano en incidentes significativos."
      },
      "da62f589-219e-4f17-9f0b-645cd8de4873": {
        "a": "Un análisis posterior al incidente sin culpas con acciones asignadas",
        "q": "¿Qué es un informe de lecciones aprendidas?",
        "wrong": [
          "Un registro de quién causó el incidente, en condiciones operativas ordinarias, en muchos casos",
          "Un comunicado de prensa sobre el incidente",
          "La factura e informe de tiempo de la firma externa de respuesta bajo contrato"
        ],
        "x": "Cada mejora recibe un responsable y un plazo."
      },
      "8bc2b34a-205a-411e-b970-ad70220b727c": {
        "a": "Empezar por riesgo e impacto de negocio, usando analogías y visuales",
        "q": "¿Cómo deben presentarse los hallazgos técnicos a audiencias no técnicas?",
        "wrong": [
          "Presentar los registros crudos para que nada se pierda, en las condiciones descritas aquí",
          "Mostrar las capturas de paquetes y volcados hexadecimales",
          "Usar términos técnicos precisos y detalle completo, para que nada en los hallazgos sea ambiguo"
        ],
        "x": "Evita la sopa de siglas; traduce el detalle técnico en decisiones."
      },
      "4f61e053-acee-4f1c-a911-aa9771b53665": {
        "a": "Descripción, gravedad, responsable, plan de remediación y plazo",
        "q": "¿Qué contiene una entrada de registro de riesgo para una vulnerabilidad?",
        "wrong": [
          "El nombre del escáner, fecha de escaneo y la salida cruda del complemento para el equipo",
          "Solo el número CVE",
          "La salida completa del escaneo para el equipo, en una configuración de producción convencional, para uso general"
        ],
        "x": "Crea responsabilidad por cada riesgo aceptado o abierto."
      },
      "7159bbe0-224d-4265-95f9-d05abfa9e6eb": {
        "a": "PCI DSS, HIPAA, SOC 2 e ISO 27001",
        "q": "¿Qué marcos de cumplimiento requieren informes de gestión de vulnerabilidades?",
        "wrong": [
          "Ninguno; los marcos dejan los informes a la organización",
          "Solo regulaciones fiscales nacionales (la variante común)",
          "Solo marcos para agencias gubernamentales"
        ],
        "x": "Requieren evidencia de un proceso continuo y documentado."
      },
      "fe1302c7-5ccc-43f8-a380-d93d3f89f336": {
        "a": "Un informe de incidente cubre línea de tiempo e impacto de negocio; un informe forense detalla evidencia técnica",
        "q": "¿Cómo difieren un informe de incidente y un informe forense?",
        "wrong": [
          "Son el mismo documento con títulos distintos",
          "Un informe forense se escribe para la prensa",
          "Un informe de incidente contiene solo evidencia técnica"
        ],
        "x": "Sirven a audiencias y propósitos distintos."
      },
      "1956b4e0-eca9-4895-930d-68954d54c2d2": {
        "a": "Refuerza controles efectivos y reconoce buenas acciones del equipo",
        "q": "¿Por qué documentar «lo que salió bien» en revisiones posteriores al incidente?",
        "wrong": [
          "No se necesita, porque solo debe revisarse lo que falló, en la configuración descrita aquí",
          "Los auditores lo requieren para certificación, según el procedimiento vigente en el equipo",
          "Reemplaza la lista de acciones"
        ],
        "x": "Revisiones equilibradas construyen una cultura de seguridad más fuerte."
      },
      "5f222cde-ed1a-4e4a-80f6-350316e27c8f": {
        "a": "Mostrar volumen de alertas, tasa de verdaderos positivos y MTTR en el tiempo, en este entorno",
        "q": "¿Qué son los informes de tendencia en métricas SOC?",
        "wrong": [
          "Un pronóstico de ataques del próximo trimestre, en una configuración de producción convencional, en este caso",
          "El conteo de alertas de un solo mes",
          "Una clasificación de analistas individuales por número de tickets cerrados este mes"
        ],
        "x": "Las tendencias justifican decisiones de personal, herramientas y presupuesto."
      },
      "e9bf471d-c5d1-4498-b523-a4c15236a920": {
        "a": "Con encuadre de riesgo: principales riesgos, estado de mitigación y tendencias, nunca afirmaciones absolutas",
        "q": "Escenario: la junta pregunta «¿estamos seguros?» ¿Cómo debe responder el analista?",
        "wrong": [
          "«Sí, cumplimos cada marco»",
          "«No; nada puede asegurarse»",
          "Mostrar a la junta el conteo de conexiones bloqueadas del cortafuegos como prueba de cuántos ataques se detienen"
        ],
        "x": "«Seguro» no es un estado; la gestión de riesgo es la respuesta honesta."
      },
      "ed9677ec-1478-4804-85e5-dda95cf454d7": {
        "a": "Declaraciones públicas coordinadas y fácticas hechas tras la remediación, preparadas con relaciones públicas y legal",
        "q": "¿Qué es la comunicación de divulgación responsable?",
        "wrong": [
          "Publicar detalles técnicos e indicadores en cuanto se encuentra el fallo, antes de la corrección",
          "No decir nada públicamente para evitar responsabilidad",
          "Declaraciones emitidas por el SOC sin relaciones públicas ni legal"
        ],
        "x": "Controla la narrativa en vez de dejar que se propaguen rumores."
      },
      "f24ae772-3b9c-4783-8aab-73dfc29945a0": {
        "a": "Investigaciones abiertas, acciones pendientes y elementos a vigilar",
        "q": "¿Qué debe incluir una nota de entrega de turno SOC?",
        "wrong": [
          "La opinión personal del analista sobre cada caso abierto, en el marco del programa de seguridad vigente",
          "Un conteo de alertas cerradas en el turno, como prevé el plan de respuesta de la organización",
          "El pedido de almuerzo del próximo turno, en las condiciones operativas habituales del servicio"
        ],
        "x": "Buenas entregas evitan incidentes abandonados entre turnos."
      },
      "e9d71f6b-aa85-4f78-8c80-297854751146": {
        "a": "Una clasificación de unidades de negocio o sistemas por su exposición a vulnerabilidades",
        "q": "¿Qué es un tablero de riesgo en informes de vulnerabilidades?",
        "wrong": [
          "Una lista de cada CVE jamás publicado, en el marco del programa de seguridad vigente, como prevé el plan de respuesta de la organización",
          "Un certificado de que un sistema no tiene vulnerabilidades, conforme a las prácticas establecidas para este tipo de situación",
          "Una puntuación de qué tan rápido corre el escáner, en la configuración descrita aquí, según el procedimiento vigente en el equipo"
        ],
        "x": "Los tableros convierten hallazgos crudos en una comparación sobre la que la dirección puede actuar."
      },
      "a2273dc9-73f3-4304-b182-424b07c7f5fa": {
        "a": "Acuerdos contractuales, gobernanza organizacional, interrupción de procesos de negocio, degradación de funcionalidad, sistemas heredados o propietarios, y disponibilidad de parches, para la mayoría de cargas",
        "q": "¿Qué son los inhibidores de remediación?",
        "wrong": [
          "Una falta de interés del equipo de seguridad, que deja hallazgos abiertos meses porque nadie quiere ser dueño del trabajo de parcheo ni perseguir a los dueños de sistemas por una fecha",
          "Demasiados analistas en el programa de vulnerabilidades",
          "Escáneres que corren demasiado seguido"
        ],
        "x": "Nombrar el inhibidor convierte «no corregido» de excusa en riesgo gestionado."
      },
      "ff0abab3-fff1-4a2a-8d73-db3968e370d2": {
        "a": "Lo aprendido sobre el adversario, compartido para que el próximo turno y la próxima detección se beneficien",
        "q": "¿Qué es un informe interno de inteligencia de amenazas?",
        "wrong": [
          "Un comunicado de prensa público sobre el incidente",
          "Una factura del proveedor por el feed de amenazas",
          "Una lista de cada empleado que hizo clic en un enlace de phishing"
        ],
        "x": "Convierte lecciones del incidente en orientación de detección."
      },
      "931cb893-cbc9-459f-82c1-58cb05226acb": {
        "a": "Cuánto tardan los incidentes desde la detección hasta el cierre",
        "q": "¿Qué es el tiempo medio de cierre (MTTC)?",
        "wrong": [
          "Cuánto tarda cerrar la oficina del SOC cada noche",
          "Cuánto permanece una vulnerabilidad en la cola del escáner, en el marco del programa de seguridad vigente",
          "Cuánto tardan las copias en completarse, para este fin, como prevé el plan de respuesta de la organización"
        ],
        "x": "Síguelo junto a MTTD, MTTR y tiempo medio de remediación."
      },
      "0c2ce9bf-0a8b-44c1-817b-18e70d2d2d1e": {
        "a": "Si la capa humana está mejorando, como muestran menos clics en phishing simulado en el tiempo",
        "q": "¿Qué mide la tasa de clics de campañas de phishing?",
        "wrong": [
          "Qué tan rápido la puerta de correo bloquea spam, en el entorno de producción afectado por el incidente",
          "Cuántos correos de phishing recibe el SOC cada día, siguiendo el proceso documentado para este tipo de alerta",
          "Cuánto tardan los analistas en clasificar informes de phishing, en las condiciones operativas habituales del servicio"
        ],
        "x": "Es una métrica de informe, no una puntuación de castigo."
      }
    },
    "summary": "Métricas de seguridad, comunicación ejecutiva e informes de cumplimiento. (Dominio 4.0)",
    "title": "Informes y comunicación con interesados"
  }
};
