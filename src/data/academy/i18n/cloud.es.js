// Traducción es (español neutro, registro « tú ») de los mazos de
// Cloud cl-core-services … cl-sre (8 mazos, 101 tarjetas,
// 3 puzles) — tramos de tarjetas del 2026-12-20/21, que acompañan
// a las lecciones de Cloud traducidas (cl-concepts, mazo gratuito,
// ya estaba traducido en free-decks.es.js; Cloud completo 9/9).
// SOLO FUENTE DE AUTORÍA: la lee scripts/export-content.mjs vía
// cardsI18n.js; nunca importar desde el código de la aplicación
// (las respuestas premium no deben entrar en el paquete público).
// Regla del UUID compartido: cada traducción cubre el UUID inglés de
// la misma tarjeta (el progreso se clave por UUID), nunca un UUID
// nuevo ni un rev aumentado. Comandos, código y siglas quedan en
// inglés; las opciones están equilibradas en longitud: la respuesta
// correcta nunca es la más larga y la más corta es al menos el 80 %
// de la más larga. Títulos/resúmenes tomados del tramo de catálogo.
// Authoring source only — exporter-read; shared-UUID overlays, see cardsI18n.js.
export default {
  "cl-core-services": {
    "title": "Servicios principales en AWS, Azure y GCP",
    "summary": "Equivalentes de cómputo, almacenamiento, bases de datos y redes.",
    "cards": {
      "5d0f0097-fcad-488f-937e-6dec2d6f583a": {
        "a": "EC2, el servicio de máquinas virtuales de AWS",
        "q": "Las máquinas virtuales de AWS se llaman…",
        "wrong": [
          "S3, el servicio de almacenamiento de objetos de Amazon",
          "Lambda, el servicio de funciones serverless de AWS",
          "RDS, el servicio de bases de datos relacionales de AWS"
        ],
        "x": "Azure: Virtual Machines; GCP: Compute Engine."
      },
      "535495ce-f77d-4f0d-a14e-44f3015ad43b": {
        "a": "S3, el almacenamiento de objetos de Amazon en este caso, en este esquema",
        "q": "El almacenamiento de objetos de AWS es…",
        "wrong": [
          "EBS, el almacenamiento en bloque conectado a instancias EC2",
          "EFS, el almacenamiento de archivos compartido de Amazon",
          "Solo Glacier, la clase de archivo del almacenamiento S3"
        ],
        "x": "Azure: Blob Storage; GCP: Cloud Storage."
      },
      "464275e3-1d85-4872-9bf9-589d5f755c85": {
        "a": "EBS, el almacenamiento en bloque de instancias EC2 a este nivel en este dominio",
        "q": "El almacenamiento en bloque de AWS conectado a EC2 es…",
        "wrong": [
          "S3, el almacenamiento de objetos de Amazon Web Services para este servicio en este contexto",
          "EFS, el almacenamiento de archivos compartido de Amazon según la política a esta escala",
          "DynamoDB, la base NoSQL clave-valor de Amazon en este dominio según la política a esta escala"
        ],
        "x": "Como un disco virtual. EFS es almacenamiento de archivos compartido."
      },
      "e5ee4b7e-b08a-42e1-87ed-b78d7d2894b6": {
        "a": "RDS (y Aurora), las bases relacionales de AWS a este nivel en este dominio",
        "q": "El servicio de base de datos relacional gestionada de AWS es…",
        "wrong": [
          "DynamoDB, el servicio de base de datos NoSQL clave-valor en este dominio según la política",
          "Redshift, el almacén de datos para analítica de Amazon según la política a esta escala",
          "ElastiCache, la caché en memoria para Redis de Amazon en este contexto en la práctica"
        ],
        "x": "Azure SQL Database; GCP Cloud SQL."
      },
      "ea6e94ba-f952-43b9-9d8a-49537fbc7189": {
        "a": "DynamoDB, la base NoSQL clave-valor de AWS en producción",
        "q": "La base de datos NoSQL clave-valor gestionada de AWS es…",
        "wrong": [
          "RDS, el servicio de bases relacionales gestionadas de AWS",
          "Aurora, la base relacional compatible con MySQL de AWS",
          "Redshift, el almacén de datos analítico de Amazon"
        ],
        "x": "Azure Cosmos DB; GCP Firestore/Bigtable."
      },
      "404aded3-58ca-490e-87a8-5471897771b6": {
        "a": "VPC, la red virtual aislada de Amazon en este dominio",
        "q": "¿Cómo se llama la red virtual aislada de AWS?",
        "wrong": [
          "Grupo de subredes, un conjunto de subredes de la cuenta",
          "Direct Connect, el enlace dedicado al sitio local de AWS",
          "Transit Gateway, el centro de redes VPC de Amazon"
        ],
        "x": "Azure: VNet; GCP: VPC (global)."
      },
      "54f64cb7-2a0d-4391-87ab-96cd98734286": {
        "a": "IAM (más IAM Identity Center para SSO) para este servicio, sobre esta base",
        "q": "El servicio de identidad de AWS es…",
        "wrong": [
          "Solo Cognito, para registro e inicio de sesión de usuarios",
          "KMS, que gestiona claves de cifrado para servicios de AWS",
          "GuardDuty, el servicio de monitoreo y detección de amenazas"
        ],
        "x": "Azure: Entra ID; GCP: Cloud IAM."
      },
      "33852afd-10e0-462b-83dc-51c6efaf404e": {
        "a": "CloudTrail, el registro de auditoría de llamadas API, en este entorno",
        "q": "¿Servicio de AWS que registra llamadas a la API para auditoría?",
        "wrong": [
          "CloudWatch, el servicio de métricas y registros de AWS",
          "Config, el servicio de inventario de recursos de AWS",
          "Inspector, el servicio de evaluación de vulnerabilidades"
        ],
        "x": "Azure: Activity Log; GCP: Cloud Audit Logs."
      },
      "e99a30c2-40ab-4748-b13a-27e27f69a405": {
        "a": "CloudWatch, las métricas y registros de AWS en este contexto en la práctica",
        "q": "¿Servicio de AWS de monitoreo de métricas y registros?",
        "wrong": [
          "CloudTrail, el registro de auditoría de llamadas API de AWS en la práctica para esta red",
          "Solo X-Ray, el servicio de trazado de Amazon en la práctica para esta red",
          "Trusted Advisor, las recomendaciones de buenas prácticas a este nivel en este dominio"
        ],
        "x": "Azure Monitor; GCP Cloud Monitoring/Logging."
      },
      "875bca5c-cb45-4e54-b7c1-40e8045f9a57": {
        "a": "EKS, el Kubernetes gestionado de Amazon a esta escala",
        "q": "Kubernetes gestionado en AWS es…",
        "wrong": [
          "ECS, el servicio de orquestación de contenedores de AWS",
          "Fargate, el motor de contenedores serverless de AWS",
          "Lightsail, los servidores virtuales simplificados de Amazon"
        ],
        "x": "Azure AKS; GCP GKE."
      },
      "7a42b63e-5ced-4d7e-a539-2bf3a53b4447": {
        "a": "Glacier (Deep Archive para lo más barato) en la práctica, por lo general",
        "q": "¿Qué clase de almacenamiento S3 conviene a archivos rara vez consultados?",
        "wrong": [
          "S3 Standard, la clase por defecto del almacenamiento de objetos",
          "Solo Intelligent-Tiering, la clase de niveles automáticos",
          "EBS gp3, el volumen en bloque SSD de uso general de Amazon"
        ],
        "x": "La recuperación tarda de minutos a horas."
      },
      "a9f3724d-89e8-4dcc-9ff7-e8c0e79cdf91": {
        "a": "La gestión central de múltiples cuentas de AWS en este caso, en muchos casos",
        "q": "¿Qué aporta AWS Organizations?",
        "wrong": [
          "Una calculadora de facturación que estima costos mensuales",
          "Una VPN, que tuneliza tráfico de administración a la oficina",
          "Una CDN, que cachea páginas de cuenta cerca de los usuarios"
        ],
        "x": "Multicuenta es el límite de aislamiento recomendado."
      },
      "461cafc2-be29-426c-aeb9-dbdfb3670b11": {
        "a": "Azure Virtual Machines, las VM de Microsoft para esta red",
        "q": "El servicio de máquinas virtuales de Azure se llama…",
        "wrong": [
          "Blob Storage, el almacenamiento de objetos para máquinas virtuales",
          "Azure SQL, el servicio de base relacional gestionada en producción",
          "Azure Functions, VM serverless que corren por eventos en este dominio"
        ],
        "x": "El equivalente directo de EC2."
      },
      "2fe91bec-676f-4e0c-821f-52d253dd48f5": {
        "a": "Compute Engine, las máquinas virtuales de GCP a este nivel",
        "q": "El servicio de máquinas virtuales de GCP se llama…",
        "wrong": [
          "Cloud Storage, el almacenamiento de objetos de Google Cloud",
          "BigQuery, el almacén de datos analítico de Google",
          "Solo App Engine, la plataforma PaaS clásica de Google"
        ],
        "x": "El equivalente directo de EC2."
      },
      "8dc9c75e-a70e-451a-9c4d-832007bed7e9": {
        "a": "Blob Storage, el almacenamiento de objetos de Microsoft en este dominio, en este sistema",
        "q": "El servicio de almacenamiento de objetos de Azure es…",
        "wrong": [
          "Solo Azure Files, el recurso compartido SMB de Azure para este servicio",
          "Azure SQL, el servicio de base relacional gestionada según la política",
          "Azure DNS, el servicio de alojamiento DNS de Microsoft según la política"
        ],
        "x": "El equivalente directo de S3."
      },
      "88762b71-877e-49dd-a32f-808b756349c4": {
        "a": "Cloud Storage, el almacenamiento de objetos de Google para este servicio",
        "q": "El servicio de almacenamiento de objetos de GCP es…",
        "wrong": [
          "Persistent Disk, el almacenamiento en bloque de Google Cloud a esta escala",
          "Bigtable, la base NoSQL a gran escala de Google según la política",
          "Cloud SQL, el servicio de base relacional gestionada de GCP en la práctica"
        ],
        "x": "El equivalente directo de S3."
      },
      "8b759542-0668-4d58-9908-57680acf71e9": {
        "a": "Azure SQL Database, la base relacional gestionada para este servicio",
        "q": "La base de datos relacional gestionada de Azure es…",
        "wrong": [
          "Cosmos DB, la base NoSQL distribuida globalmente de Azure a esta escala",
          "Blob Storage, el almacenamiento de objetos para tablas relacionales a esta escala",
          "Azure Cache, la caché en memoria para aplicaciones a esta escala en este caso"
        ],
        "x": "El equivalente directo de RDS; Azure también ofrece PostgreSQL/MySQL gestionados."
      },
      "765b9558-40f3-44b6-904e-b5b2d7371e2a": {
        "a": "Cloud SQL, la base relacional gestionada de GCP, de esta manera",
        "q": "La base de datos relacional gestionada de GCP es…",
        "wrong": [
          "BigQuery, el almacén de datos analítico de Google",
          "Firestore, la base NoSQL documental de Google Cloud",
          "Solo Spanner, la base distribuida global de Google"
        ],
        "x": "El equivalente directo de RDS para MySQL, PostgreSQL y SQL Server."
      },
      "46f55342-0f8c-455e-afe3-7b93d92ad81d": {
        "a": "Virtual Network (VNet), la red aislada de Azure",
        "q": "La red virtual aislada de Azure se llama…",
        "wrong": [
          "ExpressRoute, el enlace dedicado al sitio local de Azure",
          "Azure DNS, el servicio de alojamiento DNS de Microsoft",
          "Load Balancer, el balanceador de carga de Microsoft"
        ],
        "x": "El equivalente directo de una VPC de AWS; subredes y emparejamiento funcionan parecido."
      },
      "4e60041c-f8b8-4b40-afb0-e478175281cf": {
        "a": "Una VPC, y es global en vez de regional a esta escala, en este entorno",
        "q": "La red virtual de GCP es…",
        "wrong": [
          "Solo una subred, un rango dentro de una sola región",
          "Cloud NAT, que deja recursos privados salir a Internet",
          "Cloud Router, que intercambia rutas con redes locales"
        ],
        "x": "Una VPC de GCP abarca todas las regiones, a diferencia de las redes regionales de AWS y Azure."
      },
      "7ba74d7d-6fa4-4236-a43f-39209a637c60": {
        "a": "Microsoft Entra ID (antes Azure AD) de Microsoft en la práctica, en muchos casos",
        "q": "El servicio de identidad de Azure es…",
        "wrong": [
          "Azure Key Vault, que guarda secretos y certificados en este caso",
          "Azure Policy, que aplica reglas a todos los recursos a este nivel",
          "Defender, el servicio de monitoreo y protección contra amenazas"
        ],
        "x": "El equivalente directo de AWS IAM para usuarios y SSO."
      },
      "3a020460-c73f-4298-8e9e-c75a5e07003d": {
        "a": "Cloud IAM, el servicio de identidad de Google en este caso",
        "q": "El servicio de identidad de GCP es…",
        "wrong": [
          "Cloud KMS, el servicio de gestión de claves de Google",
          "Cloud Audit Logs, el registro de auditoría de Google Cloud, como regla general",
          "Solo BeyondCorp, el acceso zero-trust de Google en producción"
        ],
        "x": "El equivalente directo de AWS IAM para usuarios, grupos y roles."
      },
      "02cea836-20b2-4496-8cc1-4603d7054e9e": {
        "a": "Azure Monitor (métricas, registros, alertas) para esta red",
        "q": "El servicio de monitoreo de Azure es…",
        "wrong": [
          "Azure Advisor, recomendaciones de costos y fiabilidad",
          "Azure Sentinel, el SIEM para analítica de seguridad",
          "Application Gateway, el balanceador de carga para tráfico web"
        ],
        "x": "El equivalente directo de CloudWatch."
      },
      "2d101476-6feb-44df-a8ac-87c5634458c2": {
        "a": "Cloud Monitoring (antes Stackdriver) de Google a este nivel, en uso ordinario",
        "q": "El servicio de monitoreo de GCP es…",
        "wrong": [
          "Solo Cloud Trace, el servicio de trazado de Google en este dominio",
          "BigQuery, el almacén de datos analítico de Google en este dominio",
          "Cloud Debugger, la herramienta de depuración de Google Cloud"
        ],
        "x": "El equivalente directo de CloudWatch."
      },
      "9fde0ec1-c7a8-4a18-a334-b5d561ba078a": {
        "a": "Azure Functions, las funciones serverless de Azure, en este diseño",
        "q": "El servicio de funciones serverless de Azure es…",
        "wrong": [
          "Solo Azure Logic Apps, los flujos de trabajo de integración",
          "Azure VMs, las máquinas virtuales de Microsoft Azure",
          "AKS, el servicio Kubernetes gestionado de Microsoft Azure"
        ],
        "x": "El equivalente directo de AWS Lambda."
      },
      "85db0977-c7eb-4c2c-9f64-77d34a72a148": {
        "a": "Cloud Functions y Cloud Run, el serverless de GCP",
        "q": "Las opciones de cómputo serverless de GCP son…",
        "wrong": [
          "Compute Engine, máquinas virtuales que gestionas tú mismo",
          "Solo GKE, los clústeres Kubernetes gestionados de GCP",
          "Solo App Engine, el PaaS clásico para aplicaciones web"
        ],
        "x": "Cloud Run ejecuta cualquier contenedor serverless; ambos encajan con casos Lambda."
      },
      "81b43e33-9824-4291-892c-7776634bb7b1": {
        "a": "AKS (Azure Kubernetes Service) de Microsoft para este servicio",
        "q": "Kubernetes gestionado en Azure es…",
        "wrong": [
          "Azure Container Instances",
          "Azure VMs, máquinas virtuales que gestionas tú mismo en la práctica",
          "Azure Functions, Kubernetes serverless que corre por eventos en la práctica"
        ],
        "x": "El equivalente directo de EKS; el de GCP es GKE."
      }
    }
  },
  "cl-billing-support": {
    "title": "Conceptos básicos de precios, soporte y gobierno",
    "summary": "Modelos de precios, herramientas de costos y etiquetado.",
    "cards": {
      "556888f9-c887-4b0b-bce5-dc9f812c2af3": {
        "a": "Instancias Spot, la capacidad sobrante barata de AWS",
        "q": "¿Qué modelo de precios EC2 es más barato para trabajos interrumpibles?",
        "wrong": [
          "Bajo demanda, la tarifa por hora estándar de instancias EC2",
          "Reservado, el compromiso de uno a tres años en instancias",
          "Dedicated Hosts, los anfitriones físicos dedicados de Amazon"
        ],
        "x": "Hasta ~90 % menos, pero AWS puede reclamarlas con 2 minutos de aviso."
      },
      "2e31a3a1-aab0-4cca-b4db-62e6ce91303b": {
        "a": "Reserved Instances o Savings Plans de Amazon en este caso en producción, en este contexto",
        "q": "¿Qué modelo de precios conviene a cargas estables de 1 a 3 años?",
        "wrong": [
          "Spot, la capacidad sobrante con gran descuento en Amazon a este nivel",
          "Bajo demanda, pagando la tarifa por hora estándar de AWS en este dominio",
          "Free Tier, la asignación gratuita para cuentas nuevas para este servicio"
        ],
        "x": "Comprométete a cambio de grandes descuentos."
      },
      "c06e4120-c557-4422-b41d-1f847016d3fe": {
        "a": "Asignación de costos, propiedad, automatización y políticas",
        "q": "¿Por qué etiquetar recursos en la nube?",
        "wrong": [
          "Rendimiento más rápido para los recursos etiquetados",
          "Cifrado de los datos de los recursos etiquetados en producción",
          "Lo exige TCP para enrutar el tráfico de los recursos"
        ],
        "x": "P. ej. etiquetas owner, environment, cost-center."
      },
      "ec78e016-965d-46c7-82c5-fb57a6d146d5": {
        "a": "Te avisa cuando el gasto cruza un umbral fijado a este nivel",
        "q": "¿Qué hace una alerta de presupuesto?",
        "wrong": [
          "Detiene todos los recursos, apagando toda la cuenta en este dominio",
          "Elimina recursos, borrando datos e instancias de la cuenta",
          "Negocia el precio con el proveedor en tu nombre para este servicio"
        ],
        "x": "Pon una el primer día de cualquier cuenta en la nube."
      },
      "6e850e58-e040-4abb-8264-c06a1a4e53b1": {
        "a": "Cargos por los datos que salen de la nube en producción",
        "q": "¿Qué es el costo de salida (egress)?",
        "wrong": [
          "Cargos por los datos que entran desde Internet en este dominio",
          "Costo de almacenamiento, pagar cada gigabyte guardado",
          "Costo de soporte, pagar ayuda de ingenieros del proveedor"
        ],
        "x": "La entrada suele ser gratuita; la salida entre regiones y a Internet cuesta."
      },
      "cfb23edc-8eda-4d0c-95f2-274e1c5fdcfb": {
        "a": "Ajustar el tamaño de instancia al uso real medido",
        "q": "¿Qué es el redimensionamiento (rightsizing)?",
        "wrong": [
          "Comprar servidores más grandes",
          "Añadir regiones, repartiendo cargas por todo el mundo",
          "Usar solo Spot, pujando por la capacidad libre de Amazon"
        ],
        "x": "A menudo la ganancia de costo más rápida."
      },
      "61d7e20c-0957-4489-8995-fe31885b982a": {
        "a": "Gestión financiera colaborativa de la nube entre ingeniería y finanzas, en este modelo",
        "q": "¿Qué es FinOps?",
        "wrong": [
          "Una app financiera que paga facturas de la nube automáticamente a esta escala",
          "Una región de la nube donde desplegar las cargas en este contexto a esta escala",
          "Una auditoría de cuentas y gastos del proveedor de la nube en este caso"
        ],
        "x": "Informar, optimizar, operar."
      },
      "397660db-dc35-4b1f-b12a-5f624024e598": {
        "a": "Costo total de propiedad, costos ocultos incluidos según la política en este contexto, en realidad",
        "q": "¿Qué es el TCO?",
        "wrong": [
          "La factura mensual de la nube, excluyendo personal, electricidad y costos de migración del proyecto",
          "Un plan de soporte que paga acceso a ingenieros de la nube a esta escala en la práctica",
          "Un crédito fiscal por mover cargas a la nube del proveedor en la práctica en este caso"
        ],
        "x": "Compara electricidad, personal y renovación de hardware locales con la nube."
      },
      "26b11b60-fcd2-4ae7-af73-d50606ba2e40": {
        "a": "Poder sin restricción, no limitable por políticas IAM",
        "q": "¿Por qué la cuenta root no debería usarse a diario?",
        "wrong": [
          "Es más lenta, la consola tarda muchísimo en cargar bien",
          "Se cobra extra, un recargo en cada inicio de sesión",
          "No tiene acceso a consola, solo funciona la API para ella"
        ],
        "x": "Activa MFA, guarda las credenciales bajo llave, usa cuentas de administración por roles."
      },
      "0f69f589-5c09-4075-a2cf-7fb0ed14d92b": {
        "a": "Una base multicuenta segura y preconfigurada a esta escala",
        "q": "¿Qué es una landing zone?",
        "wrong": [
          "Una AZ, un centro de datos aislado dentro de una región para esta red",
          "Un borde CDN, que cachea contenido cerca de los usuarios para esta red",
          "Un extremo VPN, donde termina el túnel de la red en producción"
        ],
        "x": "AWS Control Tower, Azure Landing Zones."
      }
    }
  },
  "cl-networking": {
    "title": "Redes en la nube",
    "summary": "Diseño de VPC, subredes, puertas de enlace y conectividad.",
    "cards": {
      "2c951737-566d-4624-9725-8544a5dba761": {
        "a": "Su tabla de rutas tiene una ruta a una Internet Gateway, en este esquema",
        "q": "¿Qué hace «pública» a una subred en AWS?",
        "wrong": [
          "Tiene un nombre DNS público asignado por AWS al crearla",
          "Usa IPv6 para direccionar todas sus instancias para esta red",
          "No tiene ningún grupo de seguridad conectado a instancias"
        ],
        "x": "Las subredes privadas salen por una puerta NAT."
      },
      "b781ffd3-04bd-4c57-a21d-62a766246628": {
        "a": "Internet saliente solo desde subredes privadas en este caso en producción para este servicio",
        "q": "¿Qué permite una puerta NAT?",
        "wrong": [
          "Tráfico web entrante, usuarios que alcanzan los servidores a este nivel según la política",
          "Acceso VPN, tunelizando desde la oficina hasta la VPC en este dominio en este contexto en la práctica",
          "Resolución DNS, convirtiendo nombres en direcciones IP para este servicio en este contexto en la práctica"
        ],
        "x": "Se usa para parches y llamadas a la API desde instancias privadas."
      },
      "14e3a9d3-562a-4b17-aac6-9073adc384d2": {
        "a": "Con estado, nivel instancia frente a sin estado, nivel subred",
        "q": "¿Grupo de seguridad frente a ACL de red?",
        "wrong": [
          "Grupos de seguridad y NACL son el mismo control a este nivel",
          "El grupo de seguridad no tiene estado, olvida cada conexión",
          "La NACL es por instancia, conectada directamente a cada servidor"
        ],
        "x": "Los grupos de seguridad solo permiten; las NACL permiten y deniegan, evaluadas por número de regla."
      },
      "1ddce465-3ec8-403e-8b3f-f8da74ac0d74": {
        "a": "Una conexión privada entre dos VPC de la nube a este nivel",
        "q": "¿Qué es el emparejamiento de VPC (peering)?",
        "wrong": [
          "Una VPN al sitio local, tunelizando a la oficina de la empresa",
          "Una CDN, que cachea tráfico VPC cerca de los usuarios finales",
          "Un balanceador de carga, que reparte tráfico entre servidores"
        ],
        "x": "No transitivo. Transit Gateway escala en hub-and-spoke."
      },
      "674e4c20-4b40-4cb0-b67d-c62c1c21da33": {
        "a": "Direct Connect, el enlace dedicado de Amazon en producción para este servicio, en esta red",
        "q": "¿Enlace privado dedicado del sitio local a AWS?",
        "wrong": [
          "VPN sitio a sitio, el túnel cifrado por Internet público para este servicio en este contexto",
          "Emparejamiento de VPC, la conexión privada entre dos VPC en este contexto en la práctica",
          "CloudFront, la red de entrega de contenido de Amazon a esta escala en este caso"
        ],
        "x": "Azure ExpressRoute; GCP Cloud Interconnect."
      },
      "c481b6a2-9bc1-4c10-8183-1bb4751ced04": {
        "a": "Alcanza servicios de la nube en privado sin Internet público",
        "q": "¿Qué hace un punto de enlace de VPC (PrivateLink)?",
        "wrong": [
          "Abre la VPC a Internet por una puerta gestionada para este servicio",
          "Reemplaza IAM para controlar el acceso a los servicios en este contexto",
          "Crea una subred dentro de la VPC de la cuenta en la nube en la práctica"
        ],
        "x": "Puntos de enlace de puerta para S3/DynamoDB; de interfaz para otros."
      },
      "707fa318-a791-46ea-a12e-c8112cc921bb": {
        "a": "Application Load Balancer, el balanceador de capa 7",
        "q": "¿Qué balanceador de carga trabaja en capa 7 con enrutamiento por ruta?",
        "wrong": [
          "Network Load Balancer, el balanceador de capa 4 de AWS",
          "Solo Classic LB, el antiguo balanceador de Amazon",
          "Gateway LB, el balanceador para aparatos virtuales"
        ],
        "x": "NLB es capa 4, rendimiento extremo, IP estáticas."
      },
      "0ad3ce58-3b78-4a59-b6b3-2d08b55a747a": {
        "a": "DNS con comprobaciones de salud y políticas de enrutamiento",
        "q": "¿Qué ofrece Route 53?",
        "wrong": [
          "Almacenamiento de objetos, archivos guardados en buckets en línea",
          "Un cortafuegos, que bloquea tráfico no deseado en el borde",
          "Una VPN, que tuneliza consultas DNS hasta la oficina en la práctica"
        ],
        "x": "Enrutamiento por latencia, ponderado, de conmutación y por geolocalización."
      },
      "b5cfdbb5-f59c-4a60-a38d-94a9d0437173": {
        "a": "Los rangos solapados no pueden emparejarse limpiamente",
        "q": "¿Por qué evitar bloques CIDR solapados entre VPC?",
        "wrong": [
          "Ralentiza el DNS, las consultas tardan mucho más",
          "Rompe IAM, así nadie puede iniciar sesión en la cuenta, en la operación diaria",
          "Aumenta el costo, la factura crece cada mes en la cuenta"
        ],
        "x": "Planifica el espacio IP centralmente antes de construir."
      },
      "c3bd1024-816c-4a5d-a1fa-39020be5a248": {
        "a": "Una máquina de salto reforzada, ahora a menudo reemplazada por SSM",
        "q": "¿Qué es un bastión y la alternativa moderna?",
        "wrong": [
          "Un balanceador de carga; ALB, que reparte tráfico entre destinos en la práctica",
          "Un servidor DNS; Route 53",
          "Un NAT; IGW, que deja subredes privadas salir a Internet a este nivel"
        ],
        "x": "Session Manager no necesita puertos entrantes abiertos y registra sesiones."
      },
      "7cb45c36-555a-42f4-b570-897cd639661b": {
        "a": "Registros de metadatos de tráfico IP entrante y saliente de interfaces de red",
        "q": "¿Qué son VPC Flow Logs?",
        "wrong": [
          "Capturas completas de paquetes del tráfico de toda la VPC en este caso a este nivel",
          "Registros de cada llamada a la API hecha contra la VPC para esta red en producción",
          "Registros de aplicación de los servidores de la subred privada a este nivel en producción"
        ],
        "x": "Esenciales para investigaciones; no contienen cargas útiles."
      }
    },
    "puzzles": {
      "8dbb188a-2563-4a14-a4b7-9a4b76d694a6": {
        "prompt": "Tu VPC es 10.0.0.0/16. Desliza hasta el prefijo que da a cada subred 4.096 direcciones.",
        "x": "/20 deja 12 bits de host: 2^12 = 4.096 direcciones, así el /16 se divide en 16 subredes. AWS reserva 5 IP en cada subred."
      }
    }
  },
  "cl-architecture": {
    "title": "Diseño Well-Architected",
    "summary": "Los seis pilares, patrones HA/DR y escalado.",
    "cards": {
      "380508df-92a4-4ac2-83d4-ab2ad3f70307": {
        "a": "6 pilares en el marco Well-Architected de AWS",
        "q": "¿Cuántos pilares tiene el Well-Architected Framework de AWS?",
        "wrong": [
          "4 pilares en el marco Well-Architected de Amazon",
          "5 pilares en el marco Well-Architected de Amazon",
          "7 pilares en el marco Well-Architected de Amazon"
        ],
        "x": "Excelencia operativa, seguridad, fiabilidad, eficiencia de rendimiento, optimización de costos, sostenibilidad."
      },
      "9ffd1020-e125-4da8-bd03-afd1a00d2c3f": {
        "a": "Sostenibilidad, el pilar añadido en 2021 en este caso, en este proceso",
        "q": "¿Qué pilar se añadió más recientemente (2021)?",
        "wrong": [
          "Seguridad, el pilar de protección de las cargas de trabajo",
          "Optimización de costos, el pilar del gasto en la nube",
          "Fiabilidad, el pilar de sobrevivir a fallos de las cargas"
        ],
        "x": "Minimiza el impacto ambiental de las cargas."
      },
      "3ddb32bd-1b05-482f-888b-3625681158f7": {
        "a": "Añadir más instancias para repartir la carga para esta red en producción",
        "q": "¿Qué es el escalado horizontal?",
        "wrong": [
          "Hacer un servidor más grande para llevar más carga en este dominio",
          "Añadir más almacenamiento a las instancias de la carga para este servicio",
          "Actualizar el SO de las instancias de la carga de trabajo para este servicio"
        ],
        "x": "El escalado vertical hace una instancia más grande."
      },
      "52331a73-fd86-4a86-8fd6-0269cc6e3b41": {
        "a": "Cualquier instancia atiende cualquier solicitud, escalando con facilidad",
        "q": "¿Por qué diseñar niveles de aplicación sin estado?",
        "wrong": [
          "Es más barato en licencias, menos tarifas que pagar en producción",
          "Evita el cifrado, los datos quedan en texto plano en este dominio",
          "No necesita balanceador, el tráfico encuentra su camino para este servicio"
        ],
        "x": "Guarda sesiones en una caché o base de datos compartida."
      },
      "f02c13a1-dff4-4574-99f7-ad78053747ed": {
        "a": "Copia de seguridad y restauración, la más barata",
        "q": "¿Estrategia DR de menor costo y recuperación más lenta?",
        "wrong": [
          "Pilot light, sistemas centrales al ralentí y listos",
          "Warm standby, sistemas reducidos ya en marcha",
          "Multisitio, copias completas en marcha en dos lugares"
        ],
        "x": "Luego pilot light, warm standby y multisitio activo/activo."
      },
      "788d8f17-29fe-40d3-b535-7666cc6c46b0": {
        "a": "Pilot light: los datos centrales se replican y servicios mínimos corren al ralentí; escalas al conmutar en este dominio para este servicio según la política, en este despliegue",
        "q": "Tu presupuesto DR no puede pagar un entorno duplicado completo, pero copia y restauración es demasiado lento. ¿Qué estrategia encaja y qué queda en marcha?",
        "wrong": [
          "Un duplicado completo en marcha, todo en vivo a la vez: una configuración multisitio activo/activo, la única estrategia bastante rápida cuando copia y restauración es demasiado lento",
          "Solo copias sin conexión, cintas guardadas en una bóveda lejos del sitio, que hay que restaurar por completo antes de poder servir tráfico alguno a los usuarios del sistema",
          "Ningún DR, nada preparado para un desastre eventual, confiando en reconstruir todo el entorno después de la caída del sitio principal de producción de la empresa"
        ],
        "x": "Más rápido que copia/restauración, más barato que warm standby."
      },
      "2e2b9827-d2a2-41d0-a709-200af61ab264": {
        "a": "Los componentes interactúan por colas o API para que los fallos no se propaguen, en este sistema",
        "q": "¿Qué es el acoplamiento débil?",
        "wrong": [
          "Integración estrecha entre todos los componentes del sistema según la política",
          "Servicios que comparten una base para ver siempre los mismos datos en este caso",
          "Diseño de un solo servidor para toda la aplicación a esta escala en la práctica en este caso"
        ],
        "x": "SQS, SNS y EventBridge desacoplan servicios."
      },
      "2ff0069e-c507-4169-ab73-7a934ca7420f": {
        "a": "Ajusta el número de instancias según salud y demanda según la política",
        "q": "¿Qué hace un grupo de Auto Scaling?",
        "wrong": [
          "Copia las instancias, copiando discos cada noche en este contexto en este caso",
          "Cifra los discos, mezclando todo lo guardado localmente en ellos para esta red",
          "Enruta el DNS, convirtiendo nombres en direcciones IP en este caso para esta red"
        ],
        "x": "Reemplaza automáticamente las instancias fallidas."
      },
      "11b9d83b-598d-4917-a979-92dd642a2d55": {
        "a": "Una réplica en espera síncrona en otra AZ de la nube, en la práctica",
        "q": "¿Qué es un despliegue de base de datos multi-AZ?",
        "wrong": [
          "Una réplica de lectura en otra región para escalar lecturas",
          "Una copia diaria, copiada a almacenamiento cada noche",
          "Una caché, que guarda datos calientes en memoria rápida"
        ],
        "x": "Las réplicas de lectura escalan lecturas, a menudo asíncronas."
      },
      "c0dcc79d-5b69-4896-850a-f048bf08e71f": {
        "a": "Los servidores nunca se parchean en su sitio: se reemplazan con imágenes nuevas, así las modificaciones del atacante se borran en el siguiente despliegue",
        "q": "Un atacante logra persistencia en un servidor modificando sus binarios. ¿Por qué la infraestructura inmutable hace fallar esa persistencia?",
        "wrong": [
          "Porque los discos se montan de solo lectura y nada puede escribirse en ellos, así los binarios modificados por el atacante simplemente no pueden guardarse en el servidor",
          "Porque los servidores nunca se actualizan, así los cambios del atacante quedan congelados en la imagen vieja y nunca pasan cuando se despliega un servidor nuevo en producción",
          "Porque los servidores inmutables están bloqueados y nadie puede iniciar sesión, ni el atacante ni los administradores"
        ],
        "x": "Reduce la deriva de configuración."
      },
      "07adef09-36c9-4c20-b544-4e6e861d87f8": {
        "a": "Ejecutar dos entornos y cambiar el tráfico al nuevo en la práctica en este caso, sobre esta base",
        "q": "¿Qué es el despliegue azul/verde?",
        "wrong": [
          "Codificar flujos de registro por colores para separar errores azules y verdes del sistema",
          "Ejecutar dos regiones activo-activo y repartir el tráfico por igual para esta red",
          "Una prueba de recuperación que conmuta a un segundo sitio a este nivel en producción"
        ],
        "x": "Canary desplaza primero una pequeña parte del tráfico."
      }
    },
    "puzzles": {
      "fef7f4b3-2ac9-4f47-97d8-2338db5f4ec0": {
        "prompt": "Ordena las estrategias DR de la más barata (la más lenta) a la más cara (la más rápida).",
        "x": "Elige la más barata que aún cumpla el RTO y el RPO del negocio.",
        "items": [
          "Copia de seguridad y restauración",
          "Pilot light (piloto encendido)",
          "Warm standby (espera cálida)",
          "Multisitio activo/activo"
        ]
      }
    }
  },
  "cl-containers-iac": {
    "title": "Contenedores, Kubernetes e IaC",
    "summary": "Docker, objetos de Kubernetes, Terraform y CI/CD.",
    "cards": {
      "c9cb70f4-3775-455c-800e-183249b9c063": {
        "a": "Las VM ejecutan un SO invitado completo con su propio kernel, dando aislamiento más fuerte; los contenedores comparten el kernel del anfitrión, así un escape de kernel afecta al anfitrión",
        "q": "Necesitas ejecutar una carga no confiable con aislamiento fuerte del anfitrión. ¿Por qué elegir una VM sobre un contenedor?",
        "wrong": [
          "Porque contenedores y máquinas virtuales son lo mismo, con el mismo kernel compartido y el mismo nivel de aislamiento frente al anfitrión que los ejecuta a ambos a la vez en este caso para esta red",
          "Porque las VM comparten un kernel, igual que los contenedores: ambos corren en el SO del anfitrión, así el aislamiento entre una VM y un contenedor es el mismo en producción",
          "Porque los contenedores necesitan un hipervisor, como las máquinas virtuales, y ese hipervisor es precisamente lo que los aísla del kernel del anfitrión físico de la red"
        ],
        "x": "Los contenedores son más ligeros; las VM dan aislamiento más fuerte."
      },
      "04e4d1e2-1361-46e9-8d80-dcfdbb5347e1": {
        "a": "Las capas sin cambios se reutilizan de la caché: solo se reconstruyen la instrucción cambiada y las posteriores, así reconstruir es rápido en este caso, en este sistema",
        "q": "Cada instrucción de un Dockerfile crea una capa en caché. ¿Cómo acelera esa caché las reconstrucciones?",
        "wrong": [
          "Hace que el contenedor en marcha arranque en milisegundos, porque las capas en caché ya están descomprimidas y listas para ejecutar al lanzar el contenedor en el nodo",
          "Reemplaza la necesidad de un registro para las imágenes, porque cada capa en caché puede compartirse directamente entre las máquinas del equipo de desarrollo del proyecto",
          "Permite a un Dockerfile definir varios contenedores a la vez: cada instrucción arranca un contenedor distinto, así una reconstrucción solo reinicia los cambiados"
        ],
        "x": "Cada instrucción crea una capa en caché."
      },
      "5aa0e0b5-744f-417e-a47f-a9ce327a3b9f": {
        "a": "Un Pod, la unidad desplegable más pequeña de Kubernetes; Kubernetes programa Pods, no contenedores sueltos, y un Pod envuelve uno o más contenedores que comparten red y almacenamiento",
        "q": "¿Por qué no puedes desplegar un solo contenedor directamente en Kubernetes: qué debe envolverlo?",
        "wrong": [
          "Un Node, la máquina de trabajo que ejecuta los pods del clúster y sobre la que Kubernetes programa directamente cada contenedor desplegado por los equipos de desarrollo",
          "Un Deployment, que mantiene el número deseado de réplicas y envuelve directamente el contenedor sin pasar por una unidad de programación intermedia del clúster en este dominio",
          "Un Container: Kubernetes programa contenedores directamente en nodos, así despliegas la imagen del contenedor misma y Kubernetes solo añade una envoltura Pod para red y almacenamiento en este dominio"
        ],
        "x": "Uno o más contenedores que comparten red y almacenamiento."
      },
      "0ae83c0c-a4ca-4cd6-9636-0af9a246abd0": {
        "a": "Réplicas de pods deseadas y actualizaciones progresivas",
        "q": "¿Qué gestiona un Deployment de Kubernetes?",
        "wrong": [
          "Solo redes, enrutando tráfico entre los pods del clúster",
          "Secrets, guardando contraseñas y tokens con seguridad",
          "Nodes, las máquinas de trabajo que ejecutan los pods"
        ],
        "x": "Usa ReplicaSets por debajo."
      },
      "d517c253-84ad-49e3-8f94-898d65319c46": {
        "a": "Una IP y nombre DNS estables que balancean a un conjunto de pods",
        "q": "¿Qué ofrece un Service de Kubernetes?",
        "wrong": [
          "Almacenamiento persistente compartido por un conjunto de pods",
          "Una construcción de contenedor desde un Dockerfile para este servicio",
          "Un registro de imágenes para los contenedores del clúster"
        ],
        "x": "Tipos: ClusterIP, NodePort, LoadBalancer."
      },
      "51d1d8f6-7a62-4cf2-865d-3191c3400a75": {
        "a": "No, solo codificados en base64 por defecto en este dominio",
        "q": "¿Los Secrets de Kubernetes están cifrados por defecto?",
        "wrong": [
          "Sí, siempre, cifrados por defecto en todo el clúster",
          "Solo en AWS, otras nubes los dejan abiertos en este contexto",
          "Solo en namespaces, el resto queda abierto en este contexto"
        ],
        "x": "Activa cifrado de etcd o usa un gestor de secretos externo."
      },
      "d6870c5b-cb7c-47b1-9323-800dbbfc1b2c": {
        "a": "Solo el tráfico que la política permite llega a ese pod; todo lo demás se deniega; hasta que una política selecciona un pod, el defecto es permitir todo, en este marco",
        "q": "Por defecto, los pods de un namespace pueden hablarse libremente. ¿Qué cambia al aplicar una NetworkPolicy que selecciona un pod?",
        "wrong": [
          "Configura el DNS, resolviendo nombres a direcciones de pods: cuando una política selecciona un pod, su nombre solo resuelve a los pods que la política le permite alcanzar",
          "Fija límites de recursos, poniendo tope a CPU y memoria de los pods seleccionados, sin cambiar en absoluto qué pods pueden hablarse dentro del namespace del clúster",
          "Construye imágenes, compilando código en capas de contenedor para el clúster, y luego despliega esas imágenes en los pods seleccionados por la política del namespace"
        ],
        "x": "Los pods pueden hablarse libremente hasta que aplican políticas."
      },
      "cf4d5256-cf52-4579-bfee-c2babb41c33b": {
        "a": "Plan muestra los cambios que Terraform haría sin aplicarlos: revisarlo atrapa cambios destructivos antes de que toquen infraestructura real, en el caso descrito",
        "q": "¿Por qué la salida de `terraform plan` debería revisarse en una pull request antes de que alguien ejecute `apply`?",
        "wrong": [
          "Porque plan aplica los cambios, creando recursos reales en la nube: revisar la salida en una pull request es demasiado tarde cuando los recursos ya existen en la cuenta",
          "Porque plan elimina el estado, borrando el registro de todo lo que existe, y revisar la pull request es la única forma de conservar una copia de ese estado compartido",
          "Porque plan formatea el código, ordenando sangría y espacios del archivo"
        ],
        "x": "Revisa el plan en pull requests antes de apply."
      },
      "4b733a9b-1bcc-4036-877e-9755332fa077": {
        "a": "Previene corrupción concurrente y comparte el estado con seguridad",
        "q": "¿Por qué guardar el estado de Terraform en remoto con bloqueo?",
        "wrong": [
          "Planes más rápidos, porque el estado está en caché local en este caso",
          "Lo exige AWS para todo despliegue de Terraform en la práctica en este caso",
          "Para evitar proveedores en la configuración de Terraform a este nivel"
        ],
        "x": "El estado puede contener secretos: cífralo y restringe el acceso."
      },
      "108334a8-aab7-4fcf-9266-2f6812925932": {
        "a": "Git es la fuente de verdad para el clúster a esta escala",
        "q": "¿Qué es GitOps?",
        "wrong": [
          "Alojar Git en Kubernetes, ejecutando el servidor en pods, en principio",
          "Cambios kubectl manuales, escribiendo comandos a mano",
          "Un método de copia de Git, copiando repositorios cada noche"
        ],
        "x": "Argo CD y Flux son herramientas comunes."
      },
      "e03e223a-e9eb-4727-aaf0-407ca2e0bcdd": {
        "a": "Un escape como root posee el anfitrión: ejecutar contenedores no root, retirar capacidades y usar sistemas de archivos de solo lectura limita el daño en la práctica, para este servicio",
        "q": "Un contenedor que corre como root escapa al anfitrión. ¿Cuál es el impacto en el peor caso y qué práctica lo limita?",
        "wrong": [
          "El contenedor simplemente reinicia: un escape no puede alcanzar el anfitrión, porque los contenedores están aislados por defecto y root en un contenedor no tiene privilegios del anfitrión",
          "El peor caso es un arranque de contenedor más lento de lo previsto, porque el anfitrión debe verificar cada capacidad del contenedor escapado antes de dejarlo seguir en la máquina",
          "La práctica que lo limita es ejecutar el contenedor con más CPU asignada, para que el proceso escapado se sature antes y el kernel del anfitrión lo termine a tiempo"
        ],
        "x": "Retira también capacidades y usa sistemas de archivos de solo lectura."
      }
    }
  },
  "cl-security": {
    "title": "Ingeniería de seguridad en la nube",
    "summary": "Políticas IAM, cifrado, detección y gestión de postura.",
    "cards": {
      "676fa4d9-534e-4953-a352-a70905b315bc": {
        "a": "Un Deny explícito, dondequiera que esté en las políticas, sobre esta base",
        "q": "En la evaluación de políticas IAM de AWS, ¿qué siempre gana?",
        "wrong": [
          "Un Allow explícito, dondequiera que esté en las políticas",
          "La política más reciente adjunta a la cuenta en cuestión aquí",
          "La política de recurso adjunta al servicio objetivo aquí mismo"
        ],
        "x": "Por defecto, denegación implícita; se necesita un allow explícito; el deny explícito anula todo."
      },
      "4626af37-605d-4db5-971c-bd551fce30de": {
        "a": "Una Service Control Policy que limita los permisos de la cuenta",
        "q": "¿Qué es un SCP?",
        "wrong": [
          "Un grupo de seguridad, cortafuegos alrededor de cada instancia en la práctica",
          "Una política de bucket S3, que controla el acceso a objetos en el día a día",
          "Una política de clave KMS"
        ],
        "x": "Las SCP no conceden permisos; fijan barreras de protección."
      },
      "f2a27425-b78a-43e2-9c66-bca24065b6ed": {
        "a": "Los roles dan credenciales cortas, rotadas automáticamente",
        "q": "¿Por qué preferir roles IAM a claves de acceso de larga duración?",
        "wrong": [
          "Los roles cuestan menos que usuarios IAM con claves de acceso",
          "Las claves de acceso no pueden usarse en el código fuente aquí",
          "Los roles IAM no tienen ningún permiso adjunto por defecto aquí"
        ],
        "x": "Usa roles para EC2, Lambda y CI (federación OIDC)."
      },
      "5230c583-a647-42b1-a470-39edb8e307ac": {
        "a": "Cifrado envolvente: la clave de datos hace el cifrado local rápido, la clave maestra (en KMS) solo protege la clave de datos",
        "q": "¿Por qué cifrar la clave de datos con una clave maestra en lugar de cifrar todos tus datos directamente con la clave maestra?",
        "wrong": [
          "Porque cifrar correos exige dos claves distintas a la vez aquí en la práctica en el día a día en este contexto",
          "Porque cifrar dos veces con AES exige dos claves maestras: la primera cifra los datos, la segunda cifra la primera, eso es la envoltura",
          "Porque aplicar hash dos veces es más seguro que hacerlo una vez en este contexto para los equipos sobre el terreno"
        ],
        "x": "KMS guarda la clave maestra; las claves de datos se usan localmente."
      },
      "8fdf9784-b73e-419f-9431-264b3b2d635f": {
        "a": "Una mala configuración en la nube: CSPM escanea continuamente frente a referencias; no bloquea tráfico en línea como un cortafuegos",
        "q": "Un escaneo CSPM marca un bucket S3 público. ¿Qué clase de problema encontró y qué no hace CSPM?",
        "wrong": [
          "Un hallazgo de pentest, atacando activamente el sistema: un escaneo CSPM sondea la nube como un pentester, explotando el bucket público",
          "Un problema de costo, siguiendo el gasto en la nube por equipo en el día a día en este contexto para los equipos",
          "Un fallo de copia de seguridad, faltan instantáneas de recursos en este contexto para los equipos sobre el terreno"
        ],
        "x": "Comprobaciones frente a referencias como CIS."
      },
      "742e2b84-5681-457f-8ae3-183efbfc0fab": {
        "a": "Una plataforma que combina CSPM, CWPP y CIEM juntos para los equipos",
        "q": "¿Qué es CNAPP?",
        "wrong": [
          "Una VPN en la nube, tunelizando tráfico a la oficina central",
          "Solo un SIEM, recopilando registros de todas partes aquí mismo",
          "Una distribución de Kubernetes, el clúster empaquetado de un proveedor"
        ],
        "x": "Cloud-Native Application Protection Platform."
      },
      "249db65c-ccd5-4cf4-a339-d5bd8ab8e0e5": {
        "a": "Detección de amenazas desde CloudTrail, Flow Logs y DNS",
        "q": "¿Qué hace AWS GuardDuty?",
        "wrong": [
          "Bloquea todos los ataques",
          "Cifra los datos, mezclándolos antes de cualquier almacenamiento",
          "Gestiona IAM, controlando quién puede hacer qué en la cuenta"
        ],
        "x": "Azure: Defender for Cloud; GCP: Security Command Center."
      },
      "3933fbe6-2c2b-4e2b-b6dc-b2e7de9658cc": {
        "a": "Requiere un token de sesión, bloqueando la mayoría de robos SSRF",
        "q": "¿Por qué exigir IMDSv2 en EC2?",
        "wrong": [
          "Acelera el arranque almacenando metadatos en caché local aquí en la práctica",
          "Cuesta menos que el antiguo servicio de metadatos de instancia en el día a día",
          "Activa IPv6 en todas las instancias de la cuenta en cuestión en este contexto"
        ],
        "x": "La brecha de Capital One (2019) usó SSRF contra los metadatos de instancia."
      },
      "8c5cb75c-4f79-4aff-a3ac-2af50e92dd0b": {
        "a": "Ajustes que anulan cualquier ACL o política pública",
        "q": "¿Qué es S3 Block Public Access?",
        "wrong": [
          "Cifrado en reposo, mezclando cada objeto almacenado en S3 aquí",
          "Versionado, guardando cada copia anterior de los objetos aquí",
          "Una CDN, almacenando objetos públicos cerca de los clientes"
        ],
        "x": "Actívalo a nivel de cuenta por defecto."
      },
      "42e81859-8fd3-4e83-acb5-5782844f377d": {
        "a": "Gestionar derechos para encontrar permisos excesivos aquí",
        "q": "¿Qué es CIEM?",
        "wrong": [
          "Correo en la nube, buzones alojados para la empresa completa",
          "Imágenes de contenedores, aplicaciones empaquetadas listas aquí",
          "Informes de costos, desglosando la factura mensual de la nube"
        ],
        "x": "La mayoría de las identidades en la nube usa una fracción mínima de lo que se les concede."
      },
      "ab6a2daf-7b57-47c9-8adf-d059d531a4ea": {
        "a": "Una cuenta de administrador de emergencia estrictamente controlada",
        "q": "¿Qué es una cuenta break-glass?",
        "wrong": [
          "Un admin compartido, un inicio de sesión para todo el equipo en la práctica",
          "Una cuenta de prueba, usada para probar cosas sin riesgo aquí en el día a día",
          "Una cuenta de servicio, usada por aplicaciones"
        ],
        "x": "Monitoreada, protegida con MFA, usada solo cuando el acceso normal falla."
      }
    }
  },
  "cl-ccsp": {
    "title": "Gobierno de seguridad en la nube (conceptos CCSP)",
    "summary": "Ciclo de vida de los datos, aspectos legales y aseguramiento en la nube.",
    "cards": {
      "f0f7b380-b47c-4f7d-b710-1c0a8964feed": {
        "a": "Crear, almacenar, usar, compartir, archivar, destruir",
        "q": "¿Cuáles son las etapas del ciclo de vida de datos en la nube de la CSA?",
        "wrong": [
          "Recopilar, procesar, eliminar los datos al final del ciclo aquí",
          "Planificar, construir, operar los sistemas en la nube pública",
          "Ingerir, analizar, visualizar los datos en tableros de control"
        ],
        "x": "Aplica controles en cada etapa."
      },
      "06404bec-51bc-4b2d-9b4d-f772087bd9bf": {
        "a": "Destruir las claves para que los datos sean irrecuperables, por este medio",
        "q": "¿Qué es el crypto-shredding?",
        "wrong": [
          "Triturar físicamente los discos, reduciéndolos a trozos finos",
          "Eliminar los archivos, quitándolos del disco de almacenamiento",
          "Sobrescribir con ceros, borrando cada sector del disco duro"
        ],
        "x": "La forma práctica de sanitizar datos en la nube."
      },
      "d6c17b98-90fa-43d6-a830-3ec0c311ce41": {
        "a": "Soberanía de datos: los datos están sujetos a las leyes del país donde residen, así que la región debe mantenerlos bajo la ley de la UE",
        "q": "Un cliente europeo exige que sus datos nunca salgan de la UE. ¿Qué requisito es y qué debe cumplir la región en la nube?",
        "wrong": [
          "Tener tu propio centro de datos, construido en tu terreno aquí en la práctica en el día a día en este contexto para los equipos",
          "Cifrar los datos, mezclándolos antes de cualquier almacenamiento en el día a día en este contexto para los equipos sobre el terreno",
          "Autoalojar las claves, guardándolas en tus servidores: si tienes las claves localmente, los datos quedan bajo tu ley donde estén en este contexto"
        ],
        "x": "Las reglas de residencia impulsan la selección de región para datos regulados."
      },
      "e04ebb09-632c-42f4-b754-9b0e5d68c17d": {
        "a": "Un marco de controles de seguridad específico para la nube",
        "q": "¿Qué es la Cloud Controls Matrix de la CSA?",
        "wrong": [
          "Una hoja de precios, lo que cuesta cada servicio por hora aquí",
          "Un diagrama de red, que muestra cómo se conectan los sistemas",
          "Una política de Kubernetes"
        ],
        "x": "El registro CSA STAR publica evaluaciones de proveedores."
      },
      "eab88895-f195-4b7b-99c5-a0680bdbb224": {
        "a": "Bring your own key / hold your own key para el cifrado del proveedor",
        "q": "¿Qué significa BYOK / HYOK?",
        "wrong": [
          "Trae tu propio teclado para escribir en las consolas en la nube en la práctica",
          "Un modelo de licencias donde traes tus licencias de software en el día a día",
          "Un método de copia de seguridad hacia otro proveedor en la nube"
        ],
        "x": "Más control sobre las claves, más responsabilidad operativa."
      },
      "56a1713c-b8b7-4576-b955-a4f7fee6f51c": {
        "a": "Datos distribuidos, controlados por el proveedor en la nube",
        "q": "¿Por qué el e-discovery es más difícil en la nube?",
        "wrong": [
          "Los datos en la nube están cifrados",
          "No hay datos, nada se almacena en ninguna parte de la nube aquí",
          "Las leyes no aplican, la nube no está regulada en absoluto aquí"
        ],
        "x": "Los contratos deben definir legal hold y soporte de acceso."
      },
      "85f51735-e61d-4961-b356-60c8ee9a00d0": {
        "a": "Fallos de aislamiento que exponen datos entre clientes aquí",
        "q": "¿Qué es el riesgo multi-tenant?",
        "wrong": [
          "Demasiados usuarios por cuenta",
          "Pagar dos veces, facturado otra vez por el mismo servicio aquí",
          "Solapamiento DNS, dos zonas reclamando los mismos nombres aquí"
        ],
        "x": "Los proveedores mitigan con aislamiento de hipervisor y lógico."
      },
      "bf7ed338-c265-4139-bede-e65ea1cd81d2": {
        "a": "Objetivos de disponibilidad, respuesta de soporte y remedios",
        "q": "¿Qué debe definir un SLA en la nube?",
        "wrong": [
          "Solo precios, lo que cuesta cada servicio por hora exacta aquí",
          "Nombres de empleados, quién trabaja en el equipo de soporte",
          "El código fuente, el código de la aplicación en sí completo"
        ],
        "x": "Los créditos de servicio rara vez cubren pérdidas reales del negocio."
      },
      "bd8e4fad-d6c3-43bc-8ade-b865f772a4be": {
        "a": "Los proveedores rara vez permiten auditorías de clientes; dependes de informes de terceros",
        "q": "¿Cuál es el problema del «derecho a auditar» en la nube?",
        "wrong": [
          "Los clientes siempre pueden auditar centros de datos aquí mismo en la práctica en el día a día",
          "Los clientes pueden auditar cualquier centro de datos a pedido en el día a día",
          "Solo para servicios SaaS alojados en el proveedor en la nube en este contexto"
        ],
        "x": "Usa atestaciones SOC 2, ISO 27001 y FedRAMP."
      },
      "16e71936-a28f-40f4-a4fb-2b00ca0973ce": {
        "a": "Autorización del gobierno de EE. UU. para servicios en la nube, en muchos casos",
        "q": "¿Qué es FedRAMP?",
        "wrong": [
          "Una ley europea de privacidad, que regula datos personales aquí",
          "Una región en la nube, zona geográfica de centros de datos aquí",
          "Un estándar de tarjetas, reglas para manejar tarjetas de pago"
        ],
        "x": "Líneas base Low, Moderate y High basadas en NIST SP 800-53."
      }
    }
  },
  "cl-sre": {
    "title": "Confiabilidad y observabilidad",
    "summary": "SLO, presupuestos de error, los tres pilares e ingeniería del caos.",
    "cards": {
      "eae1a4e7-01c4-4922-8fc9-45a6c6678808": {
        "a": "Indicador medido, meta interna, promesa contractual aquí",
        "q": "¿SLI frente a SLO frente a SLA?",
        "wrong": [
          "SLI, SLO y SLA son la misma medida de confiabilidad del servicio",
          "El SLA es interno, nunca compartido con clientes del servicio",
          "El SLO es contractual, escrito en cada acuerdo con clientes"
        ],
        "x": "P. ej. SLI latencia; SLO 99,9 % bajo 300 ms; SLA con penalizaciones."
      },
      "40da65bd-32e6-41b3-80a5-c2794e826c18": {
        "a": "La falta de confiabilidad permitida que implica el SLO",
        "q": "¿Qué es un presupuesto de error?",
        "wrong": [
          "Un presupuesto financiero, cuánto dinero hay disponible aquí mismo",
          "Un conteo de errores, cuántos defectos están abiertos ahora aquí",
          "Una cuota de copia de seguridad"
        ],
        "x": "99,9 % mensual permite unos 43 minutos de inactividad."
      },
      "747c221d-2014-4ca3-b219-1c9dac2e0990": {
        "a": "Métricas, registros y trazas de solicitudes del servicio",
        "q": "¿Cuáles son los tres pilares de la observabilidad?",
        "wrong": [
          "CPU, RAM y disco de los servidores que alojan el servicio aquí",
          "Alertas, tickets y tableros del equipo de guardia de turno aquí",
          "Dev, test y prod, los entornos de entrega del código fuente"
        ],
        "x": "OpenTelemetry es el estándar abierto para recopilar los tres."
      },
      "b1056e1a-0913-4609-852c-881e0c4e561a": {
        "a": "Latencia, tráfico, errores y saturación del servicio",
        "q": "¿Cuáles son las cuatro señales doradas?",
        "wrong": [
          "CPU, RAM, disco y red de las máquinas del centro de datos aquí",
          "Disponibilidad, costo, usuarios y errores del producto en línea",
          "RPO, RTO, MTTR y MTBF de los planes de recuperación aquí"
        ],
        "x": "Del libro SRE de Google."
      },
      "fd32ebd2-03d5-4071-90f1-c7b9f050005e": {
        "a": "Seguir una solicitud a través de muchos servicios aquí",
        "q": "¿Para qué sirve el rastreo distribuido?",
        "wrong": [
          "Contar líneas de registro por servicio en el sistema completo",
          "Seguir los costos de cada servicio en la nube facturado al mes",
          "Mapear las subredes de la VPC de producción por completo aquí"
        ],
        "x": "Encuentra el salto lento o fallido."
      },
      "28b936c1-758c-46f0-882b-8754586c313e": {
        "a": "Inyectar fallos deliberadamente para probar la resiliencia, en este proceso",
        "q": "¿Qué es la ingeniería del caos?",
        "wrong": [
          "Despliegues aleatorios, entregar código sin ningún plan preciso",
          "Sin pruebas, entregar código directo a producción sin red aquí",
          "Un método de hackeo, entrar desde fuera del sistema objetivo"
        ],
        "x": "Empieza pequeño en staging, con un radio de impacto definido."
      },
      "a5387a4d-5fad-447f-ac7e-34ce87e1e14c": {
        "a": "Señala impacto en el usuario con una respuesta clara",
        "q": "¿Qué hace accionable una alerta?",
        "wrong": [
          "Se dispara a menudo, varias veces al día en promedio aquí mismo",
          "Usa el rojo, el color del peligro en las consolas de monitoreo",
          "Va a todo el mundo en la empresa al mismo tiempo siempre aquí"
        ],
        "x": "Alerta sobre síntomas (consumo del SLO), no cada causa."
      },
      "2d6c2074-6cca-4f04-b677-be782cc49e6c": {
        "a": "Una revisión centrada en sistemas, no en individuos aquí, en este esquema",
        "q": "¿Qué es un postmortem sin culpa?",
        "wrong": [
          "Despedir personal, echar a quien causó la caída mayor del servicio",
          "Saltar las revisiones, seguir adelante sin aprender nada aquí",
          "Un proceso legal, con abogados y presentaciones judiciales"
        ],
        "x": "Fomenta reportes honestos."
      },
      "39c57341-4f83-4a8d-87b3-7ec460d5ad25": {
        "a": "Trabajo operativo manual, repetitivo y automatizable aquí, en este entorno",
        "q": "¿Qué es el toil en SRE?",
        "wrong": [
          "Trabajo de ingeniería difícil en funciones nuevas del producto",
          "El pago de guardia por noches y fines de semana trabajados aquí",
          "La planificación de proyectos con las partes interesadas aquí"
        ],
        "x": "Google SRE busca mantenerlo bajo el 50 % del tiempo."
      },
      "21b50971-7a8f-4c4f-a4e4-f7dc33e53b4a": {
        "a": "Mantiene el tráfico lejos hasta que el pod puede servir",
        "q": "¿Qué hace una sonda de readiness en Kubernetes?",
        "wrong": [
          "Reinicia pods, matándolos y recreándolos desde cero aquí mismo",
          "Escala nodos, añadiendo más máquinas worker al clúster aquí",
          "Rota secretos, reemplazando contraseñas con frecuencia aquí"
        ],
        "x": "Las sondas de liveness reinician contenedores atascados."
      }
    },
    "puzzles": {
      "cd93d211-317e-43b8-8d53-0d9db0d1f0d4": {
        "prompt": "Un mes de 30 días con un SLO de disponibilidad del 99,9 % permite ¿cuántos minutos de inactividad?",
        "x": "30 × 24 × 60 = 43.200 minutos, y el 0,1 % de eso es 43,2 minutos. Ese es tu presupuesto de error."
      }
    }
  }
};
