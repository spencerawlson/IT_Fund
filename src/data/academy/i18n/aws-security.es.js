// Traducción es (español neutro, registro « tú ») de los mazos
// AWS Security awss-threat-detect … awss-governance (10 mazos,
// 161 tarjetas, ningún rompecabezas) — tranches de tarjetas del
// 2026-12-22, que acompañan las lecciones AWS Security traducidas
// (10/10). FUENTE DE AUTORÍA ÚNICAMENTE: leída por
// scripts/export-content.mjs vía cardsI18n.js; nunca importar
// desde el código de la aplicación (las respuestas premium no
// deben entrar en el paquete público). Regla del UUID compartido:
// cada traducción recubre el UUID inglés de la misma tarjeta (el
// progreso se clavea por UUID), nunca un UUID nuevo ni un rev
// aumentado. Comandos, código y siglas quedan en inglés. Rangos de
// longitud de la respuesta correcta casi uniformes, dentro de la
// barrera 20–30 % del exportador. Títulos y resúmenes tomados de
// la tranche de catálogo.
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
  },
  "awss-network-security": {
    "title": "Controles de seguridad de red",
    "summary": "Diseño de VPC, NACL frente a grupos de seguridad, WAF y Shield. (Dominio 3.0)",
    "cards": {
      "02519b9e-fe74-4b0b-bf40-2353c9651b1a": {
        "a": "Los de puerta de enlace son destinos de tabla de rutas gratuitos; los de interfaz son ENI facturadas",
        "q": "¿Cuál es la diferencia entre un punto de enlace de puerta de enlace y uno de interfaz?",
        "wrong": [
          "Los de puerta de enlace cuestan más que los de interfaz",
          "Los de interfaz son destinos de tabla de rutas gratuitos",
          "No hay diferencia en costo o mecanismo"
        ],
        "x": "Los de puerta de enlace solo existen para S3 y DynamoDB; los de interfaz (PrivateLink) cubren la mayoría de servicios y cobran por hora más por GB. Diseña para el costo: usa puertas de enlace donde estén disponibles."
      },
      "14b1b14b-eb21-4aec-b7f7-ac1c7ae56d62": {
        "a": "El tráfico a S3, DynamoDB y otros servicios permanece en la red privada de AWS",
        "q": "¿Por qué los puntos de enlace VPC son una mejora de seguridad sobre una puerta de enlace de Internet para llegar a servicios AWS?",
        "wrong": [
          "Dan más rendimiento que Direct Connect usando la red troncal interna de AWS",
          "Eliminan la necesidad de políticas IAM",
          "Cifran tráfico a través de emparejamiento VPC, como típicamente se implementa en la práctica, para este diseño"
        ],
        "x": "Los puntos de enlace de puerta de enlace (S3, DynamoDB) y de interfaz (AWS PrivateLink, la mayoría de otros servicios) mantienen el tráfico en la red AWS, no necesitan IP públicas, y cada punto puede llevar su propia política."
      },
      "2a175c17-e35d-44a4-8371-347da8f787e9": {
        "a": "Un grupo web que permite 443 desde 0.0.0.0/0 y 22 solo desde el grupo de seguridad del bastión",
        "q": "Una aplicación necesita HTTPS desde Internet pero SSH solo desde una subred bastión. ¿Cuántos grupos de seguridad y qué reglas?",
        "wrong": [
          "Un grupo que permite 22 y 443 desde 0.0.0.0/0, como parte de la práctica operativa estándar, en este caso",
          "Dos NACL y ningún grupo de seguridad",
          "Un grupo web que permite 443 desde 0.0.0.0/0 y 22 desde el CIDR de la VPC, para que el bastión quede cubierto"
        ],
        "x": "Referenciar el ID del grupo de seguridad del bastión (no un rango IP) mantiene la regla correcta cuando cambian las instancias."
      },
      "5b89f0b3-0eaf-4f57-bb73-f23068983c3e": {
        "a": "Filtrar solicitudes web de capa 7 (SQLi, XSS, bots) delante de puntos de enlace web, en conjunto",
        "q": "¿Cuál es el caso de uso principal de AWS WAF?",
        "wrong": [
          "Bloquear DDoS volumétrico en capa 3, en condiciones típicas de producción, en este despliegue",
          "Cifrar tráfico entre servicios",
          "Escanear instancias EC2 y contenedores en busca de vulnerabilidades conocidas antes de exponerlos a usuarios"
        ],
        "x": "WAF se adjunta a ALB, CloudFront, API Gateway y puntos similares. No es un firewall de red; combínalo con grupos de seguridad y NACL."
      },
      "785af602-aaf2-4723-b09c-1a7b48b3ae94": {
        "a": "Ningún bucket de la cuenta puede volverse público mediante ACL o políticas, como se espera",
        "q": "¿Qué garantiza habilitar «bloqueo de acceso público» a nivel de cuenta para S3?",
        "wrong": [
          "Cada bucket está cifrado en reposo, en las condiciones descritas aquí, para este servicio",
          "El versionado está habilitado en cada bucket, en las condiciones descritas aquí, en conjunto",
          "El registro de acceso de servidor está activado para cada bucket, para que el acceso público pueda verse"
        ],
        "x": "Es la barrera S3 única más eficaz."
      },
      "92dab0d6-f50c-427d-8b0c-561f3e110612": {
        "a": "Subred privada sin ruta NAT/IGW más puntos de enlace de interfaz VPC para SSM, para uso general",
        "q": "¿Cómo impides que una instancia EC2 llegue a Internet permitiendo aún SSM?",
        "wrong": [
          "Quitar el grupo de seguridad de la instancia, en una configuración de producción convencional, para este despliegue",
          "Desactivar la interfaz de red de la instancia, como parte de la práctica operativa estándar, sobre esta base",
          "No puede hacerse: Session Manager necesita una puerta NAT o ruta a Internet para llegar al servicio SSM"
        ],
        "x": "Session Manager funciona sin ningún camino a Internet."
      },
      "945d9d4a-f040-43a6-b3a3-9541eeac3839": {
        "a": "Grupos administrados para amenazas comunes (Top 10 OWASP, entradas malas conocidas); reglas personalizadas para lógica de negocio",
        "q": "¿Cuándo deberías usar grupos de reglas administrados WAF frente a reglas personalizadas?",
        "wrong": [
          "Solo reglas personalizadas; los grupos administrados son demasiado amplios",
          "Solo grupos administrados; las reglas personalizadas no pueden bloquear",
          "Grupos administrados para todo, ya que reemplazan la necesidad de pruebas de penetración de la aplicación"
        ],
        "x": "Empieza administrado, añade personalizado para lo específico de tu aplicación."
      },
      "a92ae04a-3b97-4934-80b0-acc1395e0f1b": {
        "a": "Inspección de capas 3-7 con estado, gestionada centralmente, con reglas Suricata entre VPC",
        "q": "¿Para qué se usa AWS Network Firewall que los grupos de seguridad no pueden hacer?",
        "wrong": [
          "Filtrado con estado por instancia que reemplaza los grupos de seguridad adjuntos a cada instancia",
          "Es gratis en cada cuenta",
          "Filtra solo consultas DNS"
        ],
        "x": "Úsalo como punto de inspección de tránsito; los grupos siguen por instancia."
      },
      "af1eca18-404c-4b2b-af72-a841e6a6a868": {
        "a": "Aislamiento del radio de explosión: barreras, registros y vías de privilegio separadas por entorno",
        "q": "¿Cuál es el beneficio de seguridad de cuentas AWS separadas por entorno sobre una cuenta con separación IAM?",
        "wrong": [
          "Es más barato que una cuenta para este tipo de carga de trabajo en las condiciones operativas descritas",
          "IAM no puede expresar límites de entorno, así que cuentas separadas son el único límite posible en el marco del despliegue descrito aquí",
          "Elimina la necesidad de VPC según los ajustes actualmente vigentes aquí para el perímetro afectado por esta pregunta"
        ],
        "x": "Multicuenta es el límite de seguridad recomendado por AWS."
      },
      "b2464847-9d3f-42a8-bf99-02f5f4548ec8": {
        "a": "Solo balanceadores en subredes públicas; niveles de aplicación y datos privados en dos o más AZ, en este entorno",
        "q": "Una VPC multinivel necesita subredes web, aplicación y datos. ¿Cuál es la disposición más segura?",
        "wrong": [
          "Todos los niveles en subredes públicas protegidos por grupos de seguridad estrictos, en al menos dos AZ",
          "Una subred para cada nivel en una sola AZ",
          "Nivel de datos en subredes públicas con grupos de seguridad estrictos"
        ],
        "x": "Ninguna instancia que los usuarios alcancen directamente debería guardar datos. Los niveles privados llegan a Internet de salida por NAT si lo necesitan."
      },
      "b83ddefe-ab1b-4f6a-9764-ca740438e1dd": {
        "a": "Número de regla ascendente; gana la primera coincidencia, así que pon denegaciones específicas en números bajos",
        "q": "¿En qué orden se evalúan las reglas NACL?",
        "wrong": [
          "Número de regla descendente",
          "Todas las reglas de denegación se evalúan primero, luego todas las de permiso, cualesquiera sean sus números",
          "El CIDR más específico primero"
        ],
        "x": "La regla 100 vence a la 200 sin importar permiso o denegación."
      },
      "bcbd3e32-e9ee-4375-b08a-9bcfbd1d5b6f": {
        "a": "Las reglas basadas en tasa limitan inundaciones por IP en capa 7; Shield Advanced cubre DDoS en 3, 4 y 7",
        "q": "¿Cuál es la diferencia entre una regla WAF basada en tasa y AWS Shield Advanced?",
        "wrong": [
          "Son la misma función con dos nombres",
          "Shield Advanced reemplaza la necesidad de WAF",
          "Las reglas basadas en tasa cuentan solicitudes por instancia EC2; Shield Advanced cuenta solicitudes por IP en el borde"
        ],
        "x": "Usa ambos: WAF para abuso de aplicación, Shield para ataques volumétricos."
      },
      "c0a90b92-7f5f-48e9-af76-822d2921b866": {
        "a": "En una VPC de seguridad dedicada adjunta a la puerta de enlace de tránsito",
        "q": "En un diseño Transit Gateway de concentrador y radios, ¿dónde deberían estar los dispositivos de inspección?",
        "wrong": [
          "En cada VPC radio",
          "En la cuenta de gestión, para que el tráfico se inspeccione antes de llegar a cualquier radio",
          "En cada puerta de enlace de Internet, en condiciones operativas ordinarias, en muchos casos"
        ],
        "x": "Control centralizado sin dispositivos por VPC."
      },
      "e01d4bfd-52b8-41bc-8a8c-3a6f2ff2dd1b": {
        "a": "Los grupos de seguridad tienen estado y solo permiten; las NACL no tienen estado y pueden denegar",
        "q": "Un grupo de seguridad y una NACL filtran el tráfico. ¿Cuál es la diferencia clave de comportamiento?",
        "wrong": [
          "Las NACL tienen estado y solo permiten; los grupos de seguridad no tienen estado con reglas de denegación",
          "No hay diferencia de comportamiento, solo alcance, en las condiciones descritas aquí, para esta plataforma",
          "Los grupos de seguridad admiten reglas de denegación explícitas; las NACL no, en circunstancias ordinarias"
        ],
        "x": "Los grupos de seguridad permiten el tráfico de retorno automáticamente; las NACL necesitan reglas explícitas para el retorno en puertos efímeros."
      },
      "e5b72150-9a8d-4bbb-a8e3-f32f0dcd18f2": {
        "a": "Cambia la regla a modo Count para registrar coincidencias sin bloquear, luego ajusta exclusiones",
        "q": "Un WAF bloquea tráfico legítimo tras una actualización de regla administrada. ¿Cuál es la respuesta inmediata más segura?",
        "wrong": [
          "Eliminar la ACL web para que el tráfico fluya de nuevo, en condiciones operativas ordinarias, como comúnmente se configura",
          "Desactivar WAF en el balanceador de carga en este contexto preciso para el entorno descrito según la configuración vigente",
          "Añadir una regla de permitir todo sobre el grupo administrado hasta que el proveedor corrija la actualización"
        ],
        "x": "El modo Count da visibilidad sin interrupción."
      },
      "f5bab6e5-d263-440f-a8ef-33a05c9e6026": {
        "a": "Protección DDoS automática para CloudFront, Route 53, ALB y Elastic IP",
        "q": "¿Qué proporciona AWS Shield Standard sin costo extra?",
        "wrong": [
          "Grupos de reglas administrados WAF",
          "Acceso 24/7 al equipo de respuesta Shield y protección de costos de escalado durante un ataque",
          "Bot Control para aplicaciones web, en condiciones operativas ordinarias, en este entorno"
        ],
        "x": "Siempre activo; Advanced añade costo, DRT y protección de costos."
      }
    }
  },
  "awss-iam-advanced": {
    "title": "IAM avanzado y federación",
    "summary": "SCP, límites de permisos, roles entre cuentas, Cognito y SSO. (Dominio 4.0)",
    "cards": {
      "15276774-60cb-4936-b148-a4af61682554": {
        "a": "Un rol IAM entre cuentas con ID externo y política de confianza limitada a la cuenta socia",
        "q": "Un socio necesita acceso de lectura a un bucket S3 de tu cuenta. ¿Cuál es el patrón más seguro?",
        "wrong": [
          "Compartir credenciales de un usuario IAM existente",
          "Hacer el bucket público durante el trabajo, como comúnmente se configura en producción, como regla general",
          "Crear un usuario IAM con claves permanentes para el socio y compartirlas solo por canal seguro"
        ],
        "x": "El ID externo evita ataques de diputado confundido."
      },
      "33f7aba9-16e2-48bd-bc45-358bf39155a1": {
        "a": "SSO centralizado del personal entre cuentas AWS y aplicaciones de negocio con conjuntos de permisos, como regla general",
        "q": "¿Para qué se usa IAM Identity Center (sucesor de AWS SSO)?",
        "wrong": [
          "Registro e inicio orientados al cliente para aplicaciones web y móviles en este contexto preciso para el entorno descrito",
          "Gestionar pares de claves EC2 para acceso SSH",
          "Alojar sitios estáticos desde S3"
        ],
        "x": "Una identidad, muchas cuentas, sin claves de larga duración."
      },
      "3f1b3d40-a15b-4100-8203-0362e10fd322": {
        "a": "Los roles vinculados al servicio los define y bloquea el servicio AWS; los roles de servicio son tuyos",
        "q": "¿Cuál es la diferencia entre un rol vinculado al servicio y un rol de servicio?",
        "wrong": [
          "No hay diferencia",
          "Los roles de servicio siempre son más seguros para el perímetro afectado por esta pregunta como prevé la configuración descrita",
          "Los roles vinculados al servicio necesitan rotación manual de claves según los ajustes actualmente vigentes aquí"
        ],
        "x": "No puedes editar permisos de un rol vinculado al servicio; un rol de servicio lo creas y gestionas tú para que un servicio lo asuma. Prefiere roles vinculados donde estén disponibles."
      },
      "40f3d475-ef86-4b3c-a3a8-fdda5b14f0a3": {
        "a": "El llamante debe pertenecer a una cuenta de tu Organization",
        "q": "¿Qué impone la clave de condición IAM aws:PrincipalOrgID?",
        "wrong": [
          "MFA debe estar presente para la llamada, en una configuración de producción convencional, en este caso",
          "La llamada debe usar TLS 1.2 o posterior, en condiciones operativas ordinarias",
          "Que el llamante es el usuario root de una cuenta dentro de tu Organization"
        ],
        "x": "Úsala en políticas de bucket S3 y de clave KMS para barreras de perímetro de datos."
      },
      "4e1e3c0b-c2b1-4412-8c86-08f2ac34c6b0": {
        "a": "Los User Pools inician sesión de usuarios; los Identity Pools intercambian identidades por credenciales AWS, como regla general",
        "q": "Cognito User Pools vs. Identity Pools: ¿cuál hace qué?",
        "wrong": [
          "Son servicios idénticos",
          "Los Identity Pools guardan contraseñas de usuarios",
          "Los User Pools emiten credenciales AWS directamente a usuarios como prevé la configuración descrita en la situación presentada por la pregunta"
        ],
        "x": "Los User Pools son el directorio (registro, inicio, MFA); los Identity Pools federan esas u otras identidades en credenciales temporales AWS."
      },
      "5bc5e5a2-54ac-44a4-a011-3293dcae7514": {
        "a": "Para delegar administración limitada a desarrolladores: pueden crear roles pero nunca superar el límite",
        "q": "¿Cuándo usarías un límite de permisos IAM en lugar de una SCP?",
        "wrong": [
          "Para conceder acceso a otra cuenta",
          "Para reemplazar MFA para usuarios privilegiados",
          "Para limitar lo que una política de bucket puede conceder a principales de otras cuentas"
        ],
        "x": "Los límites permiten delegación segura; las SCP gobiernan cuentas enteras."
      },
      "89923e34-9b5c-49d9-aed6-e9f70ab2af84": {
        "a": "Añade una condición MFA (aws:MultiFactorAuthPresent) a la política de confianza del rol",
        "q": "¿Cómo impones MFA para todas las asunciones de rol privilegiadas?",
        "wrong": [
          "Habilitar MFA en la instancia EC2 para inicios SSH",
          "No puede imponerse para asunción de rol",
          "Usar solo una SCP"
        ],
        "x": "La política de confianza es la puerta; las condiciones ahí aplican antes de que empiece cualquier sesión."
      },
      "98bdb8c3-ec0f-4b85-90fa-edf93b00476c": {
        "a": "Federación OIDC desde el proveedor de identidad (p. ej. GitHub Actions) para asumir un rol de corta duración",
        "q": "¿Cómo deberían autenticarse los pipelines CI/CD en AWS sin claves de larga duración?",
        "wrong": [
          "Guardar claves de acceso de larga duración como secretos cifrados del repositorio y rotarlas cada 90 días más o menos",
          "Usar las claves de acceso de la cuenta root",
          "Compartir las claves de un usuario IAM entre cada pipeline"
        ],
        "x": "Sin secretos estáticos que rotar o filtrar."
      },
      "a238ae41-1cd7-4af8-9c43-423f61113efb": {
        "a": "Una parte maliciosa engaña a tu rol para que actúe en su nombre omitiendo la comprobación de ID externo, en uso ordinario",
        "q": "¿Qué es el problema del diputado confundido en roles entre cuentas?",
        "wrong": [
          "Un hueco en el registro CloudTrail cuando un rol se asume desde otra cuenta, ocultando quién actuó y por qué",
          "Un fallo MFA cuando los roles se encadenan",
          "Un error de rotación de clave KMS"
        ],
        "x": "Exige siempre un ID externo único para políticas de confianza de terceros."
      },
      "b9b35571-9e80-49dc-8458-42c96fcada8f": {
        "a": "KMS evalúa ambas: la política de clave es la puerta principal",
        "q": "Una política de clave y una política IAM importan ambas para KMS. ¿Por qué?",
        "wrong": [
          "Las políticas IAM se ignoran para claves KMS, a fines prácticos",
          "Las políticas de clave son opcionales para claves administradas por el cliente, así que la política IAM sola decide",
          "Solo las SCP controlan acceso a claves KMS, en esta aplicación"
        ],
        "x": "La política de clave es la puerta principal: las políticas IAM solo surten efecto si la política de clave permite a la cuenta delegar (como hace la predeterminada)."
      },
      "d4b8ac6d-9581-4d28-b222-400c3f5cace5": {
        "a": "Señalar permisos concedidos pero nunca usados para ajustar políticas hacia mínimo privilegio, en esta plataforma",
        "q": "¿Cuál es el propósito de los hallazgos de acceso sin uso de IAM Access Analyzer?",
        "wrong": [
          "Eliminar políticas automáticamente tras estar sin uso un número fijado de días según la configuración vigente en el marco del despliegue descrito aquí",
          "Bloquear todos los cambios IAM hasta revisión para este tipo de carga de trabajo en las condiciones operativas descritas",
          "Generar certificados de cumplimiento"
        ],
        "x": "Alimenta hallazgos en un ciclo regular de revisión de acceso."
      },
      "e3c81f79-863a-4fbc-bb7a-912ee51fb9b4": {
        "a": "Nunca conceden permisos; solo fijan el máximo permitido",
        "q": "¿Cuál es la limitación crítica de las políticas de control de servicio (SCP)?",
        "wrong": [
          "Conceden acceso de administrador a cada principal en una cuenta miembro",
          "Restringen incluso la cuenta de gestión, en condiciones operativas ordinarias",
          "Reemplazan políticas IAM en cuentas miembro, como comúnmente se entiende"
        ],
        "x": "Un permiso SCP sin permiso de política de identidad sigue denegando."
      }
    }
  },
  "awss-data-protection": {
    "title": "Protección de datos y cifrado",
    "summary": "KMS, cifrado de S3, CloudHSM, ACM y Macie. (Dominio 5.0)",
    "cards": {
      "0443481c-d32d-4dfe-9ddc-3b74b0700464": {
        "a": "No puedes editar su política de clave ni cambiar rotación, y no puedes usarlas entre cuentas, en términos simples",
        "q": "¿Cuál es el riesgo de usar claves KMS administradas por AWS para datos muy sensibles?",
        "wrong": [
          "Usan cifrado más débil que claves administradas por el cliente, así que fallan la mayoría de estándares de cumplimiento",
          "Expiran cada año y deben recrearse",
          "Cuestan más que claves administradas por el cliente"
        ],
        "x": "El examen espera claves administradas por el cliente para datos regulados."
      },
      "0d055322-02c7-431b-a6c4-c2e7dc7004b9": {
        "a": "Una clave de datos KMS a nivel de bucket reutilizada para objetos, recortando llamadas API KMS hasta 99 %",
        "q": "¿Qué son las claves de bucket S3 y por qué importan para el costo?",
        "wrong": [
          "Reemplazan políticas de bucket para cifrado",
          "Apagan cifrado KMS para objetos pequeños para que solicitudes queden dentro de la cuota KMS",
          "Aplican solo a clases de almacenamiento Glacier, en las condiciones descritas aquí, como regla general"
        ],
        "x": "Habilita claves de bucket cada vez que uses SSE-KMS a escala."
      },
      "15d8df4f-2fa8-4553-b0c9-03d54943c4cd": {
        "a": "La política de clave KMS debe permitir a CloudTrail cifrar (kms:GenerateDataKey)",
        "q": "¿Qué debe ser cierto para cifrado de archivos de registro CloudTrail con KMS (SSE-KMS)?",
        "wrong": [
          "Cualquier clave en cualquier región funciona",
          "CloudTrail no puede usar claves KMS",
          "La clave debe ser administrada por AWS en la misma región que la región de origen de la pista"
        ],
        "x": "Una política de clave mal configurada rompe silenciosamente la entrega de registros."
      },
      "188772dd-6e8e-4af8-b424-3f4d9629dfa3": {
        "a": "SSE-KMS, porque cada uso se registra en CloudTrail con la identidad solicitante",
        "q": "SSE-S3 vs. SSE-KMS vs. SSE-C: ¿cuál te da pista de auditoría de cada descifrado?",
        "wrong": [
          "SSE-S3",
          "SSE-C",
          "SSE-C, porque suministras la clave y S3 registra cada uso con tu identidad"
        ],
        "x": "SSE-S3 es gratis y simple; SSE-C significa que administras claves por completo."
      },
      "1918a1ff-1707-4107-9629-326e05041331": {
        "a": "Claves propiedad de AWS, administradas por AWS (aws/service) y administradas por el cliente",
        "q": "¿Cuáles son los tres tipos de claves KMS y cuándo conviene cada uno?",
        "wrong": [
          "Simétricas, asimétricas y HMAC, elegidas por tipo de datos, en operación diaria",
          "Regionales, multirregión y globales, elegidas según dónde viven los datos",
          "Software, hardware y externa, elegidas por almacén de claves, en este caso"
        ],
        "x": "Las claves propiedad de AWS se usan dentro de servicios e invisibles para ti; las administradas por AWS (aws/s3 etc.) se crean para ti y las controla AWS; las administradas por el cliente te dan control de política, rotación y auditoría. Usa administradas por el cliente para datos sensibles."
      },
      "191f0728-bd8a-4f81-96aa-f6af310ca354": {
        "a": "Volúmenes e instantáneas sin cifrar: cada nuevo se cifra automáticamente",
        "q": "¿Contra qué protege el cifrado por defecto EBS a nivel de cuenta?",
        "wrong": [
          "También activa cifrado por defecto para cada bucket S3 y base RDS de la cuenta",
          "Reemplaza la necesidad de claves KMS",
          "Está habilitado por defecto en cada cuenta, en las condiciones descritas aquí, en este sistema"
        ],
        "x": "Habilítalo en cada región; no cifra volúmenes preexistentes."
      },
      "201d9b7a-2e6b-46b2-a62a-9f02d2c9197b": {
        "a": "Secrets Manager con rotación automática y recuperación vía SDK en tiempo de ejecución",
        "q": "¿Cuál es la forma más segura de guardar credenciales de base de datos para una aplicación en EC2?",
        "wrong": [
          "En el archivo de configuración de la aplicación en la instancia, legible solo por el usuario de la app",
          "En un bucket S3 privado",
          "En Parameter Store como String en texto plano, en un entorno típico de producción, a fines prácticos"
        ],
        "x": "Nunca en variables de entorno, código o Parameter Store en texto plano."
      },
      "2689c365-f18f-453b-bc11-897e303c4947": {
        "a": "Rol de ejecución con kms:Decrypt con alcance al ARN de clave específico",
        "q": "Una función Lambda necesita descifrar con KMS. ¿Cuál es la configuración de mínimo privilegio?",
        "wrong": [
          "AdministratorAccess en el rol de ejecución, en esta configuración",
          "kms:* en todos los recursos",
          "Guardar el material de clave en una variable de entorno cifrada en la función"
        ],
        "x": "Delimita tanto la política IAM como considera restricciones de política de clave."
      },
      "289b9f88-ba2b-40b3-b369-3565161ad76a": {
        "a": "Detectar certificados mal emitidos o no autorizados para tus dominios vía registros CT públicos, para uso general",
        "q": "¿Para qué sirve el monitoreo de transparencia de certificados en ACM?",
        "wrong": [
          "Renovar certificados antes de que expiren",
          "Emitir certificados privados para servicios internos y registrarlos en registros CT públicos para el entorno descrito",
          "Cifrar objetos en S3"
        ],
        "x": "Atrapa emisión fraudulenta temprano."
      },
      "31cf74dd-0c08-4053-b133-c7d48c47dfb6": {
        "a": "Monitoreo continuo de S3 para datos sensibles nuevos más hallazgos automatizados a Security Hub, para la mayoría de cargas de producción",
        "q": "¿Cómo ayuda Macie a cumplir obligaciones de protección de datos más allá del descubrimiento inicial?",
        "wrong": [
          "Macie cifra los datos sensibles que encuentra",
          "Elimina archivos que contienen datos sensibles en cuanto los encuentra",
          "Macie reemplaza herramientas DLP empresariales"
        ],
        "x": "El descubrimiento es el día uno; Macie vigila la deriva."
      },
      "3942d9ff-60d9-420a-adcf-12f61e68d351": {
        "a": "Criptodestrucción: destruir el material de clave KMS para que el texto cifrado nunca pueda descifrarse",
        "q": "Una empresa debe probar que datos eliminados son irrecuperables en la nube. ¿Cuál es el método aceptado?",
        "wrong": [
          "Vaciar el bucket",
          "Desactivar versionado en el bucket",
          "Quitar todas las políticas IAM y de bucket para que nadie pueda volver a leer los objetos en este contexto preciso"
        ],
        "x": "Eliminar solo objetos S3 deja copias replicadas; matar claves es definitivo."
      },
      "3a7b2273-3463-4602-86a7-8b74089337b9": {
        "a": "Solo si la política de clave permite explícitamente la cuenta externa",
        "q": "Una política de clave KMS permite la clave para una cuenta, pero una política IAM en otra cuenta también la permite. ¿Funciona el descifrado entre cuentas?",
        "wrong": [
          "Sí: el permiso IAM en la otra cuenta basta, porque IAM anula políticas de clave",
          "No, las claves KMS nunca pueden usarse entre cuentas, para este fin",
          "Solo si la clave está guardada en CloudHSM, como parte de operaciones diarias"
        ],
        "x": "KMS por defecto se rige por la autoridad de la política de clave a diferencia de la mayoría de servicios."
      },
      "3ce80bce-070d-497c-9729-ff7415192441": {
        "a": "Los datos se cifran antes de llegar a AWS, así que AWS nunca ve texto plano",
        "q": "¿Por qué el cifrado del lado del cliente sigue siendo relevante cuando existe SSE-KMS?",
        "wrong": [
          "Siempre es más rápido que SSE-KMS, en las condiciones descritas aquí, en esta arquitectura",
          "SSE-KMS se considera inseguro",
          "Es legalmente requerido para todos los datos regulados guardados en cualquier nube pública"
        ],
        "x": "Compromiso: posees la gestión de claves y pierdes algunas funciones de servicio."
      },
      "414d9f27-5278-4e88-afa3-614c3d27e67c": {
        "a": "CloudHSM es hardware de un solo inquilino que operas; KMS es un servicio compartido administrado",
        "q": "¿Cuál es la diferencia práctica entre CloudHSM y KMS?",
        "wrong": [
          "CloudHSM es más barato que KMS",
          "KMS no puede usar claves asimétricas",
          "Son idénticos aparte de la consola"
        ],
        "x": "Elige CloudHSM para mandatos regulatorios; KMS para todo lo demás."
      },
      "486c5fc6-c7a3-4994-8087-ef71a5b7aadd": {
        "a": "Certificados públicos ACM con validación DNS, que ACM renueva automáticamente",
        "q": "¿Cómo aseguras que certificados TLS para un ALB siempre sean válidos sin renovación manual?",
        "wrong": [
          "Usar certificados autofirmados con validez de diez años para que nunca necesiten renovación",
          "Renovar manualmente cada año desde una CA comercial, en un entorno típico de producción, para esta red",
          "Subir certificados importados, que ACM renueva, en condiciones típicas de producción, para este servicio"
        ],
        "x": "Certificados validados por correo no pueden autorrenovarse de forma confiable."
      },
      "66524daf-76a4-40bd-8183-19fbb58d355b": {
        "a": "Copias centralizadas impulsadas por política con bloqueo de bóveda (WORM) entre servicios y cuentas",
        "q": "¿Cómo ayuda AWS Backup a la historia de protección de datos?",
        "wrong": [
          "Reemplaza cifrado para copias, ya que bóvedas de copia ya están aisladas de otras cuentas en el marco del despliegue descrito aquí",
          "Funciona solo para instancias EC2 según los ajustes actualmente vigentes aquí para el perímetro afectado por esta pregunta",
          "Las copias que crea están sin cifrar para este tipo de carga de trabajo en las condiciones operativas descritas"
        ],
        "x": "Vault Lock da puntos de recuperación resistentes a ransomware."
      },
      "7a266b01-53e3-436d-b22c-0357ebbf94d9": {
        "a": "Cifrado por defecto del bucket (SSE-S3 o SSE-KMS), como se enuncia aquí",
        "q": "¿Qué función S3 te deja exigir cifrado en cada subida de objeto?",
        "wrong": [
          "Versionado S3",
          "MFA Delete",
          "Puntos de acceso S3 con ajuste de cifrado en cada punto de acceso en la situación presentada por la pregunta"
        ],
        "x": "Desde enero de 2023, S3 aplica SSE-S3 a cada objeto nuevo por defecto; fija el defecto del bucket a SSE-KMS donde necesites control de clave, y añade una denegación de política para subidas sin el encabezado de cifrado requerido."
      },
      "7ecc0ad0-cdff-4bbc-a6c7-b14bf7e4d5fe": {
        "a": "Los datos se cifran con una clave de datos; la clave de datos se cifra con la clave KMS",
        "q": "¿Qué es el cifrado de sobre y por qué lo usa KMS?",
        "wrong": [
          "Los datos se cifran dos veces, primero con una clave KMS y luego con una segunda clave KMS",
          "Envolver datos en un túnel TLS a KMS",
          "Enviar todos los datos a KMS para cifrarlos directamente, en las condiciones descritas aquí, en uso normal"
        ],
        "x": "GenerateDataKey devuelve versiones en texto plano (usa y descarta) y cifrada (guarda)."
      },
      "7fdd61d5-4b41-4256-bb14-63eaa0241fa9": {
        "a": "Nadie, ni siquiera root, puede eliminar o sobrescribir objetos hasta que termina la retención",
        "q": "¿Qué garantiza S3 Object Lock en modo de cumplimiento?",
        "wrong": [
          "Cifrado en reposo con una clave dedicada que ni el usuario root puede desactivar según la configuración vigente",
          "Subidas más rápidas para objetos grandes en el marco del despliegue descrito aquí para este tipo de carga de trabajo",
          "Replicación entre regiones en las condiciones operativas descritas según los ajustes actualmente vigentes aquí"
        ],
        "x": "Requerido para retención estilo SEC 17a-4."
      },
      "9a8215d2-4869-4493-ac23-cc0be696d27f": {
        "a": "Cifrar una vez y descifrar en otras regiones sin recifrado, para DR y aplicaciones globales, en esta red",
        "q": "¿Cuál es el propósito de claves KMS multirregión?",
        "wrong": [
          "Son más baratas que claves de una región como prevé la configuración descrita en la situación presentada por la pregunta",
          "Reemplazan CloudHSM para cumplimiento en este contexto preciso para el entorno descrito según la configuración vigente",
          "Te dejan descifrar los mismos datos en otros proveedores nube usando el mismo material para el perímetro afectado por esta pregunta"
        ],
        "x": "El material de clave se replica; cada región aún registra independientemente."
      },
      "9b9becab-f567-4ff4-8025-6bbd17a6736d": {
        "a": "Comparte la instantánea y concede a la cuenta destino uso de la clave KMS",
        "q": "¿Cómo compartes una instantánea RDS cifrada con otra cuenta?",
        "wrong": [
          "Instantáneas cifradas no pueden compartirse, en condiciones operativas ordinarias, en este contexto",
          "Cópiala sin cifrar primero, luego comparte, en condiciones típicas de producción, en términos amplios",
          "Solo la cuenta de gestión puede compartir instantáneas cifradas entre cuentas"
        ],
        "x": "Tanto el uso compartido de instantánea como el permiso de clave son requeridos."
      },
      "aa47aeb7-1cb4-4e4d-bc62-e19a12a8d2a0": {
        "a": "Limitan qué buckets y acciones pueden alcanzarse por el punto de enlace",
        "q": "¿Cómo mejoran las políticas de punto de enlace VPC la protección de datos para acceso S3?",
        "wrong": [
          "Cifran todo el tráfico por el punto y reemplazan la necesidad de políticas de bucket",
          "Reemplazan políticas de bucket",
          "Funcionan solo para DynamoDB"
        ],
        "x": "Incluso con IAM amplio, la política de punto puede denegar buckets sensibles."
      },
      "b3301bcb-d5aa-4a7b-b3e7-ae0e5e67e953": {
        "a": "Cuando necesitas rotación automática, uso compartido entre cuentas o rotación integrada con RDS",
        "q": "Secrets Manager vs. Parameter Store SecureString: ¿cuándo gana Secrets Manager?",
        "wrong": [
          "Son servicios idénticos",
          "Parameter Store siempre gana para secretos rotativos, en las condiciones descritas aquí, en esta plataforma",
          "Cuando el costo importa más, porque Secrets Manager es gratis para cualquier número de secretos guardados"
        ],
        "x": "Parameter Store es más barato para configuración estática; Secrets Manager para secretos verdaderos."
      },
      "bad6d30e-2ded-475e-97e1-aaae39d0fdd3": {
        "a": "CloudHSM (HSM dedicado de un solo inquilino) o KMS con almacén de claves externo (XKS)",
        "q": "Una regla de cumplimiento exige que el personal AWS no pueda acceder a claves de cifrado. ¿Qué opción la satisface?",
        "wrong": [
          "SSE-S3",
          "Claves KMS administradas por AWS",
          "Cifrado del lado del cliente con claves generadas por AWS KMS y en caché en el cliente"
        ],
        "x": "KMS estándar es multiinquilino administrado por AWS; CloudHSM da control exclusivo."
      },
      "c78ae185-46e5-4667-9d5d-27514675bdb3": {
        "a": "Política de bucket que deniegue solicitudes donde aws:SecureTransport es falso",
        "q": "¿Cómo debería imponerse TLS para datos en tránsito a un bucket S3?",
        "wrong": [
          "Habilitar versionado en el bucket para que cada solicitud se registre con su protocolo",
          "Usar SSE-KMS para todos los objetos, en las condiciones descritas aquí, para este diseño",
          "Activar bloqueo de acceso público"
        ],
        "x": "La clave de condición canónica para imposición TLS."
      },
      "e00f2cb9-8025-4c61-b5e0-80862c51e64c": {
        "a": "No; las claves administradas por ACM nunca salen del servicio",
        "q": "¿Puede exportarse una clave privada de certificado público ACM?",
        "wrong": [
          "Sí, en cualquier momento desde la consola, en este caso",
          "Solo para certificados emitidos en us-east-1 para CloudFront",
          "Sí, por el usuario root de la cuenta, en muchos casos"
        ],
        "x": "Es una característica de seguridad, no una limitación, para la mayoría de casos de uso."
      },
      "f4527bde-e95f-448c-b51f-1534f2516bd9": {
        "a": "Para delegación con alcance y temporal sin editar la política de clave",
        "q": "¿Cuándo deberías usar una concesión KMS en lugar de editar la política de clave?",
        "wrong": [
          "Cada vez que un permiso debe ser permanente, ya que las concesiones reemplazan por completo la política de clave",
          "Las concesiones son necesarias para cualquier usuario IAM que use una clave, como comúnmente se configura",
          "Nunca; las ediciones de política de clave siempre se prefieren, en este entorno"
        ],
        "x": "Las concesiones son delegaciones programáticas y revocables, a menudo usadas por servicios AWS que necesitan uso limitado de clave."
      },
      "f7935fef-0b65-4d74-843f-20dbd52c53b7": {
        "a": "Crea nuevo material de clave según horario y conserva el antiguo para descifrado",
        "q": "¿Qué hace la rotación automática de clave para claves KMS administradas por el cliente?",
        "wrong": [
          "Recifra todos los datos existentes con el nuevo material, luego elimina el material antiguo",
          "Elimina el material de clave antiguo tras rotación, como comúnmente se configura en producción, en conjunto",
          "Es manual solo para claves administradas por el cliente, en las condiciones descritas aquí, en esta red"
        ],
        "x": "El período de rotación es configurable de 90 a 2.560 días (defecto 365), y la rotación bajo demanda también está disponible. Ningún dato se recifra."
      }
    }
  },
  "awss-secure-compute": {
    "title": "Cómputo seguro y refuerzo de cargas de trabajo",
    "summary": "Inspector, Systems Manager y refuerzo de EC2/EKS. (Dominio 3.0)",
    "cards": {
      "0a222d33-61ac-4f0f-9ead-6646e23bf56f": {
        "a": "Un rol entre cuentas de solo lectura con ID externo, limitado en tiempo y registrado",
        "q": "¿Cuál es la forma segura de dar a un escáner externo acceso a tu VPC?",
        "wrong": [
          "Abrir grupos de seguridad al rango IP del proveedor durante el escaneo en la situación presentada por la pregunta",
          "Compartir claves de un usuario IAM con el proveedor, en un entorno típico de producción, en este contexto",
          "Emparejar la VPC del proveedor permanentemente"
        ],
        "x": "Sin credenciales compartidas, pista de auditoría completa, revocación fácil."
      },
      "14968858-8344-478c-ac49-345b079903ad": {
        "a": "Sin puertos entrantes ni claves SSH; sesiones autorizadas por IAM totalmente registradas, en condiciones operativas ordinarias",
        "q": "¿Por qué SSM Session Manager es más seguro que SSH con pares de claves?",
        "wrong": [
          "Es más rápido que SSH porque el tráfico salta la pila de red de la instancia",
          "No necesita permisos IAM",
          "Usa cifrado más ligero que SSH"
        ],
        "x": "Elimina todo el problema de gestión de claves SSH."
      },
      "2f894c92-6e15-408b-91ba-650199f0ca59": {
        "a": "Vulnerabilidades de software y alcanzabilidad de red en EC2, imágenes ECR y código Lambda",
        "q": "¿Qué evalúa Amazon Inspector que GuardDuty no?",
        "wrong": [
          "Intrusiones activas y comportamiento de atacante, hallados analizando registros de flujo VPC y consultas DNS",
          "Exfiltración de datos basada en DNS",
          "Actividad anómala de API IAM"
        ],
        "x": "Inspector encuentra CVE parcheables; GuardDuty encuentra comportamiento malicioso activo."
      },
      "3442730a-d132-43a1-b8f4-fb25c6f9e623": {
        "a": "Para hacer fallar la compilación ante CVE conocidos antes de que una imagen llegue a producción",
        "q": "¿Por qué ejecutar Inspector en imágenes ECR en el pipeline CI/CD?",
        "wrong": [
          "Acelera compilaciones de contenedores almacenando en caché capas ya escaneadas como prevé la configuración descrita",
          "Reemplaza pruebas unitarias",
          "ECR no puede guardar resultados de escaneo, en las condiciones descritas aquí, para este despliegue"
        ],
        "x": "Desplaza a la izquierda: haz fallar la compilación, no la auditoría."
      },
      "3a59a340-513d-44b9-b9c7-ec3fa844966a": {
        "a": "SSRF contra IMDSv1 expuso credenciales de rol: impone IMDSv2 y mínimo privilegio",
        "q": "¿Cuál fue la lección de seguridad de la brecha Capital One de 2019 para arquitectos AWS?",
        "wrong": [
          "Los buckets S3 eran públicos por defecto, así que cada bucket tuvo que bloquearse a mano después",
          "El cifrado KMS puede evitarse",
          "Un WAF detiene cada ataque web"
        ],
        "x": "Al examen le encanta este caso: servicio de metadatos más rol demasiado amplio."
      },
      "4566ef31-0002-417b-99e3-868c477dda0e": {
        "a": "Un punto de enlace privado alcanzado por VPN o bastión; nunca público a Internet",
        "q": "¿Cómo debería asegurarse el acceso al punto de enlace de clúster EKS?",
        "wrong": [
          "Usar un punto público abierto a 0.0.0.0/0, en condiciones operativas ordinarias, en este escenario",
          "Desactivar RBAC de Kubernetes",
          "Usar un punto público y compartir una credencial cluster-admin con todos los desarrolladores"
        ],
        "x": "Puntos de enlace EKS públicos son una mala configuración principal."
      },
      "473195ba-a316-4573-a192-d9e5cd774192": {
        "a": "Parcheo programado y automatizado con líneas base e informes de cumplimiento entre flotas, como típicamente se implementa en la práctica",
        "q": "¿Qué proporciona Systems Manager Patch Manager para cumplimiento?",
        "wrong": [
          "Reemplaza el escaneo Inspector",
          "Parchea objetos S3",
          "Es una herramienta manual: cada instancia debe parchearse a mano desde la consola EC2"
        ],
        "x": "Prueba el estado de parches a auditores centralmente."
      },
      "8332ecad-329f-4a7e-ae6a-4959c5d1befd": {
        "a": "Una política que deniegue RunInstances a menos que IMDSv2 sea requerido, más una regla Config",
        "q": "¿Cómo impides que instancias EC2 se lancen sin IMDSv2?",
        "wrong": [
          "No puede imponerse en tiempo de lanzamiento",
          "Solo revisando cada lanzamiento manualmente, en las condiciones descritas aquí, con este enfoque",
          "Nada se necesita, porque IMDSv1 ya fue desactivado en cada tipo de instancia EC2"
        ],
        "x": "Barrera más control detectivo. También puedes fijar valores por defecto de metadatos de instancia a nivel de cuenta para que nuevos lanzamientos exijan IMDSv2."
      },
      "89a618e7-b92c-4022-b0dc-4af4ebc48db5": {
        "a": "Rol de ejecución de mínimo privilegio, sin camino a Internet salvo necesidad, y secretos desde Secrets Manager, en circunstancias ordinarias",
        "q": "Una función Lambda procesa PII. ¿Cuáles son los tres principales pasos de refuerzo?",
        "wrong": [
          "Darle AdministratorAccess como prevé la configuración descrita en la situación presentada por la pregunta en este contexto preciso para el entorno descrito",
          "Desplegarla en una subred pública en las condiciones operativas descritas según los ajustes actualmente vigentes aquí para el perímetro afectado por esta pregunta",
          "Desplegarla en una subred pública con un WAF delante, y guardar secretos en variables de entorno en el marco del despliegue descrito aquí para este tipo de carga de trabajo"
        ],
        "x": "Delimita identidad, red y secretos juntos."
      },
      "9080a67e-e8c2-46d2-a0db-998ca1276e72": {
        "a": "Entornos de cómputo aislados y atestiguados para procesar datos muy sensibles como claves cripto, en la mayoría de configuraciones",
        "q": "¿Qué proporciona habilitar Nitro Enclaves para cargas EC2?",
        "wrong": [
          "Red más rápida entre instancias, evitando la pila de red del hipervisor según la configuración vigente en el marco del despliegue descrito aquí",
          "Precio de instancia más barato para el perímetro afectado por esta pregunta como prevé la configuración descrita en la situación presentada por la pregunta",
          "Parcheo automático del sistema operativo para este tipo de carga de trabajo en las condiciones operativas descritas según los ajustes actualmente vigentes aquí"
        ],
        "x": "Sin almacenamiento persistente, sin acceso admin, atestiguación criptográfica."
      },
      "908c6f07-9111-41b2-9cb9-f011f35c5ec8": {
        "a": "Aplicar centralmente políticas WAF, Shield Advanced y de grupos de seguridad entre cuentas",
        "q": "¿Cómo ayuda AWS Firewall Manager a la seguridad de infraestructura multicuenta?",
        "wrong": [
          "Reemplaza GuardDuty",
          "Gestiona una cuenta a la vez, así que cada cuenta necesita su propia configuración Firewall Manager",
          "Gestiona usuarios IAM en este contexto preciso para el entorno descrito según la configuración vigente"
        ],
        "x": "Una política, cada cuenta conforme."
      },
      "cf267e1d-d6ca-475b-8af4-300978410ee3": {
        "a": "Producir automáticamente AMI reforzadas, probadas y versionadas para que cada instancia arranque conforme, en este entorno",
        "q": "¿Cuál es el propósito de EC2 Image Builder en un pipeline seguro?",
        "wrong": [
          "Construye solo imágenes de contenedores y las empuja a ECR",
          "Reemplaza Patch Manager",
          "Es una herramienta de facturación"
        ],
        "x": "Imágenes doradas eliminan servidores copo de nieve."
      },
      "d6898469-3f9d-41f7-9975-fa1cb0e156cb": {
        "a": "El hallazgo de criptomoneda de GuardDuty más alarmas de anomalía CPU",
        "q": "¿Cómo detectas rápidamente un minero cripto en EC2?",
        "wrong": [
          "Revisar el panel de facturación a fin de mes por gasto EC2 inesperado",
          "Esperar quejas de usuarios sobre velocidad, bajo los supuestos habituales",
          "Desactivar CloudTrail para reducir ruido, en una configuración de producción convencional, en principio"
        ],
        "x": "Capas de detección: comportamiento, métricas, vulnerabilidades."
      },
      "db32865d-eae0-4ccd-bc30-c6be90a463f0": {
        "a": "Permisos IAM finos por pod sin compartir credenciales del rol de nodo",
        "q": "¿Qué resuelve EKS Pod Identity (o IRSA)?",
        "wrong": [
          "Reemplaza RBAC de Kubernetes",
          "Cifra tráfico pod-a-pod para que pods no puedan leer credenciales unos de otros",
          "Funciona solo en AWS Fargate"
        ],
        "x": "Cada cuenta de servicio obtiene exactamente el acceso AWS que necesita."
      },
      "f4bd29e9-d11a-48b7-b9c5-a34ff9a0b742": {
        "a": "Cada instancia lanzada por la flota hereda automáticamente la base segura",
        "q": "¿Por qué las plantillas de lanzamiento Auto Scaling deberían imponer IMDSv2 y EBS cifrado?",
        "wrong": [
          "Mejora el rendimiento de instancia en este contexto preciso para el entorno descrito",
          "Es requerido para Spot Instances según la configuración vigente en el marco del despliegue descrito aquí",
          "Plantillas de lanzamiento no pueden fijar opciones de metadatos o cifrado, así que cada instancia debe corregirse"
        ],
        "x": "Valores seguros por defecto a nivel de plantilla vencen correcciones por instancia."
      },
      "f93a49c0-5f32-4869-a685-0ac48151e00f": {
        "a": "Envía a Security Hub, prioriza por explotabilidad, parchea vía Patch Manager",
        "q": "¿Cómo deberían operacionalizarse los hallazgos Inspector a escala?",
        "wrong": [
          "Enviar cada hallazgo por correo al equipo propietario",
          "Ignorar hallazgos informativos",
          "Desactivar Inspector tras el primer escaneo completo"
        ],
        "x": "Hallazgos sin pipeline de remediación son solo ruido."
      }
    }
  },
  "awss-governance": {
    "title": "Gobernanza de seguridad a gran escala",
    "summary": "Organizations, Control Tower, reglas de Config y auditabilidad. (Dominio 6.0)",
    "cards": {
      "0353e52e-65e7-4422-9b4a-a9a59c7c29d3": {
        "a": "Barreras requeridas: SCP, reglas Config, registro, cifrado y reglas de red, como típicamente se implementa en la práctica",
        "q": "¿Qué debería definir un documento de línea base de seguridad en la nube?",
        "wrong": [
          "Una lista de nombres de empleados en este contexto preciso para el entorno descrito según la configuración vigente en el marco del despliegue descrito aquí",
          "Texto de marketing y descripciones para clientes del programa de seguridad como prevé la configuración descrita en la situación presentada por la pregunta",
          "Solo el presupuesto de seguridad"
        ],
        "x": "Codifica lo no negociable; automatiza su imposición."
      },
      "15c6d8a8-3da2-4afb-9dcb-ad4aeb79b5a5": {
        "a": "Una regla Config en toda la organización para cifrado, informada centralmente",
        "q": "¿Qué es un control detectivo para asegurar estándares de cifrado entre 100 cuentas?",
        "wrong": [
          "Comprobaciones manuales de consola en cada cuenta, registradas en una hoja compartida",
          "Una SCP por bucket",
          "Recordatorios por correo a propietarios de cuentas, en condiciones operativas ordinarias, como práctica estándar"
        ],
        "x": "Detecta deriva en todas partes desde un lugar."
      },
      "1f3c46da-288d-4617-a364-3b223a826450": {
        "a": "Aprovisionamiento de cuentas estandarizado y preaprobado con líneas base aplicadas automáticamente",
        "q": "¿Qué es AWS Control Tower Account Factory?",
        "wrong": [
          "Una calculadora de facturación",
          "Una cola manual de tickets donde ingenieros aprovisionan cada cuenta nueva a mano",
          "Un gestor de flota EC2"
        ],
        "x": "Cada cuenta nueva nace conforme."
      },
      "21dfc2df-9e16-4419-806c-75dd3800b758": {
        "a": "Desde la cuenta de archivo de registros usando Athena o CloudTrail Lake",
        "q": "¿Cómo debería consultarse CloudTrail entre cuentas durante un incidente?",
        "wrong": [
          "Iniciar sesión en cada cuenta por turnos y buscar su propio historial de eventos CloudTrail",
          "Descargar todos los registros localmente, en las condiciones descritas aquí, en esta configuración",
          "Pedir a AWS Support que ejecute la consulta, en un entorno típico de producción, en este servicio"
        ],
        "x": "Una superficie de consulta para cada cuenta."
      },
      "2bc483f6-a0a1-4a4f-97b9-b74e7534c900": {
        "a": "Herramientas de seguridad (GuardDuty, Security Hub, Macie) se gestionan centralmente",
        "q": "¿Cómo mejora una cuenta de administrador delegado las operaciones de seguridad?",
        "wrong": [
          "Concede derechos admin en cada cuenta miembro al equipo central de seguridad",
          "Reemplaza SCP",
          "Se usa solo para facturación"
        ],
        "x": "La cuenta de gestión permanece bloqueada; administradores de seguridad trabajan en la cuenta delegada."
      },
      "360acee9-662f-4836-ae57-d9b4afc1ae40": {
        "a": "SCP limitan lo que una cuenta entera puede hacer; límites de permisos limitan lo que administradores delegados pueden conceder",
        "q": "¿Cómo trabajan juntas SCP y límites de permisos?",
        "wrong": [
          "Entran en conflicto, así que una cuenta puede usar SCP o límites de permisos pero nunca ambos",
          "Límites anulan SCP",
          "SCP aplican por usuario"
        ],
        "x": "Dos capas: techo de cuenta, luego techo de delegación."
      },
      "476f77e3-9e41-43fd-8c3e-0123bfb68d93": {
        "a": "Cuentas separadas por carga de trabajo y entorno, gobernadas centralmente por SCP y registro",
        "q": "¿Cuál es la estructura de cuentas AWS recomendada para seguridad?",
        "wrong": [
          "Una cuenta para cada carga y entorno, separadas por roles IAM y etiquetas de recurso",
          "Una cuenta por desarrollador",
          "Las cuentas no pueden gobernarse centralmente"
        ],
        "x": "Los límites de cuenta son el aislamiento más fuerte que ofrece AWS."
      },
      "4d2a0fb2-4ef4-4791-8b70-8bed63696b3f": {
        "a": "Reglas EventBridge que enrutan hallazgos por cuenta, gravedad y etiquetas",
        "q": "¿Cómo deberían enrutarse hallazgos de seguridad automáticamente al equipo correcto?",
        "wrong": [
          "Enviar cada hallazgo por correo a una lista de distribución, donde cada equipo elige los suyos",
          "Revisar la consola Security Hub diariamente, en condiciones típicas de producción, en este contexto",
          "Ignorar hallazgos de baja gravedad"
        ],
        "x": "Hallazgos mueren en bandejas de entrada; enrútalos a propietarios."
      },
      "61c04a1d-0447-41f9-af16-a1f5c2188273": {
        "a": "Cuentas nuevas empiezan con servicios permitidos mínimos; equipos solicitan expansión por control de cambio, en condiciones operativas ordinarias",
        "q": "¿Cuál es el principio tras SCP de «denegar por defecto» para cuentas nuevas?",
        "wrong": [
          "Cuentas nuevas obtienen admin completo para que equipos vayan rápido, y se bloquean después para el entorno descrito según la configuración vigente",
          "SCP no pueden denegar acciones",
          "Bloquea cada API AWS"
        ],
        "x": "Mínimo privilegio aplicado a nivel de organización."
      },
      "68b4cb15-819c-467e-a4e6-d31873405a47": {
        "a": "Identifica recursos cambiados fuera de IaC para que estado de cumplimiento coincida con plantilla aprobada, en el caso presente",
        "q": "¿Qué es detección de deriva en CloudFormation y por qué importa para gobernanza?",
        "wrong": [
          "Cifra plantillas para este tipo de carga de trabajo en las condiciones operativas descritas según los ajustes actualmente vigentes aquí",
          "Elimina pilas que han derivado y las redespliega desde la plantilla como prevé la configuración descrita en la situación presentada por la pregunta",
          "Es solo para facturación en este contexto preciso para el entorno descrito según la configuración vigente en el marco del despliegue descrito aquí"
        ],
        "x": "ClickOps socava cada barrera; detéctalo."
      },
      "6df807e1-a07b-4aed-944e-ea5d9e2e26a8": {
        "a": "Almacenamiento inmutable y centralizado para registros CloudTrail y Config de todas las cuentas",
        "q": "¿Cuál es el propósito de la cuenta de archivo de registros en una zona de aterrizaje?",
        "wrong": [
          "Ejecutar cargas de producción que deben mantenerse separadas de cuentas de desarrollo",
          "Guardar solo copias de seguridad",
          "Alojar el sitio web de la empresa"
        ],
        "x": "Pista de auditoría a prueba de manipulación separada de cuentas de carga."
      },
      "72947365-48d6-4791-8e1e-d8beaac40fbc": {
        "a": "CloudTrail en toda la organización con validación a archivo de registros bloqueado, Config registrando en todas partes, en línea con la práctica estándar",
        "q": "¿Cuál es la pista de auditoría mínima que un arquitecto SCS-C03 debería diseñar?",
        "wrong": [
          "CloudTrail en una región para este tipo de carga de trabajo en las condiciones operativas descritas según los ajustes actualmente vigentes aquí para el perímetro afectado por esta pregunta",
          "CloudTrail sin AWS Config en la situación presentada por la pregunta en este contexto preciso para el entorno descrito según la configuración vigente en el marco del despliegue descrito aquí",
          "30 días de CloudTrail en cada cuenta de carga, más Config solo en producción para el perímetro afectado por esta pregunta como prevé la configuración descrita"
        ],
        "x": "No puedes investigar lo que no registraste."
      },
      "7784a261-4da9-44cb-9336-40c610dbabb8": {
        "a": "Muestra centralmente acceso sin uso, público y entre cuentas entre cuentas",
        "q": "¿Cómo ayuda IAM Access Analyzer a gobernar a escala de organización?",
        "wrong": [
          "Escribe y adjunta SCP automáticamente según lo que encuentra en el marco del despliegue descrito aquí",
          "Reemplaza CloudTrail",
          "Funciona en una cuenta solo"
        ],
        "x": "Un panel para riesgo de habilitación."
      },
      "960e7b9b-8372-46f4-9d05-8e181bc875ba": {
        "a": "Una carga comprometida nunca puede alcanzar facturación, Organizations o controles SCP",
        "q": "¿Por qué separar la cuenta de gestión de todas las cargas?",
        "wrong": [
          "Ahorra dinero en la factura",
          "Es requerido antes de que IAM Identity Center pueda habilitarse en cualquier parte de la organización",
          "Cargas corren más rápido en otras cuentas, como comúnmente se configura en producción, en esta aplicación"
        ],
        "x": "La cuenta más privilegiada hace lo menos."
      },
      "a835f853-ab23-47c2-b47e-33baebb4dc79": {
        "a": "Políticas de punto de enlace y SCP que lo bloquean, evidenciadas por Config y CloudTrail, en este servicio",
        "q": "¿Cómo pruebas a reguladores que ningún dato de producción salió de la región?",
        "wrong": [
          "Atestiguaciones firmadas de desarrolladores de que ningún dato se copió fuera de la región para este tipo de carga de trabajo",
          "Revisar el informe de facturación en las condiciones operativas descritas según los ajustes actualmente vigentes aquí",
          "No puede probarse para el perímetro afectado por esta pregunta como prevé la configuración descrita en la situación presentada por la pregunta"
        ],
        "x": "Prevén, luego prueba con registros."
      },
      "ac372b0d-96be-40e6-8abb-b41883d8fe5a": {
        "a": "Informes de auditoría de terceros bajo demanda (SOC 2, ISO 27001, PCI) para aseguramiento de clientes y reguladores",
        "q": "¿Cuál es el papel de AWS Artifact en gobernanza?",
        "wrong": [
          "Configura SCP en las condiciones operativas descritas según los ajustes actualmente vigentes aquí para el perímetro afectado por esta pregunta",
          "Escanea tus recursos en busca de vulnerabilidades y las informa a auditores en este contexto preciso para el entorno descrito",
          "Gestiona claves KMS según la configuración vigente en el marco del despliegue descrito aquí para este tipo de carga de trabajo"
        ],
        "x": "Diligencia debida sin auditar AWS tú mismo."
      },
      "c403a93a-61e4-436e-a906-7ce1c1850826": {
        "a": "Preventivas (SCP) bloquean acciones no conformes; detectivas (reglas Config) las señalan después",
        "q": "¿Cuál es la diferencia entre barreras preventivas y detectivas en Control Tower?",
        "wrong": [
          "Son idénticas",
          "Barreras detectivas bloquean acciones no conformes",
          "Barreras aplican solo a S3"
        ],
        "x": "Prevén lo que puedas; detecta el resto. Control Tower también tiene controles proactivos (ganchos CloudFormation) que comprueban recursos antes de aprovisionarlos."
      },
      "cec76051-d890-45d7-9312-68f333029cd2": {
        "a": "Despliega el paquete CIS en toda la organización; recursos no conformes e historial se exportan como evidencia",
        "q": "¿Cómo pueden paquetes de conformidad Config probar cumplimiento del benchmark CIS a auditores?",
        "wrong": [
          "Paquetes de conformidad cifran datos",
          "Reemplazan pruebas de penetración",
          "Auditores no pueden acceder a datos Config, así que deben tomarse capturas para cada control para este tipo de carga de trabajo"
        ],
        "x": "Evidencia continua vence capturas puntuales."
      },
      "d0e72809-6596-4733-9ca0-6a25dce63980": {
        "a": "Desactivar acceso SSO/IAM primero, revocar sesiones y rotar secretos compartidos, en condiciones típicas de producción",
        "q": "Cuando un empleado se va, ¿cuál es la secuencia correcta de salida AWS?",
        "wrong": [
          "Eliminar el usuario IAM inmediatamente según los ajustes actualmente vigentes aquí para el perímetro afectado por esta pregunta",
          "Esperar 30 días por si regresa, luego retirar su acceso para este tipo de carga de trabajo en las condiciones operativas descritas",
          "Cambiar su contraseña solo"
        ],
        "x": "Retiro de acceso antes de eliminación de cuenta preserva continuidad de auditoría."
      },
      "e026c226-3e00-4c2a-87e1-69e903a9faf3": {
        "a": "Etiquetas impulsan automatización: SCP, reglas Config y asignación de costos se basan en etiquetas consistentes, en la situación descrita",
        "q": "¿Cuál es el valor de seguridad de una estrategia de etiquetado impuesta por política?",
        "wrong": [
          "Etiquetas mejoran rendimiento",
          "Etiquetas son solo cosméticas",
          "Etiquetado ocurre automáticamente, así que ninguna política de etiquetas necesita imponerse en las condiciones operativas descritas según los ajustes actualmente vigentes aquí"
        ],
        "x": "Recursos sin etiquetar escapan a la gobernanza."
      },
      "e3b6ff92-4d77-44ea-90d4-670ab974839d": {
        "a": "Ni un administrador comprometido puede eliminar permanentemente objetos de registro versionados sin el dispositivo MFA, como parte de operaciones diarias",
        "q": "¿Por qué exigir MFA Delete en el bucket S3 de archivo de registros?",
        "wrong": [
          "Cifra cada objeto de registro con una clave que solo el titular del dispositivo MFA puede usar en la situación presentada por la pregunta en este contexto preciso",
          "Es requerido para habilitar versionado",
          "Acelera recuperación de registros"
        ],
        "x": "Protege la pista de auditoría contra eliminación por interno o atacante."
      },
      "fd39240d-9053-4b04-8d88-c3af4742fe8c": {
        "a": "Recopilación continua de evidencia mapeada a marcos (CIS, PCI, HIPAA) para preparación de auditoría, en línea con la práctica estándar",
        "q": "¿Qué proporciona AWS Audit Manager?",
        "wrong": [
          "Realiza pruebas de penetración y mapea resultados a marcos de cumplimiento para el perímetro afectado por esta pregunta como prevé la configuración descrita",
          "Emite certificados TLS",
          "Reemplaza CloudTrail"
        ],
        "x": "Convierte datos Config y CloudTrail en informes amigables para auditores."
      }
    }
  }
};
