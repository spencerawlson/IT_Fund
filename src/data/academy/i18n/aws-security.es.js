// Traducción es (español neutro, registro « tú ») de los mazos AWS
// Security awss-threat-detect … awss-monitor-analyze (5 mazos, 67
// tarjetas, sin rompecabezas) — tramo de tarjetas del 2026-12-22,
// que acompaña las lecciones AWS Security traducidas (5/10).
// FUENTE DE AUTORÍA ÚNICAMENTE: leída por
// scripts/export-content.mjs vía cardsI18n.js; nunca importar desde
// el código de la aplicación (las respuestas premium no deben
// entrar en el paquete público). Regla del UUID compartido: cada
// traducción cubre el UUID inglés de la misma tarjeta (el progreso
// se clavea por UUID), nunca un UUID nuevo ni un rev aumentado.
// Comandos, código y siglas quedan en inglés. Rangos de longitud de
// la respuesta correcta casi uniformes, dentro de la guarda
// 20–30 % del exportador. Títulos y resúmenes tomados del tramo
// catálogo.
// Authoring source only — exporter-read; shared-UUID overlays, see cardsI18n.js.
export default {
  "awss-threat-detect": {
    "cards": {
      "5ad98b17-ccda-47ed-b246-718f71e75b20": {
        "a": "Eventos de gestión de CloudTrail, VPC Flow Logs y registros de consultas DNS",
        "q": "¿Qué fuentes de registros analiza GuardDuty sin ningún agente instalado?",
        "wrong": [
          "Registros de sistema operativo y aplicaciones recopilados por el agente CloudWatch en cada instancia",
          "Solo VPC Flow Logs de subredes donde están habilitados, de esta forma",
          "Resultados de escaneo de Inspector e instantáneas de AWS Config, en una configuración convencional"
        ],
        "x": "GuardDuty no usa agentes; consume registros que AWS ya recopila."
      },
      "aebff3d4-030b-45b9-9a5d-221eede21cbf": {
        "a": "Aislar la instancia reemplazando su grupo de seguridad por uno que deniegue todo el tráfico, luego instantánea para forense",
        "q": "Un hallazgo de GuardDuty reporta una instancia EC2 comunicándose con un dominio malicioso conocido. ¿Cuál es el primer paso de contención recomendado?",
        "wrong": [
          "Terminar la instancia de inmediato para que la amenaza desaparezca",
          "Reiniciar la instancia para limpiar lo que haya en memoria, rotar las claves IAM que usa, luego devolverla al servicio",
          "Suprimir el tipo de hallazgo para que la alerta deje de repetirse"
        ],
        "x": "La contención antes de la erradicación preserva evidencia y detiene el movimiento lateral. Nota que las conexiones rastreadas existentes pueden sobrevivir a un cambio de grupo de seguridad, así que suele añadirse una NACL que deniega todo en una subred de aislamiento."
      },
      "6c51c721-2f6a-4022-a9ab-2f1017c2942a": {
        "a": "Agregar hallazgos de seguridad de GuardDuty, Inspector, Macie y asociados en el formato estándar ASFF",
        "q": "¿Cuál es el propósito principal de AWS Security Hub?",
        "wrong": [
          "Detectar amenazas él mismo ejecutando su propio análisis sobre CloudTrail, VPC Flow Logs y registros DNS en cada cuenta",
          "Detectar amenazas él mismo analizando CloudTrail y registros de flujo",
          "Reemplazar CloudTrail como registro central de actividad API"
        ],
        "x": "Una consola para postura; no detecta amenazas por sí mismo."
      },
      "dc40ff93-d26f-42ab-88dc-7ec6a9883e0c": {
        "a": "Amazon Macie",
        "q": "¿Qué servicio usa aprendizaje automático para descubrir PII y PHI en buckets S3?",
        "wrong": [
          "Amazon Detective",
          "AWS Config (en este despliegue)",
          "Amazon Inspector"
        ],
        "x": "Macie escanea objetos S3 y clasifica tipos de datos sensibles."
      },
      "96ea8b67-aaaa-4734-a6be-b7d17a9d5c3c": {
        "a": "No: GuardDuty es regional y debe habilitarse en cada región",
        "q": "GuardDuty está habilitado en una región. ¿Protege recursos en otras regiones?",
        "wrong": [
          "Sí, es un servicio global como IAM, en condiciones típicas de producción",
          "Sí, pero solo para instancias EC2 en otras regiones, bajo los supuestos habituales",
          "No, y GuardDuty no puede habilitarse entre regiones o cuentas centralmente"
        ],
        "x": "La mayoría de servicios de seguridad son regionales; habilítalos donde operes. Organizations con un administrador delegado puede habilitar GuardDuty centralmente entre cuentas y regiones."
      },
      "cfb287f2-db17-4eb2-b0a4-c0171ca47860": {
        "a": "Credenciales potencialmente comprometidas usadas desde un lugar inusual o con un patrón inusual",
        "q": "¿Qué indica típicamente un hallazgo GuardDuty de gravedad «alta» para IAM (por ejemplo llamadas API anómalas)?",
        "wrong": [
          "Un grupo de seguridad que deja un puerto de gestión abierto a internet, así que los escáneres siguen sondeando la instancia",
          "Actividad normal de administrador durante una ventana de cambio",
          "Una clave de acceso que pasó su fecha de rotación"
        ],
        "x": "Trata los hallazgos IAM como compromiso de credenciales hasta demostrar lo contrario."
      },
      "7a839d74-cdc5-46a8-81c5-87f524358a78": {
        "a": "Construye grafos visuales de entidades que vinculan hallazgos de GuardDuty con usuarios, roles y direcciones IP en el tiempo",
        "q": "¿Cómo ayuda Amazon Detective durante la respuesta a incidentes?",
        "wrong": [
          "Pone en cuarentena las instancias afectadas automáticamente y las mantiene aisladas mientras los respondedores investigan",
          "Rota las credenciales usadas en el hallazgo",
          "Bloquea las direcciones IP del atacante en el borde del VPC"
        ],
        "x": "Detective responde «qué más tocó este actor» sin correlación manual de registros."
      },
      "7d43fe03-2b47-473f-a7bf-78c4ea6a482f": {
        "a": "Un hallazgo es un evento de detección único; una perspectiva es una colección agrupada de hallazgos relacionados",
        "q": "¿Cuál es la diferencia entre un hallazgo de GuardDuty y una perspectiva de Security Hub?",
        "wrong": [
          "Son dos nombres para el mismo objeto",
          "Un hallazgo es una nota manual que añade un analista; una perspectiva es la detección automática levantada por GuardDuty",
          "Una perspectiva es un registro crudo; un hallazgo lo resume, en un entorno típico de producción, en conjunto"
        ],
        "x": "Las perspectivas ayudan a priorizar, por ejemplo todos los hallazgos vinculados a una instancia."
      },
      "0924c34d-1218-4b5c-98c9-2c8431640ae6": {
        "a": "S3 Protection, un plan de protección opcional sobre la detección fundamental, en conjunto",
        "q": "¿Qué plan de protección GuardDuty cubre eventos de datos S3 (llamadas API a nivel de objeto)?",
        "wrong": [
          "Detección fundamental de amenazas, que siempre analiza cada evento de datos S3 sin cargo extra",
          "EC2 Runtime Monitoring",
          "RDS Protection"
        ],
        "x": "S3 Protection analiza eventos de datos S3 de CloudTrail. Se activa por defecto cuando GuardDuty se habilita primero, pero es un plan separado que puede deshabilitarse, así que compruébalo en cada cuenta."
      },
      "68664c77-3487-4fc3-b856-6c131dcdd41f": {
        "a": "Habilitar GuardDuty en cada región vía Organizations con una cuenta de administrador delegado",
        "q": "Una empresa necesita detección de amenazas centralizada en 50 cuentas AWS. ¿Cuál es el mejor enfoque?",
        "wrong": [
          "Habilitar GuardDuty solo en la cuenta de gestión",
          "Crear un rol entre cuentas en cada cuenta y que analistas revisen la consola de cada cuenta por turnos",
          "Confiar solo en CloudTrail con una consulta Athena semanal, en condiciones típicas de producción, en operación rutinaria"
        ],
        "x": "El administrador delegado da un solo panel sin malabares de roles entre cuentas."
      },
      "3c7adc93-ff2e-49b1-8fa6-11c0d7c3a25f": {
        "a": "Un esquema común que normaliza hallazgos de cada producto integrado",
        "q": "¿Qué significa que los hallazgos de Security Hub usen el formato ASFF?",
        "wrong": [
          "Los hallazgos se cifran con una clave ASFF, así que solo herramientas con esa clave pueden leerlos o recalificarlos",
          "Solo hallazgos nativos de AWS pueden importarse a Security Hub, como parte de operaciones diarias",
          "ASFF es un lenguaje de políticas que reemplaza condiciones IAM, en el caso descrito"
        ],
        "x": "AWS Security Finding Format da a cada hallazgo los mismos campos de gravedad, recursos y remediación, para que automatización y SIEM analicen cualquier hallazgo uniformemente."
      },
      "bb1d49c8-12c8-472a-af28-0150cbede73d": {
        "a": "Cifrar el bucket por defecto y bloquear el acceso con políticas y Block Public Access",
        "q": "Macie reporta un bucket con números de identificación nacional sin cifrar. ¿Qué dos acciones deben seguir?",
        "wrong": [
          "Eliminar el bucket de inmediato para que nadie copie los datos, en las condiciones descritas aquí, en este diseño",
          "Mover los objetos a S3 Glacier Deep Archive, donde no pueden leerse sin una solicitud de restauración primero",
          "Suprimir el hallazgo y revisarlo en la próxima auditoría, como se implementa típicamente en la práctica, en este caso"
        ],
        "x": "Remedia la exposición, luego protege la clase de datos en adelante."
      }
    },
    "summary": "Fundamentos de GuardDuty, Security Hub y Macie. (Dominio 1.0)",
    "title": "Servicios de detección de amenazas"
  },
  "awss-logging": {
    "cards": {
      "d46e279e-1ef4-4dc2-b1db-8bcbb98be8fd": {
        "a": "Los eventos de gestión registran llamadas del plano de control; los eventos de datos registran llamadas del plano de datos como acceso a objetos S3, en este sistema",
        "q": "¿Cuál es la diferencia entre eventos de gestión y eventos de datos de CloudTrail?",
        "wrong": [
          "Son los mismos eventos guardados en dos lugares",
          "Los eventos de datos son gratis; los de gestión se cobran por evento",
          "Los eventos de gestión existen solo en regiones AWS GovCloud"
        ],
        "x": "La primera copia de eventos de gestión es gratis; los eventos de datos (acceso a objetos S3, invocaciones Lambda) son de alto volumen y se cobran, así que habilítalos selectivamente en recursos sensibles."
      },
      "5c55297a-1e4d-4824-ba63-c52bcb392a37": {
        "a": "Una cuenta dedicada y bloqueada de archivo de registros con MFA Delete y acceso de escritura restringido",
        "q": "¿Dónde deben guardarse los registros CloudTrail para evitar manipulación por un administrador comprometido?",
        "wrong": [
          "En la misma cuenta que las cargas de trabajo, para que cada equipo vea el rastro de los recursos que gestiona",
          "En las instancias EC2 que generaron la actividad",
          "En un grupo CloudWatch Logs en cada cuenta de carga de trabajo solamente, en las condiciones descritas aquí, por este medio"
        ],
        "x": "Separación de funciones: atacantes que poseen una cuenta de carga de trabajo no pueden borrar su rastro."
      },
      "20e8ef58-584a-4490-8d4a-1407dd087ff1": {
        "a": "Actividad API inusual como picos de volumen de llamadas o patrones anómalos que pueden indicar mal uso",
        "q": "¿Qué detecta CloudTrail Insights?",
        "wrong": [
          "Malware corriendo en instancias EC2",
          "Buckets S3 legibles públicamente",
          "Sistemas operativos sin parches de seguridad, comparando inventarios de instancias con la base CVE"
        ],
        "x": "Insights saca anomalías estadísticas, no coincidencias de firma."
      },
      "4722134d-682b-48d4-a51d-e26c34a4bba3": {
        "a": "Habilitar CloudTrail Lake y ejecutar SQL contra el almacén de datos de eventos",
        "q": "¿Cómo consultas registros CloudTrail en meses de historia con SQL?",
        "wrong": [
          "Usar matemáticas de métricas CloudWatch sobre el trail, como parte de la práctica operativa estándar",
          "Buscar hallazgos GuardDuty del período, en una configuración estándar",
          "Cargar primero los archivos de trail en tablas DynamoDB, luego consultarlos con PartiQL"
        ],
        "x": "CloudTrail Lake guarda eventos en un almacén de datos de eventos que consultas con SQL, con retención de hasta 10 años según la opción de precios. Athena es la alternativa para archivos crudos de trail en S3."
      },
      "bce8ed5c-90b0-4723-8ff4-b16d1ec9acfd": {
        "a": "Convertir líneas de registro coincidentes en una métrica (por ejemplo conteo AccessDenied) para alarmas",
        "q": "¿Cuál es el propósito de un filtro de métricas de CloudWatch Logs?",
        "wrong": [
          "Cifrar un grupo de registros con una clave KMS",
          "Archivar eventos antiguos de registro a S3 Glacier, en una configuración de producción convencional, como se implementa típicamente",
          "Replicar un grupo de registros a otra región para que una copia sobreviva si la primera región cae"
        ],
        "x": "Convierte texto de registro en señales accionables."
      },
      "3fc1e162-0dad-427b-b9d2-f5602dbeb760": {
        "a": "Un filtro de métricas en el grupo de registros CloudTrail más una alarma CloudWatch sobre la métrica resultante",
        "q": "Una alarma debe dispararse cuando hay más de 5 inicios de consola fallidos en 10 minutos. ¿Qué componentes necesitas?",
        "wrong": [
          "Un hallazgo GuardDuty por inicios de consola fallidos repetidos más un tema SNS para la notificación",
          "Una regla AWS Config más una función Lambda",
          "Una condición de política IAM más CloudTrail Insights, en condiciones operativas ordinarias, para uso general"
        ],
        "x": "El filtro crea la métrica; la alarma la evalúa."
      },
      "80d728fb-a886-4c23-a6de-a79db2674eb9": {
        "a": "Los grupos de registros retienen registros indefinidamente (Never Expire) a menos que fijes un período de retención",
        "q": "¿Cuál es el riesgo de retención de CloudWatch Logs con el ajuste predeterminado?",
        "wrong": [
          "Los registros se borran tras 24 horas",
          "Los registros se guardan 30 días por defecto y luego se borran a menos que se exportaran a S3 primero",
          "La retención es fija y no puede cambiarse"
        ],
        "x": "Fija la retención deliberadamente; el almacenamiento indefinido desperdicia dinero y complica la delimitación."
      },
      "c19f4356-df1f-4b47-9ffa-3a98cb9e0191": {
        "a": "Crear un trail de organización que registre todas las regiones y entregue a un bucket central",
        "q": "¿Cómo puede configurarse CloudTrail para que ninguna región quede sin monitorear?",
        "wrong": [
          "Habilitar un trail de una región en us-east-1, ya que los eventos de servicios globales allí capturan cada región",
          "Crear un trail por servicio AWS en cada cuenta",
          "Nada; CloudTrail registra cada región a S3 por defecto, en las condiciones descritas aquí, en este servicio"
        ],
        "x": "Un trail de organización en la cuenta de gestión cubre cada cuenta miembro y región."
      },
      "e0c8bcd3-44a2-4f3b-8de5-f9dd9204f13a": {
        "a": "Archivos resumen firmados que prueban que los archivos de registro no cambiaron tras la entrega, en general",
        "q": "¿Qué ofrece habilitar la validación de archivos de registro CloudTrail?",
        "wrong": [
          "Cifrado de cada archivo de registro con una clave KMS, en las condiciones descritas aquí, para uso general",
          "Una alerta enviada en tiempo real cada vez que un archivo de registro se elimina del bucket o se sobrescribe",
          "Restauración automática de archivos de registro modificados, en un entorno típico de producción, para este servicio"
        ],
        "x": "La validación detecta manipulación; no evita la eliminación del propio bucket."
      },
      "fec27dc3-e1ef-472e-bb99-531b19381172": {
        "a": "Alarmas CloudWatch con acciones EC2 (detener, terminar, reiniciar, recuperar)",
        "q": "¿Qué función CloudWatch puede remediar automáticamente, por ejemplo reiniciar una instancia EC2 deteriorada?",
        "wrong": [
          "CloudWatch Logs Insights, ejecutando una consulta programada que reinicia cualquier instancia deteriorada",
          "Tableros CloudWatch con un botón de acción, en línea con la práctica estándar, en la configuración descrita aquí",
          "Canarios CloudWatch Synthetics"
        ],
        "x": "Las alarmas pueden invocar acciones EC2, políticas Auto Scaling o notificaciones SNS."
      },
      "55e95e7b-c5b2-4984-ad0f-3b5d0df2ba4f": {
        "a": "EventBridge es el servicio evolucionado: mismo concepto de bus de eventos más integraciones SaaS, para este sistema",
        "q": "¿Cuál es la diferencia entre CloudWatch Events y EventBridge?",
        "wrong": [
          "Son servicios no relacionados: uno maneja alarmas, el otro trabajos programados",
          "CloudWatch Events es el servicio más nuevo",
          "EventBridge maneja solo datos de métricas"
        ],
        "x": "Usa EventBridge para nueva automatización orientada a eventos."
      },
      "70271373-0360-424a-8769-a92b2f0e2fbc": {
        "a": "Un filtro de métricas CloudTrail para llamadas API root con una alarma CloudWatch a SNS",
        "q": "Un equipo de seguridad necesita alertas casi en tiempo real sobre uso de la cuenta root. ¿Cuál es la configuración mínima?",
        "wrong": [
          "GuardDuty solo, con sus hallazgos predeterminados, en condiciones típicas de producción, en principio",
          "Una consulta Athena diaria sobre los registros del día anterior, con resultados por correo cada mañana",
          "Hallazgos IAM Access Analyzer para el usuario root, en condiciones operativas ordinarias, en esta red"
        ],
        "x": "El uso de root debería ser raro; cada ocurrencia merece un aviso inmediato."
      },
      "2621fddd-ec30-47a3-bea5-b0f9bdbb323d": {
        "a": "S3 es mucho más barato para almacenamiento de alto volumen y larga retención y funciona directamente con Athena",
        "q": "¿Por qué enviar VPC Flow Logs a S3 en vez de CloudWatch Logs para análisis a largo plazo?",
        "wrong": [
          "S3 puede levantar alarmas en tiempo real sobre contenido de registros de flujo, mientras CloudWatch Logs solo puede archivarlo",
          "CloudWatch Logs no puede recibir VPC Flow Logs",
          "S3 cifra registros de flujo; CloudWatch Logs no puede"
        ],
        "x": "CloudWatch Logs conviene a alertas en tiempo real; S3 a analítica de archivo barata."
      },
      "931dfd08-d857-4c6c-8499-0a6bc0ceb63d": {
        "a": "Cargas útiles de paquetes; registran solo metadatos (IP, puertos, protocolo, bytes, acción)",
        "q": "¿Qué información NO contienen los VPC Flow Logs?",
        "wrong": [
          "Direcciones IP de origen y destino",
          "El número de bytes y paquetes transferidos, en las condiciones descritas aquí, en este entorno",
          "Si cada flujo fue aceptado o rechazado, porque eso se decide tras el registro"
        ],
        "x": "Los registros de flujo muestran quién habló con quién, no qué se dijo."
      }
    },
    "summary": "CloudTrail, CloudWatch Logs, métricas y alarmas. (Dominio 2.0)",
    "title": "Fundamentos de registro de seguridad"
  },
  "awss-iam-foundations": {
    "cards": {
      "c04a6855-5699-4a62-81cc-97a46729ed66": {
        "a": "Una denegación explícita (Deny)",
        "q": "En la evaluación de políticas IAM, ¿qué declaración siempre gana?",
        "wrong": [
          "Un permiso explícito (Allow)",
          "La política adjuntada más recientemente",
          "Una política basada en identidad sobre una política de recurso"
        ],
        "x": "Orden de evaluación: denegación implícita predeterminada, luego permiso explícito, luego la denegación explícita anula todo."
      },
      "694fac6a-17d4-44e2-8c0e-7c275cb4bc96": {
        "a": "Los roles ofrecen credenciales temporales que rotan automáticamente vía el servicio de metadatos de instancia",
        "q": "¿Por qué las aplicaciones en EC2 deben usar roles IAM en vez de claves de acceso?",
        "wrong": [
          "Los roles cuestan menos que usuarios IAM",
          "Las claves de acceso dejan de funcionar cuando una instancia reinicia, así que las aplicaciones pierden acceso tras cada reinicio",
          "Los roles están exentos de políticas de permisos"
        ],
        "x": "Las claves de larga duración se filtran; los roles eliminan el secreto que robar."
      },
      "c80d2714-10be-4c29-87d9-a66aed7ab647": {
        "a": "Las políticas de identidad se adjuntan a principales; las de recurso se adjuntan a recursos como buckets",
        "q": "¿Cuál es la diferencia entre una política basada en identidad y una basada en recurso?",
        "wrong": [
          "Son la misma política guardada en dos lugares",
          "Las políticas de recurso se adjuntan solo a instancias EC2; buckets S3 y claves KMS se controlan por políticas de identidad",
          "Las políticas de identidad no pueden conceder ningún acceso S3"
        ],
        "x": "Las políticas de identidad se adjuntan a usuarios, grupos y roles; las de recurso se adjuntan a recursos como buckets S3 y claves KMS. El acceso entre cuentas típicamente necesita que ambos lados permitan."
      },
      "b3e70b65-95d0-4c4f-a29e-3cc65a1d67e7": {
        "a": "Asumir un rol con los permisos necesarios; las credenciales caducan automáticamente",
        "q": "Un desarrollador necesita acceso de lectura S3 por 2 horas para depurar un problema. ¿Cuál es el enfoque más seguro?",
        "wrong": [
          "Crear un usuario IAM con claves permanentes, y eliminar el usuario cuando termine la depuración",
          "Adjuntar AdministratorAccess por el día, en un entorno típico de producción, con este enfoque",
          "Compartir credenciales root temporalmente, como se configura comúnmente en producción, en esta arquitectura"
        ],
        "x": "La elevación temporal supera concesiones permanentes de permiso."
      },
      "6e65ecee-7376-45ca-a44a-333234832f4b": {
        "a": "Robo de credenciales: una contraseña robada sola ya no basta para autenticarse",
        "q": "¿Contra qué protege exigir MFA para usuarios IAM?",
        "wrong": [
          "Kits de phishing en tiempo real que retransmiten la contraseña y código MFA del usuario al atacante",
          "Personas internas abusando de acceso que poseen legítimamente, como se implementa típicamente en la práctica, por este medio",
          "Buckets S3 dejados abiertos por un error de política, en un entorno típico de producción, como se implementa típicamente"
        ],
        "x": "Exige MFA especialmente para acceso a consola y roles privilegiados."
      },
      "51eee0e0-0b7c-4a30-8cb3-16b4d86454e7": {
        "a": "Un contenedor que pasa un rol IAM a una instancia EC2",
        "q": "¿Qué es un perfil de instancia IAM?",
        "wrong": [
          "La contraseña de consola y las claves de acceso de un usuario IAM",
          "Una copia guardada de ajustes de una instancia EC2, como práctica estándar",
          "Una configuración CloudTrail para una instancia, en la situación descrita"
        ],
        "x": "La instancia asume el rol y obtiene credenciales temporales."
      },
      "a88e1017-365d-4792-9fdf-156e7eeef1f0": {
        "a": "Action",
        "q": "¿Qué elemento de política IAM especifica las acciones API permitidas?",
        "wrong": [
          "Principal",
          "Resource",
          "Effect (como se describe comúnmente)"
        ],
        "x": "Resource delimita dónde, Condition restringe cuándo, Effect permite o deniega."
      },
      "5172a76c-c946-485e-bea3-0c5b510fc32e": {
        "a": "Probar si una política concede o deniega acciones específicas antes de desplegarla",
        "q": "¿Cuál es el propósito del simulador de políticas IAM?",
        "wrong": [
          "Simular tráfico de ataque contra la cuenta para ver qué políticas se sostienen bajo carga",
          "Generar claves de acceso con los permisos correctos, en las condiciones descritas aquí, en este caso",
          "Reproducir eventos CloudTrail para auditar acceso pasado, como se configura comúnmente en producción, en principio"
        ],
        "x": "Valida cambios de privilegio mínimo sin romper producción."
      },
      "75c517ea-7c37-4538-92c6-47710df520b1": {
        "a": "Tiene acceso completo que las políticas IAM no pueden restringir; solo las SCP (en cuentas miembro) pueden",
        "q": "¿Por qué el usuario root es peligroso incluso con contraseña fuerte?",
        "wrong": [
          "No puede protegerse con MFA",
          "Sus llamadas API no las registra CloudTrail, así que sus acciones no dejan rastro de auditoría en ningún lugar",
          "Su uso se factura a una tarifa más alta"
        ],
        "x": "Bloquéalo con MFA, nunca lo uses a diario, y alarma ante cualquier uso. Las SCP sí aplican al usuario root de cuentas miembro, pero no a la cuenta de gestión; con gestión centralizada de acceso root puedes eliminar por completo credenciales root de cuentas miembro."
      },
      "803ce2b8-9582-4e27-b8a8-9f62dc034583": {
        "a": "Edad de contraseñas/claves, estado MFA y marcas de último uso de todos los usuarios IAM",
        "q": "¿Qué muestra el informe de credenciales IAM?",
        "wrong": [
          "Cada llamada API que cada usuario IAM hizo en los últimos 90 días, tomada del historial de eventos CloudTrail",
          "Costo mensual desglosado por usuario IAM, en condiciones operativas ordinarias, en esta arquitectura",
          "Hallazgos abiertos de Security Hub por usuario, como se implementa típicamente en la práctica, en despliegues típicos"
        ],
        "x": "Úsalo para encontrar claves obsoletas y usuarios sin MFA."
      },
      "e605c497-1513-478f-983a-aee09b298f71": {
        "a": "Denegado (implícitamente): el ARN de recurso cubre objetos, no el bucket",
        "q": "Una política permite s3:GetObject sobre arn:aws:s3:::data/*. ¿Qué ocurre para arn:aws:s3:::data (el propio bucket)?",
        "wrong": [
          "Permitido, porque el comodín final también coincide con el propio ARN del bucket",
          "Permitido, pero solo cuando MFA está presente, en las condiciones descritas aquí, en este contexto",
          "Permitido solo para el dueño del bucket, en las condiciones descritas aquí, en esta aplicación"
        ],
        "x": "Los ARN S3 distinguen permisos a nivel de bucket de los de nivel de objeto."
      },
      "2ad7fcf4-9a03-42b6-af2f-7b86b9316a50": {
        "a": "Auditores y herramientas de solo lectura que necesitan visibilidad pero ningún acceso de escritura, sobre esta base",
        "q": "¿Para qué es apropiada la política gestionada AWS «ReadOnlyAccess»?",
        "wrong": [
          "Servidores de aplicaciones de producción, ya que leen de muchos servicios y nunca deberían escribir",
          "Roles CI/CD que despliegan infraestructura, en condiciones operativas ordinarias, en uso ordinario",
          "Administradores de bases de datos que gestionan RDS, en una configuración de producción convencional, para este fin"
        ],
        "x": "Es amplia; redúcela para cargas de producción."
      },
      "119c6a1e-5310-4a79-b80c-42528fa3d59f": {
        "a": "Identifica permisos sin usar y genera políticas basadas en actividad real de CloudTrail",
        "q": "¿Cómo ayuda IAM Access Analyzer con el privilegio mínimo?",
        "wrong": [
          "Elimina automáticamente permisos sin usar de roles una vez sin usar 90 días",
          "Rota claves de acceso sin usar",
          "Exige MFA para identidades sin usar"
        ],
        "x": "Ajusta políticas desde comportamiento observado, no conjeturas."
      },
      "e23e1e69-380c-44e0-8647-7e536a68b066": {
        "a": "AWS mantiene las políticas gestionadas; tú versionas y controlas las gestionadas por el cliente, en este escenario",
        "q": "¿Cuál es la diferencia entre políticas IAM gestionadas por AWS y gestionadas por el cliente?",
        "wrong": [
          "No hay diferencia práctica",
          "Las políticas gestionadas por el cliente solo pueden adjuntarse a usuarios y grupos; las gestionadas por AWS se adjuntan a roles",
          "Las políticas gestionadas por AWS siempre son de privilegio mínimo, en las condiciones descritas aquí, en este flujo"
        ],
        "x": "Prefiere gestionadas por el cliente para lo que debas auditar o congelar."
      }
    },
    "summary": "Usuarios, roles, políticas y MFA para el mínimo privilegio. (Dominio 4.0)",
    "title": "Fundamentos de IAM"
  },
  "awss-incident-response": {
    "cards": {
      "e3d2a4d8-cfb9-4b76-bd45-2260c4b7adac": {
        "a": "Precorrelaciona hallazgos de GuardDuty en líneas de tiempo de actividad de IP, usuario y rol entre cuentas, en este proceso",
        "q": "Durante la respuesta, ¿cómo acorta Amazon Detective el tiempo de investigación?",
        "wrong": [
          "Aísla las instancias afectadas automáticamente en cuanto aparece un hallazgo GuardDuty",
          "Parchea las vulnerabilidades detrás de cada hallazgo",
          "Genera informes de cumplimiento para auditores"
        ],
        "x": "Los analistas pivotan de un hallazgo al radio de impacto completo en clics."
      },
      "e24c8e18-009a-49e1-9885-3760535dfc89": {
        "a": "Delimitar, contener, recopilar evidencia, erradicar, recuperar, luego lecciones aprendidas",
        "q": "¿Cuál es el orden correcto de operaciones para una instancia EC2 comprometida?",
        "wrong": [
          "Erradicar, detectar, recuperar, luego contener",
          "Recuperar primero reconstruyendo la instancia, luego investigar",
          "Eliminar registros, reconstruir la instancia, luego notificar"
        ],
        "x": "Nunca saltes contención (aislar red) ni recopilación de evidencia (instantáneas): borrar primero destruye evidencia."
      },
      "9526d8ff-db5e-467e-bc5c-a93c0bb68799": {
        "a": "Crear instantáneas EBS, compartirlas/copiarlas a una cuenta forense dedicada, y restringir acceso",
        "q": "¿Cómo deben preservarse imágenes forenses de disco para un volumen EBS comprometido?",
        "wrong": [
          "Descargar el volumen por SSH a una laptop",
          "Tomar capturas de pantalla de la consola y el volumen",
          "Copiar los archivos necesarios a un bucket S3 en la misma cuenta, luego eliminar el volumen original"
        ],
        "x": "Las instantáneas son de un punto en el tiempo e inmutables; el aislamiento mantiene la cadena de custodia."
      },
      "20b56587-a2a1-469b-803e-9836948a738f": {
        "a": "Adjuntar una política en línea con denegación explícita claveada en aws:TokenIssueTime",
        "q": "¿Cuál es la forma más rápida de revocar de inmediato una sesión de usuario IAM comprometida?",
        "wrong": [
          "Cambiar la contraseña de consola del usuario",
          "Exigir MFA en el usuario desde ahora, como parte de la práctica operativa estándar, como se configura comúnmente",
          "Desactivar las claves de acceso del usuario, lo que también termina cada sesión temporal ya emitida"
        ],
        "x": "Matar claves solo no invalida tokens de sesión temporales ya emitidos."
      },
      "2baa6cbe-db87-4f38-98ac-6a85013a3f8b": {
        "a": "Reglas EventBridge que coinciden con hallazgos GuardDuty pueden disparar runbooks Lambda o SSM Automation",
        "q": "¿Qué servicio puede remediar automáticamente un hallazgo GuardDuty, por ejemplo aislar una instancia?",
        "wrong": [
          "CloudTrail Insights, que ejecuta un runbook de remediación cada vez que ve el patrón API del hallazgo",
          "Amazon Macie",
          "IAM Access Analyzer"
        ],
        "x": "De detección a respuesta en segundos sin clics humanos."
      },
      "c1967995-ea78-4e19-9fb0-ec2967a76f0e": {
        "a": "Aislar instancias, instantánea de volúmenes antes de cualquier cambio, y comprobar instantáneas y AMI por manipulación",
        "q": "¿Qué debe incluir un runbook de respuesta a incidentes para ransomware en EBS?",
        "wrong": [
          "Pagar el rescate rápido para limitar el tiempo de caída",
          "Eliminar instantáneas antiguas para que el atacante no pueda usarlas, luego restaurar desde la más nueva disponible",
          "Deshabilitar CloudTrail para reducir ruido durante la recuperación"
        ],
        "x": "Los atacantes comparten AMI/instantáneas maliciosas; verifica procedencia."
      },
      "0edbdea4-7700-4dd5-9f37-8a6978dff62d": {
        "a": "Las perspectivas agrupan hallazgos relacionados para que una cola priorizada muestre el radio de impacto",
        "q": "¿Cómo ayuda Security Hub a priorizar durante un incidente multicuenta?",
        "wrong": [
          "Corrige hallazgos automáticamente",
          "Reemplaza al equipo de respuesta a incidentes, como parte de la práctica operativa estándar, como práctica estándar",
          "Suprime automáticamente hallazgos de baja gravedad para que respondedores vean solo los críticos"
        ],
        "x": "Una cola priorizada en vez de decenas de consolas de cuentas."
      },
      "d9501cdf-2373-49f9-a698-701a593fab6d": {
        "a": "Un incidente simulado que ensaya detección, runbooks y coordinación",
        "q": "¿Qué es un «día de juego» (game day) en el contexto de respuesta a incidentes AWS?",
        "wrong": [
          "Un día planificado de despliegue en producción, como parte de la práctica operativa estándar, para este diseño",
          "Una prueba de penetración que AWS ejecuta contra tus cuentas de producción un día acordado",
          "Una revisión mensual de facturación y costos"
        ],
        "x": "Practica el playbook; el examen espera preparación sobre improvisación."
      },
      "7a19b994-3d57-494b-a2e2-7af7315b119d": {
        "a": "Cualquier credencial, clave o token al que la función podía acceder",
        "q": "Tras contener una función Lambda comprometida, ¿qué debe rotarse?",
        "wrong": [
          "Solo el nombre y alias de la función, en las condiciones descritas aquí",
          "Las subredes VPC y grupos de seguridad de la función, ya que el atacante puede conocerlos",
          "El grupo de registros CloudWatch de la función, como se implementa típicamente"
        ],
        "x": "Supón que el rol de ejecución y variables de entorno fueron expuestos."
      },
      "836afc52-e7c5-4e65-b846-15ee647cc8b3": {
        "a": "Ninguno es totalmente gestionado; lo construyes desde instantáneas y una cuenta forense aislada, para este diseño",
        "q": "¿Qué servicio AWS ofrece un flujo gestionado de forense digital para EC2?",
        "wrong": [
          "Amazon Detective, que crea imágenes de volúmenes y construye la línea de tiempo forense por ti",
          "AWS Shield Advanced, mediante el equipo de respuesta",
          "AWS Artifact, que guarda evidencia forense"
        ],
        "x": "Conoce los bloques en vez de esperar un botón. AWS Security Incident Response (2024) ayuda con clasificación y gestión de casos, pero la recopilación de evidencia aún se construye desde instantáneas y una cuenta forense aislada."
      },
      "81a5b335-c640-4e49-a4f7-98f721ff4cd8": {
        "a": "Ofrece los informes de cumplimiento de AWS, que pueden necesitarse como evidencia",
        "q": "¿Cuál es el papel de AWS Artifact durante la respuesta a incidentes?",
        "wrong": [
          "Aísla equipos comprometidos",
          "Analiza muestras de malware en un sandbox",
          "Guarda imágenes forenses de disco"
        ],
        "x": "AWS Artifact da acceso bajo demanda a informes SOC 2, ISO y PCI de AWS; reguladores y clientes pueden pedirlos durante el manejo de brechas."
      },
      "adfc7956-2039-4882-a80c-65830163d522": {
        "a": "La automatización de respuesta demasiado permisiva puede volverse ruta de ataque o causar caídas",
        "q": "¿Por qué los runbooks de respuesta deben probarse con roles de automatización de privilegio mínimo?",
        "wrong": [
          "AWS no permite a roles de automatización tomar acciones de contención durante un incidente",
          "El privilegio mínimo hace correr runbooks más rápido",
          "La automatización en respuesta siempre debe correr como usuario root, en las condiciones descritas aquí, para este caso"
        ],
        "x": "Delimita roles de remediación Lambda/SSM exactamente a las acciones que necesita el playbook."
      }
    },
    "summary": "Detección, contención, erradicación y recuperación en AWS. (Dominio 1.0)",
    "title": "Playbooks de respuesta a incidentes"
  },
  "awss-monitor-analyze": {
    "cards": {
      "866b119c-0eee-411e-9261-310c528f7583": {
        "a": "Historial de configuración y estado de cumplimiento de recursos en el tiempo",
        "q": "¿Qué registra AWS Config que CloudTrail no?",
        "wrong": [
          "La carga útil completa de solicitud y respuesta de cada llamada API hecha en la cuenta",
          "Métricas de rendimiento en tiempo real, en condiciones típicas de producción, en este marco",
          "Consultas DNS hechas por recursos, en las condiciones descritas aquí, para la mayoría de cargas"
        ],
        "x": "CloudTrail registra quién hizo qué; Config sigue en qué se convirtió el recurso."
      },
      "ee7fc582-9efd-4e47-8a4a-ac1819c8feb0": {
        "a": "Las reglas Config evalúan recursos; Security Hub agrega hallazgos, incluidos los de Config",
        "q": "¿Cómo difieren las reglas AWS Config de los estándares Security Hub?",
        "wrong": [
          "Son el mismo servicio con dos nombres",
          "Las reglas Config solo comprueban recursos en una región; Security Hub ejecuta las mismas comprobaciones entre todas las regiones",
          "Security Hub reemplaza Config por completo"
        ],
        "x": "Config es el sensor; Security Hub es un tablero que lo consume."
      },
      "2b4b42d3-8b8a-4a57-a00e-51467be94931": {
        "a": "Un conjunto empaquetado de reglas Config y remediaciones desplegadas juntas, como CIS",
        "q": "¿Qué es un paquete de conformidad Config?",
        "wrong": [
          "Una instantánea guardada del historial Config para una cuenta, exportada para auditores como evidencia",
          "Una consulta CloudTrail Lake guardada",
          "Un paquete de políticas IAM para auditores, como parte de la práctica operativa estándar, en esta configuración"
        ],
        "x": "Despliega cumplimiento base entre cuentas rápidamente."
      },
      "c2dae5f6-bbf2-4436-bf6d-1a5c2bdb2833": {
        "a": "Guardar registros de flujo en S3 y consultar con Athena usando SQL en particiones acotadas en tiempo",
        "q": "¿Cómo analizas VPC Flow Logs a escala para una IP comprometida en 30 días?",
        "wrong": [
          "Abrir cada flujo de registro en la consola CloudWatch y buscar la dirección IP día por día",
          "Buscar hallazgos GuardDuty para la dirección IP, como se implementa típicamente en la práctica, en términos simples",
          "Descargar 30 días de registros y hacer grep localmente, en un entorno típico de producción, en términos generales"
        ],
        "x": "Particiona por fecha; escaneos completos de datos sin particionar son lentos y caros."
      },
      "4a594279-be7d-4e39-9625-c3cdb6bd98b4": {
        "a": "Un trail de organización a S3 con políticas de ciclo de vida que transicionan a Glacier/Deep Archive",
        "q": "¿Cuál es la forma más barata de retener 7 años de CloudTrail para auditoría?",
        "wrong": [
          "CloudWatch Logs con la retención predeterminada",
          "CloudTrail Lake con la opción de retención más larga, para que cada evento siga consultable 7 años",
          "Instantáneas EBS de los servidores de registros"
        ],
        "x": "La retención de cumplimiento no necesita almacenamiento caliente consultable."
      },
      "9631a1c8-779d-4a5c-bc54-d7ae6ca3a25a": {
        "a": "Cuando quieres almacenamiento de eventos gestionado e inmutable consultable con SQL, con retención multianual",
        "q": "¿Cuándo elegirías CloudTrail Lake sobre Athena para análisis de registros?",
        "wrong": [
          "Lake es más barato que Athena a cualquier volumen",
          "Athena no puede leer archivos de registro CloudTrail",
          "Cuando quieres que CloudTrail detecte amenazas él mismo, para que GuardDuty ya no se necesite en la cuenta"
        ],
        "x": "Lake está hecho para ello (retención hasta 10 años según la opción de precios); Athena es flexible pero gestionas los datos S3 y el ciclo de vida."
      },
      "bdad2c55-ded2-4a8b-8995-df000751c3f2": {
        "a": "Un atacante operando en una región donde el registro nunca se habilitó",
        "q": "¿Contra qué protege habilitar «todas las regiones» en un trail?",
        "wrong": [
          "Nada; cada región se registra por defecto, en la situación descrita",
          "Duplica el costo del trail sin añadir cobertura, ya que cada región se registra de todos modos",
          "Afecta solo regiones AWS GovCloud, en las condiciones descritas aquí, para esta red"
        ],
        "x": "Las regiones futuras se incluyen automáticamente."
      },
      "d19d71d3-2815-461b-ab33-83dd5add0605": {
        "a": "Una política de destino de registros más una política de clave KMS que ambas permitan la cuenta central",
        "q": "¿Cómo pueden compartirse CloudWatch Logs cifrados con KMS con una cuenta central de seguridad?",
        "wrong": [
          "Copiar los registros manualmente a la cuenta central, en una configuración de producción convencional, en este contexto",
          "Quitar el cifrado KMS antes de compartir",
          "Dar a la cuenta central las credenciales IAM de la cuenta origen para que lea y descifre los registros, según el procedimiento vigente en el equipo"
        ],
        "x": "Tanto el destino de registros como la clave deben autorizar al consumidor."
      },
      "5020f75a-8860-45bc-8d01-b98f938db22e": {
        "a": "Consultas ad hoc sobre grupos de registros para encontrar indicadores",
        "q": "¿Para qué se usa CloudWatch Logs Insights durante la respuesta?",
        "wrong": [
          "Archivo a largo plazo de grupos de registros a menor costo de almacenamiento",
          "Construir tableros de métricas (para esta configuración)",
          "Reemplazar Athena para datos S3 (para esta aplicación)"
        ],
        "x": "Más rápido que exportar cuando los registros ya están centralizados."
      },
      "c88ca7cd-2cbf-4c89-baf9-325262dc0f37": {
        "a": "S3 Object Lock en modo cumplimiento en el bucket de registros",
        "q": "¿Qué función S3 prueba que los archivos de registro no fueron alterados, complementando la validación por resumen de CloudTrail?",
        "wrong": [
          "S3 Versioning en el bucket de registros, sin período de retención fijado",
          "S3 Transfer Acceleration (para la mayoría de cargas de producción)",
          "S3 Intelligent-Tiering, en un entorno típico de producción, en este escenario"
        ],
        "x": "Almacenamiento WORM: ni siquiera el usuario root puede eliminar hasta que caduque la retención."
      },
      "7c06ce51-b381-4630-a7c2-b416d56576fe": {
        "a": "Muestra cuándo un recurso se volvió no conforme y qué llamada API lo cambió",
        "q": "¿Cuál es el valor de seguridad de la vista de línea de tiempo de AWS Config?",
        "wrong": [
          "Predice cuándo un recurso derivará para que cambios se bloqueen por adelantado",
          "Reemplaza las pruebas de penetración",
          "Cifra recursos no conformes, en condiciones operativas ordinarias, para esta configuración"
        ],
        "x": "Atribución más historial de estado en una vista."
      },
      "de4dc4fb-0370-4722-886b-4841d75eca4f": {
        "a": "Una regla Config más EventBridge ante eventos de cambio de cumplimiento a SNS o Lambda, en este contexto",
        "q": "¿Cómo detectas cambios de política de bucket S3 casi en tiempo real?",
        "wrong": [
          "Que alguien sondee cada política de bucket desde la consola cada hora y la compare con la base",
          "Habilitar Macie y esperar sus hallazgos diarios, en condiciones típicas de producción, en términos simples",
          "Comprobar CloudTrail manualmente una vez al día"
        ],
        "x": "Detecta la deriva, luego notifica o remedia automáticamente."
      },
      "5f776362-e843-412f-b578-f2da0d1db63b": {
        "a": "Recopilar datos Config de múltiples cuentas y regiones en una vista para cumplimiento central",
        "q": "¿Para qué se usa un agregador AWS Config?",
        "wrong": [
          "Agregar costos CloudTrail y Config entre cuentas en una vista de facturación para equipos centrales",
          "Fusionar políticas IAM de varias cuentas",
          "Combinar VPC en una red"
        ],
        "x": "Esencial para gobernanza multicuenta."
      },
      "d5d9d45c-48a9-4891-8b98-57cf4480a446": {
        "a": "Los eventos de datos (objeto S3, Lambda) son de alto volumen y se facturan por evento",
        "q": "¿Por qué los eventos de datos CloudTrail deben habilitarse selectivamente en vez de en todas partes?",
        "wrong": [
          "Los eventos de datos son gratis pero ralentizan CloudTrail, como parte de la administración rutinaria",
          "Los eventos de datos no pueden filtrarse por recurso, en un entorno típico de producción, en uso normal",
          "Habilitar eventos de datos apaga eventos de gestión, así que se pierde el historial del plano de control"
        ],
        "x": "Los eventos de gestión ya cubren actividad del plano de control gratis."
      },
      "c5bdecab-207f-4587-b1e3-5855c65623c5": {
        "a": "Registrar lecturas y escrituras por separado, manteniendo historial de cambios a menor volumen",
        "q": "¿Qué permite la separación lectura vs. escritura de «eventos de gestión» en CloudTrail?",
        "wrong": [
          "Cifra eventos de solo lectura con una clave KMS distinta de los eventos de escritura",
          "Aplica solo a llamadas API S3",
          "Requiere CloudTrail Lake habilitado, en condiciones operativas ordinarias, para esta plataforma"
        ],
        "x": "Muchas organizaciones registran siempre escrituras y lecturas solo para servicios sensibles."
      }
    },
    "summary": "Config, Flow Logs, Athena y análisis centralizado. (Dominio 2.0)",
    "title": "Monitoreo y análisis de registros"
  }
};
